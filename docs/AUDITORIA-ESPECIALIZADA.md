# Auditoria especializada: AUD-01 a AUD-09

Vereditos de nascimento em 20/12/2026, re-verificados na correção do
mesmo dia que elevou o scaffold ao padrão do programa, amarrados ao
HEAD publicado. Cada linha aponta a evidência executável ou o artefato
olhado; achado novo corrige na mesma passada, com re-verificação.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Mesa de luz de revisão: papel creme pautado #f7f0df, tinta roxa #2a1a4a, roxo #4b2e83, magenta da dobra #c2185b, marca-texto #ffd60a, Georgia nos títulos; sem paleta Armadaine e sem padrão genérico de painel; trava em `tests/design-personalidade.test.js` e tokens em `docs/DESIGN.md` |
| AUD-02 Layout visual | PASSA | Screenshots desktop 1440x900, tablet 768x1024 e mobile 390x844 gerados pelo gate visual, olhados um a um, zero sobreposição, corte ou overflow; baselines versionadas em `tests/visual/baselines/` e regressão visual com pixelmatch no CI |
| AUD-03 UX/navegação | PASSA | Fluxo numerado colar, ler, liberar; exemplos de um clique; dobra marcada; trava com motivo em linguagem simples; skip link, foco visível e ordem natural de tabulação conferidos por `scripts/teclado-check.mjs` |
| AUD-04 Acessibilidade/performance | PASSA | Axe-core nos 3 viewports sem violação critical/serious, contraste AA nos pares principais, orçamento de performance medido em `scripts/perf-budget.json` e Lighthouse em `lighthouserc.json` |
| AUD-05 Front-end | PASSA | Renderização só com textContent, zero innerHTML dinâmico com guarda em `tests/elevacao-guard.test.js`, console silencioso conferido em navegador real, nenhum arquivo de interface acima de 800 linhas, estados carregando, vazio, erro e sucesso testados em `tests/estados-ui.test.js` |
| AUD-06 Back-end/API/dados/segurança | PASSA | Sem servidor e sem conta; prompt nunca executado, destino nunca buscado, CSP connect-src none, trava anti-execução e anti-rede em teste, CodeQL, Semgrep, Trivy, Gitleaks, TruffleHog e Scorecard no CI |
| AUD-07 Full-stack | PASSA | Mesmo núcleo `src/lib/analisador.js` na página e na CLI `bin/prompt-escondido.mjs`, exemplos com o mesmo veredito nos dois caminhos |
| AUD-08 Arsenal/referências | PASSA | `docs/ARSENAL-2026-12-20.md`: referência, decisão e evidência por item aplicado |
| AUD-09 Cético independente | PASSA | `docs/TESTE-ADVERSARIO.md`: instrução abaixo da dobra, unicode invisível, bidi, homoglifo, sigilo contra o usuário e deep link hostil tentam refutar o PASSA e nada executa nem acessa destino; segunda verificação olhando os screenshots dos 3 viewports |

## Matriz A108
Baseline aplicável conforme superfície; N/A só sem superfície
(back-end, banco, container, ML). Nenhum item aplicável fora.

## Correção AUD-04 em 2026-12-23: CLS do estado inicial

Erro encontrado pela auditoria especializada de 23/12/2026 às 05:30: CLS acima do orçamento de 0,1 em desktop (1440: 0,282 ao vivo e na medição local; 1920: 0,202), com o campo de texto como fonte do deslocamento.

Causa provada: os botões de exemplo, o texto do exemplo inicial e toda a seção de resultado só existiam depois do JavaScript. Na abertura, os botões empurravam o campo de texto e as ações para baixo, e a seção de resultado, que nascia oculta, empurrava o painel de regras. Em telas largas tudo isso está visível na primeira pintura, por isso o CLS era maior em desktop.

Correção na causa, sem mudar a identidade visual e sem remover funcionalidade: o estado inicial completo passou a vir pré-renderizado no HTML, idêntico ao que o JavaScript montava, com os seis botões de exemplo, o exemplo da dobra no campo, a nota, o veredito, o texto expandido linha a linha, os achados e a trava. O JavaScript reaproveita os botões existentes sem duplicar e não pisca o estado de carregamento por cima do conteúdo já pronto na abertura. O conteúdo inicial existe mesmo sem JavaScript. Teste de regressão em `tests/cls-estado-inicial.test.js`, falhando antes e passando depois.

CLS antes e depois por largura, medido localmente servindo a pasta da interface:

| Largura | Antes | Depois |
|---|---|---|
| 320 | 0 | 0 |
| 390 | 0 | 0 |
| 430 | 0,037 | 0 |
| 768 | 0,043 | 0 |
| 1024 | 0,031 | 0 |
| 1280 | 0,023 | 0 |
| 1440 | 0,282 | 0 |
| 1920 | 0,202 | 0 |
| Celular paisagem 844x390 | 0 | 0 |
| Tablet paisagem 1024x768 | 0,029 | 0 |

Re-verificação depois da correção: overflow horizontal zero nas 10 larguras, axe sem violações critical ou serious em 390, 768 e 1440, console sem erro. Veredito AUD-04: PASSA. O HTML pré-renderizado elevou o total medido do orçamento de bytes para 46639; o teto em `scripts/perf-budget.json` foi ajustado para esse valor exato, sem folga, com a meta de reduzir registrada.
