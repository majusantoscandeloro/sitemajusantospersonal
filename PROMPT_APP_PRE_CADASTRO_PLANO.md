# Pré-cadastro: separar plano e indicação (painel + n8n)

O site (`majusantos.com.br/consultoria-online/pre-cadastro`) grava em:

`pre_cadastros/{id}`

O formulário legado https://apponfit.web.app/ **só escreve no Firestore** (não chama o n8n no client). O disparo para o WhatsApp passa pelo workflow n8n **`pre-cadastro-maju`** (mesmo host Evolution/EasyPanel das compras, path diferente de `compra-programa`).

**Este repositório do site não contém** o código que lê `pre_cadastros` e POSTa no webhook. A alteração do payload e do painel fica no **app Flutter Majunity GO / projeto Firebase `apponfit`** e/ou no **workflow n8n**.

---

## 1. Webhook n8n `pre-cadastro-maju`

### Onde alterar

1. Abra o n8n (host Evolution, ex.: `…/webhook/pre-cadastro-maju`).
2. Localize o nó que monta o body a partir do documento Firestore (Firebase Trigger / HTTP / Code).
3. Inclua **campos próprios** no JSON enviado adiante (mensagem WhatsApp / Set):

| Campo        | Origem no doc Firestore                         | Exemplo                         |
|--------------|--------------------------------------------------|---------------------------------|
| `plano`      | `plano` (pode estar ausente nos antigos)         | `mensal`                        |
| `planoLabel` | `planoLabel` (fallback: mapear `plano` ou `—`)   | `Mensal`                        |
| `indicacao`  | `indicacao` **sem** prefixo de plano             | `A Ana me indicou` ou `""`      |

Também mantenha os campos já usados: `nome`, `email`, `whatsapp`, `genero`, `criadoEm`, `lido`, `origem` (se existir).

### Exemplo de corpo (após ajuste)

```json
{
  "nome": "Maria Silva",
  "email": "maria@email.com",
  "whatsapp": "5514999999999",
  "genero": "Feminino",
  "plano": "mensal",
  "planoLabel": "Mensal",
  "indicacao": "A Ana me indicou",
  "origem": "site_consultoria_pre_cadastro",
  "lido": false
}
```

### Template WhatsApp sugerido

```
Novo pré-cadastro Consultoria VIP
Nome: {{ nome }}
WhatsApp: {{ whatsapp }}
E-mail: {{ email }}
Plano de interesse: {{ planoLabel || "Não informado" }}
Indicação: {{ indicacao || "—" }}
```

Não concatene plano dentro de `indicacao` no n8n.

### Cadastros antigos

Se `plano` / `planoLabel` estiverem ausentes:

- `planoLabel` → `"Não informado"` (ou vazio na UI).
- Se `indicacao` começar com `Plano de interesse:` (documentos do site na fase anterior), o painel pode **opcionalmente** fazer parse só para exibição; o n8n novo não precisa reescrever o Firestore.

---

## 2. Painel da Maju (Flutter)

### Onde alterar

Telas/listas que leem `FirebaseFirestore.instance.collection('pre_cadastros')` (detalhe do lead / card / bottom sheet).

### UI

Exibir **dois blocos separados**:

1. **Plano de interesse** → `planoLabel` ?? fallback de `plano` ?? `"Não informado"`
2. **Indicação** → `indicacao` (string; pode ser vazia)

Não misturar os dois no mesmo parágrafo.

### Compatibilidade

| Documento                         | Plano                         | Indicação                          |
|-----------------------------------|-------------------------------|------------------------------------|
| AppOnFit legado (sem `plano`)     | Não informado                 | texto de `indicacao`               |
| Site com `plano` + `planoLabel`   | label do plano                | só o que a cliente digitou         |
| Site antigo (plano dentro do texto) | Preferir `planoLabel` se houver; senão “Não informado” | texto completo de `indicacao` |

---

## 3. Site (já aplicado neste repo)

Arquivo: `src/services/preCadastro.ts`

- `indicacao` = trim do que a cliente digitou; **vazio se ela não escreveu**.
- `plano` + `planoLabel` = campos próprios.
- `origem` = `site_consultoria_pre_cadastro`.

---

## 4. Checklist de aceite

1. Enviar pelo site: plano **Mensal**, indicação **A Ana me indicou**.
2. No Firestore: `plano == "mensal"`, `planoLabel == "Mensal"`, `indicacao == "A Ana me indicou"` (sem prefixo).
3. No painel: plano e indicação em campos distintos.
4. Na execução do n8n `pre-cadastro-maju` / mensagem WhatsApp: os dois valores aparecem separados.
5. Abrir um pré-cadastro antigo sem `plano`: painel não quebra; indicação continua legível.
