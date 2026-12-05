# URLs de Retorno do Mercado Pago

O checkout deste site não envia `back_urls`. Elas ficam no backend da VPS (`create-preference`).

Não altere o Mercado Pago enquanto `https://majusantos.com.br` não abrir o site com HTTPS válido. Até lá, as URLs atuais em `https://majusantospersonal.vercel.app` continuam corretas, porque esse host ainda serve o site. O redirecionamento permanente desse host está preparado e desligado.

Quando o domínio oficial responder, troque as `back_urls` para os endereços abaixo antes de ligar o 301. O `auto_return` do Mercado Pago precisa da URL final, sem depender de redirect.

## URLs de Retorno

```json
{
  "back_urls": {
    "success": "https://majusantos.com.br/success",
    "pending": "https://majusantos.com.br/pending",
    "failure": "https://majusantos.com.br/failure"
  }
}
```

## Parâmetros Recebidos

As páginas de retorno recebem os seguintes parâmetros via query string:

### Success (/success)
- `payment_id` - ID do pagamento
- `status` - Status do pagamento (approved)
- `preference_id` - ID da preferência

### Pending (/pending)
- `payment_id` - ID do pagamento
- `status` - Status do pagamento (pending)
- `preference_id` - ID da preferência

### Failure (/failure)
- `payment_id` - ID do pagamento
- `status` - Status do pagamento (rejected)
- `status_detail` - Detalhes do status (ex: cc_rejected_insufficient_amount)
- `preference_id` - ID da preferência

## Exemplo de Implementação no Backend

```javascript
const preference = {
  items: [...],
  back_urls: {
    success: "https://majusantos.com.br/success",
    pending: "https://majusantos.com.br/pending",
    failure: "https://majusantos.com.br/failure"
  },
  auto_return: "approved" // Redireciona automaticamente quando aprovado
};
```

O CORS desse backend também precisa autorizar a origem `https://majusantos.com.br`. Enquanto o host antigo estiver no ar, mantenha `https://majusantospersonal.vercel.app` na lista.
