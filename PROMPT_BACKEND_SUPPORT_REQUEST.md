# Prompt para o Backend – POST /support-request

Use o texto abaixo ao implementar o endpoint no repositório do **mp-backend** (VPS / EasyPanel).

O front do site já chama `POST {MP_BACKEND_URL}/support-request` a partir de `/termos#cancelamento` (`src/services/supportRequest.ts`). Enquanto este endpoint não existir, o formulário mostra erro e mantém e-mail/WhatsApp como alternativa.

---

Você é um desenvolvedor Backend do mp-backend (integração Mercado Pago, Firestore Admin e notificação WhatsApp via n8n/Evolution).

**Objetivo:** criar `POST /support-request` para registrar pedidos de cancelamento/desistência de **programas digitais** comprados no site, devolver um **protocolo** só depois da gravação confirmada, e avisar a Maju pelo mesmo canal n8n/Evolution usado nas compras. Credenciais ficam só no servidor.

---

## Contrato da API

**Endpoint:** `POST /support-request`  
**CORS:** permitir origem `https://majusantos.com.br` (e o host de preview se ainda existir).  
**Content-Type:** `application/json`

### Corpo da requisição

| Campo     | Tipo   | Obrigatório | Descrição |
|-----------|--------|-------------|-----------|
| `email`   | string | Sim         | E-mail usado na compra. |
| `message` | string | Sim         | Mensagem da aluna (desistência / dúvida). |
| `orderId` | string | Não         | Número do pedido / `payment_id` do Mercado Pago, se informado. |
| `type`    | string | Não         | Front envia `cancelamento_programa_digital`. Aceitar e gravar; default se ausente: esse valor. |

Validar: e-mail com formato válido; `message` não vazia após trim; limitar tamanho razoável (ex.: message ≤ 4000 chars).

### Resposta de sucesso (somente após gravação confirmada)

HTTP `201` (ou `200`):

```json
{
  "protocol": "MS-20261215-A1B2"
}
```

**Não** devolver `protocol` se a gravação falhar. Sem protocolo no JSON = o front trata como erro.

### Erros

| Status | Quando |
|--------|--------|
| `400`  | Payload inválido (`{ "error": "..." }` ou `{ "message": "..." }`). |
| `500`  | Falha ao gravar. |

---

## Persistência

1. Gerar protocolo único legível, ex.: `MS-YYYYMMDD-XXXX` (data UTC ou America/Sao_Paulo + sufixo aleatório curto). Garantir unicidade (retry se colidir).
2. Gravar em Firestore com Admin SDK, por exemplo coleção `support_requests/{protocol}` (ou id interno com campo `protocol` único):

```json
{
  "protocol": "MS-20261215-A1B2",
  "email": "aluna@email.com",
  "message": "...",
  "orderId": "1234567890",
  "type": "cancelamento_programa_digital",
  "createdAt": "<Timestamp>",
  "source": "site_termos_cancelamento",
  "notifyStatus": "pending",
  "notifyAttempts": 0,
  "notifiedAt": null,
  "lastNotifyError": null
}
```

3. Só depois do write confirmado, montar a resposta com `protocol`.

Escrita **apenas** Admin SDK. Não expor a coleção a clientes.

---

## Notificação à Maju (n8n / Evolution)

1. Após gravar, disparar o aviso no **mesmo pipeline** usado para compra (webhook n8n → Evolution API / WhatsApp oficial da Maju `+55 14 91011-7854`).
2. Conteúdo sugerido da mensagem:
   - Protocolo
   - E-mail
   - orderId (se houver)
   - Mensagem da aluna
   - Tipo: cancelamento de programa digital
3. **Se o aviso falhar:**
   - O protocolo **permanece válido** (a solicitação já está gravada).
   - Marcar `notifyStatus: "pending"` ou `"failed"`, incrementar `notifyAttempts`, guardar `lastNotifyError`.
   - **Não** criar segundo documento / segundo protocolo.
   - Agendar **retry** (job, fila ou reprocessamento do n8n) só da notificação, filtrando por `notifyStatus != "sent"`.
4. Quando o WhatsApp for enviado com sucesso: `notifyStatus: "sent"`, `notifiedAt` preenchido.
5. Credenciais Evolution/n8n **somente** em variáveis de ambiente do servidor. Nunca no front.

---

## Idempotência e anti-duplicação

- Um envio do formulário = **um** registro + **um** protocolo.
- Retries de notificação **não** recriam o documento.
- Opcional: rate limit por IP/e-mail (ex.: N requisições / hora) para abuso.

---

## Checklist de aceite (produção)

1. Publicar o endpoint no mp-backend e confirmar CORS.
2. No site (produção): `/termos#cancelamento` → **Entrar em contato** → enviar e-mail + mensagem.
3. Resposta com protocolo; tela: `Recebemos sua mensagem. Seu protocolo é [número].`
4. Localizar o documento no Firestore pelo protocolo.
5. Confirmar que a mensagem chegou no WhatsApp de atendimento da Maju.
6. Simular falha de n8n: protocolo já emitido permanece; retry notifica sem duplicar registro.
7. Só então considerar o formulário “ativado” em produção (o front já está preparado; sem endpoint ele degrada com mensagem de erro + e-mail/WhatsApp).

---

## Referência do front

- Base URL: a mesma de `MP_BACKEND_URL` em `src/services/checkout.ts`.
- Cliente: `src/services/supportRequest.ts` → `submitSupportRequest`.
- UI: `src/components/CancelContactForm.tsx` em `/termos#cancelamento`.
