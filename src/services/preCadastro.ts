import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { getDb } from '@/lib/firebase';
import {
  preCadastroPlanLabel,
  type PreCadastroPlanInterest,
} from '@/lib/preCadastroPlan';
import { digitsOnly, isValidWhatsapp, toE164Digits } from '@/lib/phone';

/** Mesma coleção e campos do formulário em https://apponfit.web.app/ */
export const PRE_CADASTROS_COLLECTION = 'pre_cadastros';

export const PRE_CADASTRO_SOURCE = 'site_consultoria_pre_cadastro';

export type PreCadastroGender = 'Feminino' | 'Masculino';

export type PreCadastroInput = {
  nome: string;
  email: string;
  /** DDI com ou sem +, ex.: +55 */
  countryCode?: string;
  whatsapp: string;
  genero: PreCadastroGender;
  plano: PreCadastroPlanInterest;
  /** Campo "Indicação / Mensagem" do fluxo AppOnFit (opcional). */
  indicacao?: string;
};

export type PreCadastroSuccess = {
  id: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NOME = 120;
const MAX_EMAIL = 320;
const MAX_INDICACAO = 2000;

/**
 * Monta o documento Firestore / payload do webhook.
 * `indicacao` = só o texto da cliente (vazio se ela não escreveu).
 * Plano fica só em `plano` + `planoLabel`.
 */
export function buildPreCadastroDocument(input: {
  nome: string;
  email: string;
  whatsapp: string;
  genero: PreCadastroGender;
  plano: PreCadastroPlanInterest;
  indicacao: string;
}): {
  nome: string;
  email: string;
  whatsapp: string;
  genero: PreCadastroGender;
  indicacao: string;
  plano: PreCadastroPlanInterest;
  planoLabel: string;
  origem: string;
  lido: false;
} {
  return {
    nome: input.nome,
    email: input.email,
    whatsapp: input.whatsapp,
    genero: input.genero,
    indicacao: input.indicacao,
    plano: input.plano,
    planoLabel: preCadastroPlanLabel(input.plano),
    origem: PRE_CADASTRO_SOURCE,
    lido: false,
  };
}

/**
 * Grava o pré-cadastro na coleção que o painel da Maju já consome.
 * Campos espelhados do AppOnFit + `plano` / `planoLabel` / `origem` para o painel e o n8n.
 */
export async function submitPreCadastro(input: PreCadastroInput): Promise<PreCadastroSuccess> {
  const nome = input.nome.trim();
  const email = input.email.trim().toLowerCase();
  const countryCode = input.countryCode?.trim() || '+55';
  const genero = input.genero;
  const plano = input.plano;
  const indicacao = input.indicacao?.trim() ?? '';

  if (!nome) {
    throw new Error('Informe seu nome completo.');
  }
  if (nome.length > MAX_NOME) {
    throw new Error(`O nome pode ter no máximo ${MAX_NOME} caracteres.`);
  }
  if (!email) {
    throw new Error('Informe seu e-mail.');
  }
  if (email.length > MAX_EMAIL || !EMAIL_RE.test(email)) {
    throw new Error('Informe um e-mail válido.');
  }
  if (!isValidWhatsapp(countryCode, input.whatsapp)) {
    throw new Error('Informe um WhatsApp válido com DDD.');
  }
  if (genero !== 'Feminino' && genero !== 'Masculino') {
    throw new Error('Selecione o gênero.');
  }
  if (indicacao.length > MAX_INDICACAO) {
    throw new Error(`A mensagem pode ter no máximo ${MAX_INDICACAO} caracteres.`);
  }

  const whatsapp = toE164Digits(countryCode, input.whatsapp);
  const doc = buildPreCadastroDocument({
    nome,
    email,
    whatsapp,
    genero,
    plano,
    indicacao,
  });

  let db;
  try {
    db = getDb();
  } catch {
    throw new Error(
      'Não foi possível conectar ao atendimento agora. Tente novamente em instantes ou use o formulário em apponfit.web.app.',
    );
  }

  try {
    const ref = await addDoc(collection(db, PRE_CADASTROS_COLLECTION), {
      ...doc,
      criadoEm: serverTimestamp(),
    });
    return { id: ref.id };
  } catch (err) {
    const code =
      err && typeof err === 'object' && 'code' in err
        ? String((err as { code?: string }).code)
        : '';
    if (code === 'permission-denied') {
      throw new Error(
        'O envio pelo site ainda não está liberado no painel. Use o pré-cadastro em apponfit.web.app ou fale no WhatsApp.',
      );
    }
    throw new Error(
      'Não foi possível enviar o pré-cadastro. Verifique sua conexão e tente novamente.',
    );
  }
}

/** Utilitário de teste/validação local do WhatsApp (só dígitos nacionais BR). */
export function nationalDigitsForDisplay(whatsapp: string): string {
  return digitsOnly(whatsapp).slice(0, 11);
}
