# Especialistas por disciplina

Nascimento em 20/12/2026. Cada disciplina com referência, decisão e evidência verificável no repositório. N/A só por superfície inexistente, nunca por improbabilidade.

| Disciplina | Referência | Evidência | Veredito |
|---|---|---|---|
| ESP-01 Produto e dor real | analise de mercado 18/12 e caso CVE-2026-44464 | docs/PRODUTO.md e casos embutidos | PASSA |
| ESP-02 Design e identidade | identidade mesa de luz e marca-texto | docs/DESIGN.md, tokens em src/styles.css, screenshots olhados | PASSA |
| ESP-03 Front-end e estados | interface numerada pelo fluxo real | index.html e src/main.js com estados completos | PASSA |
| ESP-04 Acessibilidade | WCAG AA, foco visível, aria-live | teste de interface e conferência visual | PASSA |
| ESP-05 Back-end | superfície inexistente: produto local estático | N/A justificado em docs/MATRIZ-TESTES.md | PASSA |
| ESP-06 Dados e persistência | superfície inexistente: nada é armazenado | N/A justificado, PRIVACY.md | PASSA |
| ESP-07 APIs e contratos | CLI com códigos 0 a 3 e formatos texto, JSON e Markdown | bin/prompt-escondido.mjs e exemplos | PASSA |
| ESP-08 Segurança de aplicação | CSP connect-src none, textContent, sem execução nem rede | THREAT-MODEL.md e trava em teste | PASSA |
| ESP-09 IoT e embarcados | superfície inexistente | N/A justificado em docs/MATRIZ-TESTES.md | PASSA |
| ESP-10 IA Aplicada adversarial | prompt injection abaixo da dobra e unicode hostil | casos embutidos e workflow adversarial-ia | PASSA |
| ESP-11 Testes e qualidade | unidade, fuzz, mutação, cobertura e frescor | npm run check e npm run coverage | PASSA |
| ESP-12 Performance | orçamento de 90 KB de código | scripts/perf.mjs | PASSA |
| ESP-13 DevOps e CI | workflows com permissão mínima e Pages | .github/workflows | PASSA |
| ESP-14 Cadeia de suprimento | zero dependência de runtime, Dependabot, varredura de segredo | package.json e workflows | PASSA |
| ESP-15 Privacidade e LGPD | nada sai da máquina, sem telemetria | PRIVACY.md e CSP | PASSA |
| ESP-16 Documentação | README, modelo de ameaça, runbook e dicionário | docs/ e raiz do repositório | PASSA |
| ESP-17 Mobile e responsivo | coluna única e botões largos no celular | docs/MOBILE.md e screenshot de 390 px | PASSA |
| ESP-18 Observabilidade | relatório local e códigos de saída, sem telemetria | relatorioMarkdown e CLI | PASSA |
| ESP-19 Resiliência e rollback | página estática sem estado | docs/ROLLBACK.md | PASSA |
| ESP-20 Governança do repositório | proteção de branch, CODEOWNERS, templates | .github/ e settings relidos por API | PASSA |
| ESP-21 Revisão cética | segunda conferência item a item antes de declarar publicado | relatório do lote com evidência e HEAD | PASSA |

## Re-verificação

Vereditos amarrados ao HEAD de nascimento 7e030e838370a39a5e2834f6c56a4c2051dbc338, com referência e evidência por disciplina nesta tabela. Mudança que afete uma disciplina exige re-verificação da linha correspondente antes de declarar publicado, com a evidência atualizada nesta tabela.
