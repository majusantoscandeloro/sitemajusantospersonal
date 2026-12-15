import { useState, type FormEvent } from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { CONTACT_EMAIL, CONTACT_MAILTO, WHATSAPP_DISPLAY } from '@/config/site';
import { serviceWhatsAppUrl, trackServiceLead } from '@/lib/serviceLead';
import { submitSupportRequest } from '@/services/supportRequest';

const CANCEL_WHATSAPP_URL = serviceWhatsAppUrl(
  'contato_geral',
  'Olá, Maju! Vim pelo site e quero comunicar a desistência da compra de um programa digital.',
);

type FormState = {
  email: string;
  message: string;
  orderId: string;
};

const EMPTY_FORM: FormState = {
  email: '',
  message: '',
  orderId: '',
};

/**
 * Formulário de desistência de programa digital.
 * Confirmação com protocolo só aparece após o backend confirmar a gravação.
 * Em falha, mantém o texto digitado para nova tentativa.
 */
export default function CancelContactForm() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [protocol, setProtocol] = useState<string | null>(null);

  const resetForNewRequest = () => {
    setForm(EMPTY_FORM);
    setError(null);
    setProtocol(null);
    setSubmitting(false);
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      // Fecha sem limpar se ainda há rascunho e não houve sucesso —
      // ao reabrir, o estado permanece. Só limpa após sucesso.
      if (protocol) resetForNewRequest();
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const result = await submitSupportRequest({
        email: form.email,
        message: form.message,
        orderId: form.orderId || undefined,
      });
      setProtocol(result.protocol);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível enviar. Tente novamente.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="font-semibold text-[#C15847] underline-offset-2 hover:underline"
        >
          Entrar em contato
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[min(90dvh,640px)] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Cancelamento de programa digital</DialogTitle>
          <DialogDescription>
            Informe o e-mail da compra e a mensagem. O número do pedido é opcional.
          </DialogDescription>
        </DialogHeader>

        {protocol ? (
          <div className="space-y-4 py-2">
            <p className="text-base leading-relaxed text-[#171717]">
              Recebemos sua mensagem. Seu protocolo é{' '}
              <span className="font-semibold text-[#C15847]">{protocol}</span>.
            </p>
            <p className="text-sm text-[#6F6A68]">
              Guarde esse número. Se precisar, fale também pelo{' '}
              <a className="font-semibold text-[#C15847]" href={CONTACT_MAILTO}>
                {CONTACT_EMAIL}
              </a>{' '}
              ou{' '}
              <a
                className="font-semibold text-[#C15847]"
                href={CANCEL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackServiceLead('contato_geral')}
              >
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
              .
            </p>
            <DialogFooter>
              <Button type="button" onClick={() => handleOpenChange(false)}>
                Fechar
              </Button>
            </DialogFooter>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cancel-email">E-mail usado na compra</Label>
              <Input
                id="cancel-email"
                type="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                disabled={submitting}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cancel-order">Número do pedido (opcional)</Label>
              <Input
                id="cancel-order"
                type="text"
                autoComplete="off"
                placeholder="Ex.: payment_id do Mercado Pago"
                value={form.orderId}
                onChange={(e) => setForm((prev) => ({ ...prev, orderId: e.target.value }))}
                disabled={submitting}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cancel-message">Mensagem</Label>
              <Textarea
                id="cancel-message"
                required
                rows={5}
                placeholder="Descreva sua desistência ou dúvida sobre o programa digital."
                value={form.message}
                onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                disabled={submitting}
              />
            </div>

            {error ? (
              <p className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
                {error}
              </p>
            ) : null}

            <p className="text-xs leading-relaxed text-[#6F6A68]">
              Alternativas:{' '}
              <a className="font-semibold text-[#C15847]" href={CONTACT_MAILTO}>
                {CONTACT_EMAIL}
              </a>
              {' · '}
              <a
                className="font-semibold text-[#C15847]"
                href={CANCEL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackServiceLead('contato_geral')}
              >
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </p>

            <DialogFooter>
              <Button type="submit" disabled={submitting} className="min-h-[44px] w-full sm:w-auto">
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  'Enviar solicitação'
                )}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
