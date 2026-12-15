/**
 * Plano de interesse do pré-cadastro da Consultoria VIP.
 * Query string: ?plano=mensal|trimestral|semestral
 * Sem query (ou valor inválido): ainda decidir.
 */

export const PRE_CADASTRO_PLAN_VALUES = [
  'a_decidir',
  'mensal',
  'trimestral',
  'semestral',
] as const;

export type PreCadastroPlanInterest = (typeof PRE_CADASTRO_PLAN_VALUES)[number];

export const PRE_CADASTRO_PLAN_OPTIONS: ReadonlyArray<{
  value: PreCadastroPlanInterest;
  label: string;
}> = [
  { value: 'a_decidir', label: 'Ainda quero decidir' },
  { value: 'mensal', label: 'Mensal' },
  { value: 'trimestral', label: 'Trimestral' },
  { value: 'semestral', label: 'Semestral' },
];

const PRODUCT_ID_TO_PLAN: Record<string, PreCadastroPlanInterest> = {
  consultoria_mensal: 'mensal',
  consultoria_trimestral: 'trimestral',
  consultoria_semestral: 'semestral',
};

export function isPreCadastroPlanInterest(value: string): value is PreCadastroPlanInterest {
  return (PRE_CADASTRO_PLAN_VALUES as readonly string[]).includes(value);
}

/** Interpreta `?plano=` da URL. Valores desconhecidos caem em "Ainda quero decidir". */
export function parsePreCadastroPlanParam(
  raw: string | null | undefined,
): PreCadastroPlanInterest {
  if (!raw) return 'a_decidir';
  const normalized = raw.trim().toLowerCase();
  if (normalized === 'decidir' || normalized === 'ainda_decidir' || normalized === 'a_decidir') {
    return 'a_decidir';
  }
  return isPreCadastroPlanInterest(normalized) ? normalized : 'a_decidir';
}

export function preCadastroPlanFromProductId(
  productId: string | null | undefined,
): PreCadastroPlanInterest | undefined {
  if (!productId) return undefined;
  return PRODUCT_ID_TO_PLAN[productId];
}

export function preCadastroPlanLabel(plan: PreCadastroPlanInterest): string {
  return PRE_CADASTRO_PLAN_OPTIONS.find((option) => option.value === plan)?.label ?? plan;
}
