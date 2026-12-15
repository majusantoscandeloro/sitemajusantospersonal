import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Loader2 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import SkipToContent from '@/components/SkipToContent';
import PageBreadcrumb, { homeCrumb } from '@/components/PageBreadcrumb';
import WhatsAppIcon from '@/components/icons/WhatsApp';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  CONSULTORIA_PRECADASTRO_EXTERNAL_URL,
  CONTACT_EMAIL,
  CONTACT_MAILTO,
  PATHS,
  WHATSAPP_DISPLAY,
} from '@/config/site';
import {
  PRE_CADASTRO_PLAN_OPTIONS,
  parsePreCadastroPlanParam,
  preCadastroPlanLabel,
  type PreCadastroPlanInterest,
} from '@/lib/preCadastroPlan';
import { nationalWhatsappForForm } from '@/lib/phone';
import { titleWithBrand } from '@/lib/seo';
import {
  CONSULTING_LANDING_WHATSAPP_MESSAGE,
  serviceWhatsAppUrl,
  trackPreCadastroClick,
  trackPreCadastroConcluido,
  trackServiceLead,
} from '@/lib/serviceLead';
import {
  submitPreCadastro,
  type PreCadastroGender,
} from '@/services/preCadastro';

const PAGE = 'consultoria_online' as const;

const primaryBtn =
  'inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#B84F3E] px-6 py-3 text-center text-[0.95rem] font-semibold text-white shadow-[0_10px_30px_rgba(184,79,62,0.18)] transition-colors hover:bg-[#A64536] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84F3E] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60';

const secondaryBtn =
  'inline-flex min-h-12 items-center justify-center rounded-xl border border-[#171717]/15 bg-white px-6 py-3 text-center text-[0.95rem] font-medium text-[#171717] transition-colors hover:border-[#B84F3E]/40 hover:text-[#B84F3E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84F3E] focus-visible:ring-offset-2';

const fieldClass =
  'min-h-12 rounded-xl border-[#EBE3DE] bg-white text-[#171717] placeholder:text-[#6F6A68]/70 focus-visible:ring-[#B84F3E]';

const whatsappHref = serviceWhatsAppUrl('consultoria_online', CONSULTING_LANDING_WHATSAPP_MESSAGE);

type FormState = {
  nome: string;
  email: string;
  whatsapp: string;
  genero: PreCadastroGender;
  plano: PreCadastroPlanInterest;
  indicacao: string;
};

function formatPhoneNumberBR(value: string): string {
  return nationalWhatsappForForm('+55', value);
}

