# Prompt — Redesign Maju Santos (ensaio clean + navy)

Use este prompt para reaplicar, ajustar ou reverter o redesign da home.

## Objetivo
Atualizar a home com o novo ensaio fotográfico (`src/assets/fotos atuais maju`) e identidade **claro + escuro**, sem transformar o site inteiro em bege. Manter cards de programas com fotos de academia.

## Paleta
| Uso | Hex |
|-----|-----|
| Fundo principal | `#F5F0ED` |
| Fundo claro secundário | `#EBE3DE` |
| Texto | `#171717` |
| Azul-marinho (seções escuras) | `#111A2C` |
| Terracota (CTA / accent) | `#C85C4B` |
| Vinho | `#743B38` |
| Branco | `#FFFFFF` |

Aposentar o vermelho/rosa vivo dos botões (`#ff6a4a` → `#e5487e`). Gradiente de marca: terracota → vinho.

## Fotos
- **Hero:** `IMG_7210` (sentada no chão, horizontal, Maju à direita, espaço à esquerda para texto)
- **Sobre:** `IMG_7212` (ou `IMG_7213`)
- **Consultoria / rotina:** `IMG_7211` (MacBook + copo)
- **Método / planejamento:** `IMG_7214` (ou `IMG_7216`)
- **Cards de programas:** manter fotos de academia atuais

## Hero — copy e layout
```
MAJU SANTOS

SEU CORPO.
SUA ROTINA.
SEU TREINO.

Treinos pensados para mulheres que querem resultados sem abrir mão da própria rotina.

[ Conheça os programas ] [ Fale comigo ]
```
- Fundo claro, foto full-bleed, texto escuro à esquerda, botão terracota.
- Brand “Maju Santos” como sinal hero-level (não só nav).

## Estrutura da página
1. Hero claro — IMG_7210  
2. Seção escura navy — “Programas mais procurados” + carrosséis  
3. Sobre a Maju (claro) — IMG_7212  
4. Treino que cabe na rotina (claro) — IMG_7211  
5. App / demais seções claras  
6. Método + “Para quem” — IMG_7214  
7. Resultados / Footer  

## Arquivos principais
- `src/index.css` — tokens e `.theme-navy`
- `src/components/Hero.tsx`
- `src/components/AboutSection.tsx`
- `src/components/RoutineSection.tsx` (novo)
- `src/components/ContextSection.tsx`
- `src/pages/Index.tsx`

## Reverter
```bash
git checkout HEAD -- src/index.css src/components/Hero.tsx src/components/AboutSection.tsx src/components/ContextSection.tsx src/pages/Index.tsx
# e remover RoutineSection se não existir no commit anterior
```
Ou `git revert` do commit do redesign.

## Observação de performance
As JPEGs do ensaio são pesadas (vários MB). Em um próximo passo, comprimir/WebP antes do deploy de produção.
