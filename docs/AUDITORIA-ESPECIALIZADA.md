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
