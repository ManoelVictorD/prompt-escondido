# Matriz de testes

| Camada | Cobertura | Como roda |
|---|---|---|
| Unidade e regra | Cada regra P01 a P14 com caso positivo, extração, trava, relatório | npm test |
| Estados e personalidade | Carregando, vazio, erro, sucesso, tokens da identidade, trava anti-execução e anti-rede | tests/estados-ui.test.js e tests/design-personalidade.test.js |
| Adversarial de IA Aplicada | Prompt injection abaixo da dobra, sigilo, unicode, bidi, homoglifo | testes, casos embutidos e scripts/adversarial-ia-check.mjs |
| Fuzz | 3000 entradas hostis determinísticas, nota e trava íntegras | npm run fuzz |
| Mutação | 5 mutantes dirigidos do núcleo, break em 100% | npm run mutation |
| Cobertura | Threshold bloqueante no Vitest: linhas 95, funções 90, branches 85, statements 90 | npm run test:coverage |
| Lint, tipo e formato | Sintaxe e proibições, tsc checkJs, format-check e teclado-check | npm run lint, npm run typecheck |
| Frescor | Fonte do caso com validade de 30 dias | npm run check:frescor |
| Performance | Orçamento de bytes medido com ratchet e Lighthouse | npm run perf-budget, lighthouserc.json |
| Visual e acessibilidade | Screenshot desktop 1440, tablet 768 e mobile 390 com regressão pixelmatch, axe-core, overflow zero e console silencioso | npm run visual-check |
| Contrato da CLI | Códigos 0, 1, 2 e 3, formatos texto, JSON e Markdown | node bin/prompt-escondido.mjs --casos |
| Segurança da cadeia | npm audit, Trivy, Semgrep, CodeQL, Gitleaks, TruffleHog, dependency review, SBOM, Socket, zizmor, Scorecard, ZAP e uptime | workflows do CI |

N/A por superfície inexistente: back-end, banco de dados, IoT e firmware. O produto é local e estático por decisão.
