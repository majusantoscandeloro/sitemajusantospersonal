import { describe, expect, it } from 'vitest';
import {
  consultingPreCadastroPath,
  PATHS,
} from '@/config/site';
import {
  parsePreCadastroPlanParam,
  preCadastroPlanFromProductId,
  preCadastroPlanLabel,
} from '@/lib/preCadastroPlan';
import { isConsultoriaPreCadastroUrl } from '@/lib/serviceLead';
import { buildPreCadastroDocument } from '@/services/preCadastro';

describe('plano de interesse do pré-cadastro', () => {
  it('interpreta a query ?plano= e cai em a_decidir quando vazia ou inválida', () => {
    expect(parsePreCadastroPlanParam(null)).toBe('a_decidir');
    expect(parsePreCadastroPlanParam('')).toBe('a_decidir');
    expect(parsePreCadastroPlanParam('foo')).toBe('a_decidir');
    expect(parsePreCadastroPlanParam('mensal')).toBe('mensal');
    expect(parsePreCadastroPlanParam('Trimestral')).toBe('trimestral');
    expect(parsePreCadastroPlanParam('semestral')).toBe('semestral');
  });

  it('mapeia productId dos cards para a query do formulário', () => {
    expect(preCadastroPlanFromProductId('consultoria_mensal')).toBe('mensal');
    expect(preCadastroPlanFromProductId('consultoria_trimestral')).toBe('trimestral');
    expect(preCadastroPlanFromProductId('consultoria_semestral')).toBe('semestral');
    expect(preCadastroPlanFromProductId('definicao_total')).toBeUndefined();
  });

  it('monta a rota interna com e sem plano', () => {
    expect(consultingPreCadastroPath()).toBe(PATHS.consultingPreCadastro);
    expect(consultingPreCadastroPath('a_decidir')).toBe(PATHS.consultingPreCadastro);
    expect(consultingPreCadastroPath('trimestral')).toBe(
      `${PATHS.consultingPreCadastro}?plano=trimestral`,
    );
    expect(preCadastroPlanLabel('trimestral')).toBe('Trimestral');
  });

  it('reconhece o formulário interno e o AppOnFit externo', () => {
    expect(isConsultoriaPreCadastroUrl(PATHS.consultingPreCadastro)).toBe(true);
    expect(
      isConsultoriaPreCadastroUrl(
        `https://majusantos.com.br${PATHS.consultingPreCadastro}?plano=mensal`,
      ),
    ).toBe(true);
    expect(isConsultoriaPreCadastroUrl('https://apponfit.web.app/')).toBe(true);
    expect(isConsultoriaPreCadastroUrl('https://majusantos.com.br/consultoria-online')).toBe(
      false,
    );
  });

  it('separa plano e indicação no documento (Mensal + A Ana me indicou)', () => {
    const doc = buildPreCadastroDocument({
      nome: 'Maria Silva',
      email: 'maria@email.com',
      whatsapp: '5514999999999',
      genero: 'Feminino',
      plano: 'mensal',
      indicacao: 'A Ana me indicou',
    });

    expect(doc.plano).toBe('mensal');
    expect(doc.planoLabel).toBe('Mensal');
    expect(doc.indicacao).toBe('A Ana me indicou');
    expect(doc.indicacao).not.toContain('Plano de interesse');
  });

  it('mantém indicacao vazia quando a cliente não escreveu', () => {
    const doc = buildPreCadastroDocument({
      nome: 'Maria Silva',
      email: 'maria@email.com',
      whatsapp: '5514999999999',
      genero: 'Feminino',
      plano: 'trimestral',
      indicacao: '',
    });

    expect(doc.planoLabel).toBe('Trimestral');
    expect(doc.indicacao).toBe('');
  });
});
