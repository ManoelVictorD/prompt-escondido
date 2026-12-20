# Especialistas por disciplina: prompt-escondido (ESP-01 a ESP-21)

Nascimento em 20/12/2026. Numeração conferida contra o ROSTER oficial
na passada ESP-01 a ESP-07 de 20/12/2026: cada código é o departamento
do ROSTER, sem disciplina inventada. A tabela anterior numerava as
disciplinas fora do ROSTER e foi remapeada preservando a evidência.
Veredito PASSA ou N/A por superfície inexistente, nunca por
improbabilidade.

| ID | Departamento | Veredito | Evidência |
|---|---|---|---|
| ESP-01 | Produto/requisitos | PASSA | dor real e caso CVE-2026-44464, produto em docs/PRODUTO.md com persona, JTBD, North Star e guarda, casos embutidos |
| ESP-02 | Arquitetura de software | PASSA | núcleo de análise separado da interface e da CLI, decisão registrada em docs/adr/0001-registro-de-decisoes.md |
| ESP-03 | UX/UI/design system | PASSA | identidade mesa de luz e marca-texto, tokens em src/styles.css, screenshots olhados nos três viewports |
| ESP-04 | Front-end | PASSA | interface numerada pelo fluxo real em index.html e src/main.js, estados completos, CSP connect-src none, console zero |
| ESP-05 | Back-end/API | PASSA | sem servidor: contrato é a CLI local com códigos de saída 0 a 3 e formatos texto, JSON e Markdown em bin/prompt-escondido.mjs |
| ESP-06 | Dados/BI | N/A | sem dataset, dashboard nem persistência: nada é armazenado, superfície inexistente, ver PRIVACY.md |
| ESP-07 | Mobile | PASSA | coluna única e botões largos no celular, manifest com maskable distinto, shortcuts, screenshots e share_target com análise local, docs/MOBILE.md |
| ESP-08 | Desktop | N/A | sem app desktop empacotado: superfície inexistente, roda no navegador e no terminal |
| ESP-09 | IoT/embarcado | N/A | sem firmware nem hardware: superfície inexistente |
| ESP-10 | Cloud/DevOps/SRE | PASSA | workflows com permissão mínima, Pages, ZAP com fail_action true e regras documentadas |
| ESP-11 | Segurança ofensiva | PASSA | prompt injection abaixo da dobra e unicode hostil atacados nos casos embutidos e no workflow adversarial-ia |
| ESP-12 | Segurança defensiva/AppSec | PASSA | CSP connect-src none, textContent, sem execução nem rede, THREAT-MODEL.md e trava em teste |
| ESP-13 | Privacidade/LGPD/governança IA | PASSA | nada sai da máquina, sem telemetria, PRIVACY.md e CSP |
| ESP-14 | QA/testes todas camadas | PASSA | unidade, fuzz, mutação, cobertura e frescor no CI, matriz em docs/MATRIZ-TESTES.md |
| ESP-15 | Performance | PASSA | orçamento de 90 KB de código conferido em scripts/perf.mjs |
| ESP-16 | Acessibilidade | PASSA | WCAG AA, foco visível, aria-live, skip-link com âncora real, teste de interface e conferência visual |
| ESP-17 | Código limpo/higiene | PASSA | lint e format check no CI, módulos pequenos, sem código morto do modelo |
| ESP-18 | Documentação/DX | PASSA | README com screenshot, modelo de ameaça, runbook e dicionário em docs/ e na raiz |
| ESP-19 | Release/supply chain | PASSA | zero dependência de runtime, Dependabot, varredura de segredo, release fechada com SBOM |
| ESP-20 | Observabilidade/incidente | PASSA | relatório local e códigos de saída, sem telemetria, plano em docs/ROLLBACK.md |
| ESP-21 | Dados/ML/IA | PASSA | superfície de IA Aplicada é a entrada hostil: injeção de prompt detectada e destacada, saída nunca executada, workflow adversarial-ia |

## Re-verificação

Vereditos amarrados ao HEAD da passada ESP-01 a ESP-07 de 20/12/2026.
Mudança que afete uma disciplina exige re-verificação da linha
correspondente antes de declarar publicado, com a evidência atualizada
nesta tabela.
