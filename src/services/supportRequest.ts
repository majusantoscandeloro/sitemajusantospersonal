import { MP_BACKEND_URL } from '@/services/checkout';

export type SupportRequestInput = {
  email: string;
  message: string;
  /** Número do pedido / payment_id (opcional). */
  orderId?: string;
};

export type SupportRequestSuccess = {
  protocol: string;
};

/**
 * Registra solicitação de cancelamento/contato no mp-backend.
 * O protocolo só deve ser devolvido depois que a gravação for confirmada no servidor.
 */
export async function submitSupportRequest(
  input: SupportRequestInput,
): Promise<SupportRequestSuccess> {
  const email = input.email.trim();
  const message = input.message.trim();
  const orderId = input.orderId?.trim();

  if (!email) {
    throw new Error('Informe o e-mail usado na compra.');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Informe um e-mail válido.');
  }
  if (!message) {
    throw new Error('Escreva a mensagem da solicitação.');
  }

  const body: Record<string, string> = {
    email,
    message,
    type: 'cancelamento_programa_digital',
  };
  if (orderId) body.orderId = orderId;

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 15000);

  let response: Response;
  try {
    response = await fetch(`${MP_BACKEND_URL}/support-request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
  } catch (err) {
    const aborted = err instanceof DOMException && err.name === 'AbortError';
    throw new Error(
      aborted
        ? 'O envio demorou demais. Tente novamente ou use o e-mail ou o WhatsApp.'
        : 'Não foi possível enviar agora. Verifique sua conexão e tente novamente, ou use o e-mail ou o WhatsApp.',
    );
  } finally {
    window.clearTimeout(timeoutId);
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(
        'O envio pelo site ainda não está disponível. Use o e-mail ou o WhatsApp e tente novamente mais tarde.',
      );
    }
    let serverMessage = '';
    try {
      const data = (await response.json()) as { message?: string; error?: string };
      serverMessage = data.message || data.error || '';
    } catch {
      // ignore
    }
    throw new Error(
      serverMessage ||
        'Não foi possível registrar sua mensagem. Tente novamente ou use o e-mail ou o WhatsApp.',
    );
  }

  let data: { protocol?: string };
  try {
    data = (await response.json()) as { protocol?: string };
  } catch {
    throw new Error('Resposta inválida do servidor. Tente novamente.');
  }

  const protocol = data.protocol?.trim();
  if (!protocol) {
    throw new Error('Resposta inválida do servidor. Tente novamente.');
  }

  return { protocol };
}