const ConsultingPreCadastro = () => {
  const [searchParams] = useSearchParams();
  const initialPlan = useMemo(
    () => parsePreCadastroPlanParam(searchParams.get('plano')),
    [searchParams],
  );

  const [form, setForm] = useState<FormState>({
    nome: '',
    email: '',
    whatsapp: '',
    genero: 'Feminino',
    plano: initialPlan,
    indicacao: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedPlan, setSubmittedPlan] = useState<PreCadastroPlanInterest | null>(null);

  useEffect(() => {
    setForm((prev) => ({ ...prev, plano: initialPlan }));
  }, [initialPlan]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await submitPreCadastro({
        nome: form.nome,
        email: form.email,
        countryCode: '+55',
        whatsapp: form.whatsapp,
        genero: form.genero,
        plano: form.plano,
        indicacao: form.indicacao,
      });
      trackPreCadastroConcluido({
        page: PAGE,
        plan: form.plano,
        plan_name: preCadastroPlanLabel(form.plano),
      });
      setSubmittedPlan(form.plano);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível enviar. Tente novamente.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F0ED]">
      <SeoHead
        title={titleWithBrand('Pré-cadastro da Consultoria VIP')}
        description="Faça o pré-cadastro da Consultoria VIP da Maju Santos. Informe seus dados e o plano de interesse para receber o contato pelo WhatsApp."
        path={PATHS.consultingPreCadastro}
        robots="noindex, follow"
      />
      <SkipToContent />
      <Header />

      <main id="main-content" className="pb-16 pt-8 md:pb-20 md:pt-10">
        <div className="mx-auto max-w-xl px-5 sm:px-8">
          <PageBreadcrumb
            className="mb-6"
            items={[
              homeCrumb,
              { label: 'Consultoria Online', path: PATHS.consulting },
              { label: 'Pré-cadastro' },
            ]}
          />

          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#182033]/80 sm:text-xs sm:tracking-[0.38em]">
            Consultoria VIP
          </p>
          <h1 className="mt-3 font-display text-[2rem] font-bold leading-tight text-[#171717] md:text-4xl">
            Pré-cadastro
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#343131] md:text-lg">
            Preencha seus dados. Eu recebo no painel de atendimento e retorno pelo WhatsApp.
          </p>

          {submittedPlan ? (
            <div
              className="mt-8 rounded-2xl border border-[#EBE3DE] bg-white p-6 shadow-[0_12px_32px_rgba(23,23,23,0.06)] md:p-8"
              role="status"
              aria-live="polite"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#B84F3E]" aria-hidden="true" />
                <div>
                  <p className="font-display text-xl font-bold text-[#171717]">
                    Pré-cadastro enviado
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-[#343131]">
                    Recebi seus dados
                    {submittedPlan !== 'a_decidir'
                      ? ` com interesse no plano ${preCadastroPlanLabel(submittedPlan)}`
                      : ''}
                    . Em breve entro em contato pelo WhatsApp.
                  </p>
                </div>
              </div>
              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackServiceLead('consultoria_online', { page: PAGE, cta_position: 'cta_final' })}
                  className={primaryBtn}
                >
                  <WhatsAppIcon size={18} className="size-[18px] shrink-0" />
                  Falar no WhatsApp
                </a>
                <Link to={PATHS.consulting} className={secondaryBtn}>
                  Voltar à consultoria
                </Link>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-5 rounded-2xl border border-[#EBE3DE] bg-white p-6 shadow-[0_12px_32px_rgba(23,23,23,0.06)] md:p-8"
              noValidate
            >
              <div className="space-y-2">
                <Label htmlFor="pre-nome">Nome completo</Label>
                <Input
                  id="pre-nome"
                  name="nome"
                  autoComplete="name"
                  required
                  value={form.nome}
                  onChange={(e) => setForm((prev) => ({ ...prev, nome: e.target.value }))}
                  disabled={submitting}
                  className={fieldClass}
                  placeholder="Seu nome completo"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="pre-email">E-mail</Label>
                <Input
                  id="pre-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                  disabled={submitting}
                  className={fieldClass}
                  placeholder="seu@email.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="pre-whatsapp">WhatsApp</Label>
                <div className="flex gap-2">
                  <span className="inline-flex min-h-12 min-w-[4.5rem] items-center justify-center rounded-xl border border-[#EBE3DE] bg-[#F5F0ED] px-3 text-sm font-medium text-[#171717]">
                    +55
                  </span>
                  <Input
                    id="pre-whatsapp"
                    name="whatsapp"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    required
                    value={form.whatsapp}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        whatsapp: formatPhoneNumberBR(e.target.value),
                      }))
                    }
                    disabled={submitting}
                    className={fieldClass}
                    placeholder="(14) 99999-9999"
                    aria-describedby="pre-whatsapp-hint"
                  />
                </div>
                <p id="pre-whatsapp-hint" className="text-xs text-[#6F6A68]">
                  DDD + número com 11 dígitos.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="pre-genero">Gênero</Label>
                <select
                  id="pre-genero"
                  name="genero"
                  value={form.genero}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      genero: e.target.value as PreCadastroGender,
                    }))
                  }
                  disabled={submitting}
                  className={`${fieldClass} flex w-full px-3 py-2 text-sm`}
                >
                  <option value="Feminino">Feminino</option>
                  <option value="Masculino">Masculino</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="pre-plano">Plano de interesse</Label>
                <select
                  id="pre-plano"
                  name="plano"
                  value={form.plano}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      plano: e.target.value as PreCadastroPlanInterest,
                    }))
                  }
                  disabled={submitting}
                  className={`${fieldClass} flex w-full px-3 py-2 text-sm`}
                >
                  {PRE_CADASTRO_PLAN_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-[#6F6A68]">
                  Você pode mudar de ideia aqui antes de enviar.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="pre-indicacao">Indicação / Mensagem (opcional)</Label>
                <Textarea
                  id="pre-indicacao"
                  name="indicacao"
                  rows={4}
                  value={form.indicacao}
                  onChange={(e) => setForm((prev) => ({ ...prev, indicacao: e.target.value }))}
                  disabled={submitting}
                  className="rounded-xl border-[#EBE3DE] bg-white text-[#171717] placeholder:text-[#6F6A68]/70 focus-visible:ring-[#B84F3E]"
                  placeholder="Como me conheceu ou alguma observação para o atendimento."
                />
              </div>

              {error ? (
                <div className="space-y-2 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                  <p>{error}</p>
                  <p className="text-[#6F6A68]">
                    Alternativa:{' '}
                    <a
                      href={CONSULTORIA_PRECADASTRO_EXTERNAL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#C15847] underline-offset-2 hover:underline"
                      onClick={() =>
                        trackPreCadastroClick({
                          page: PAGE,
                          cta_position: 'form',
                          plan: form.plano === 'a_decidir' ? undefined : `consultoria_${form.plano}`,
                          plan_name: preCadastroPlanLabel(form.plano),
                        })
                      }
                    >
                      formulário no AppOnFit
                    </a>
                    {' · '}
                    <a className="font-semibold text-[#C15847]" href={CONTACT_MAILTO}>
                      {CONTACT_EMAIL}
                    </a>
                    {' · '}
                    <a
                      className="font-semibold text-[#C15847]"
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackServiceLead('consultoria_online', {
                          page: PAGE,
                          cta_position: 'cta_final',
                        })
                      }
                    >
                      WhatsApp {WHATSAPP_DISPLAY}
                    </a>
                  </p>
                </div>
              ) : null}

              <button type="submit" disabled={submitting} className={primaryBtn}>
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Enviando...
                  </>
                ) : (
                  'Enviar pré-cadastro'
                )}
              </button>

              <p className="text-center text-xs leading-relaxed text-[#6F6A68]">
                Ao enviar, seus dados vão para o painel de atendimento da Consultoria VIP.
              </p>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ConsultingPreCadastro;
