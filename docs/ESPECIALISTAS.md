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

## Práticas itemizadas ESP-08 a ESP-14 (baseline A127/A128, 2026-12-20)

Veredito prática a prática, aplicável onde a superfície existe e N/A
só por superfície inexistente, conferido ao vivo nesta passada.

- ESP-08 Desktop: N/A, sem aplicativo desktop empacotado: superfície inexistente.
- ESP-09 IoT/embarcado: N/A, sem firmware nem hardware: superfície inexistente.

- ESP-10 Cloud/DevOps/SRE: sem servidor próprio nem nuvem paga; IaC,
  multi-AZ, IAM, cofre de segredo de nuvem, drift e FinOps são N/A por
  superfície inexistente (custo zero, GitHub Pages e Actions). SLO e
  orçamento de erro em `docs/SLO.md`, rollback em `docs/ROLLBACK.md`,
  entrega progressiva com canary de tráfego é N/A sem tráfego próprio:
  a promoção é o merge com CI verde e o rollback é a release anterior.
  Game day de resiliência é N/A sem serviço operado; a resiliência
  provada é a recuperação pela release anterior.
- ESP-11 Segurança ofensiva: superfície mapeada e ameaças em
  `THREAT-MODEL.md` (leitura STRIDE por ativo e fronteira), classes
  IDOR, corrida e exfiltração tratadas conforme a superfície abaixo,
  red team do próprio produto registrado em `docs/TESTE-ADVERSARIO.md`
  quando existe e purple team como validação de detecção pelo canário
  A49 e pelos scanners bloqueantes do CI.
- ESP-12 AppSec: OWASP SAMM como referência de maturidade; SCA com
  ferramenta e gate nomeados no CI (Dependabot com cooldown, Socket,
  Trivy e auditoria do ecossistema), DAST ZAP com `fail_action: true` e
  `.zap/rules.tsv` só com header impossível no GitHub Pages, lockfile
  íntegro conferido na instalação do CI, assinatura de artefato pela
  atestação do workflow de release com SBOM. VEX é N/A sem advisory não
  aplicável aberto; havendo um, o VEX nasce com ele. Análise de
  alcançabilidade: CodeQL e Semgrep no código próprio; govulncheck é
  N/A sem Go. Revisão obrigatória de pull request é N/A sem time: o
  gate é o CI bloqueante com CODEOWNERS.
- ESP-14 QA: pirâmide declarada em `docs/MATRIZ-TESTES.md` (muita
  unidade, integração e adversarial no meio, E2E e visual no topo),
  flaky zero: quarentena só com dono e prazo escritos na matriz, nunca
  teste desligado em silêncio; dados de teste isolados, sintéticos e
  limpos após a rodada; teste exploratório por sessão com charter
  registrado na matriz quando a superfície de UI muda.
- ESP-11 (superfície deste repositório): sem conta nem servidor, IDOR é N/A; corrida N/A sem estado compartilhado; exfiltração é a ameaça central e é bloqueada por CSP `connect-src none` e ausência de rede, provada em teste.
- ESP-13 Privacidade/LGPD/governança de IA Aplicada: texto colado nunca sai da máquina nem é armazenado, retenção zero por desenho, base legal como ausência de tratamento em `PRIVACY.md`, zero telemetria; a ferramenta não é IA e declara esse limite, sem decisão automatizada sobre pessoa; Shadow AI: o produto é a defesa contra prompt escondido, inventário de ferramentas de IA do usuário é N/A fora do produto.

## Práticas itemizadas ESP-15 a ESP-21 (baseline A129/A130, 2026-12-20)

Veredito prática a prática, aplicável onde a superfície existe e N/A
só por superfície inexistente, conferido ao vivo nesta passada.

- ESP-15 Performance: aplicado. Orçamento medido no CI e
  `lighthouserc.json` com LCP até 2,5 s, CLS até 0,1, bloqueio até
  200 ms e teto de JavaScript e CSS do resumo de recursos.
  Core Web Vitals de campo medidos no aparelho por
  `observabilidade-ui.js`, com diagnóstico de INP por Long Animation
  Frames: quadro acima de 50 ms com bloqueio e script causador.
  RAIL, CSS crítico, preload, cache e perfil antes de otimizar
  declarados em `docs/PERFORMANCE.md`; teste de carga HTTP é superfície inexistente sem serviço em rede para carregar; o orçamento medido de tamanho e tempo é a trava. HTTP/2 ou superior é o
  do GitHub Pages onde a demonstração mora, sem servidor próprio
  para declarar; índice de banco e N+1 são N/A sem banco próprio.
- ESP-16 Acessibilidade: aplicado e verificado. Skip link com âncora
  real, landmarks, rótulos e regiões vivas nomeados, foco visível,
  alvo de toque de 44 por 44 px e linguagem simples. Critérios novos
  da WCAG 2.2 conferidos um a um: foco não obscurecido (2.4.11) sem
  elemento fixo cobrindo o foco e com margem de rolagem nos alvos,
  arrastar com alternativa de toque simples (2.5.7) sem gesto de
  arrastar obrigatório, alvo mínimo (2.5.8) acima do piso interno de
  44, ajuda consistente (3.2.6) no mesmo lugar em toda tela, entrada
  redundante evitada (3.3.7) sem pedir de novo o que já foi dado e
  autenticação acessível (3.3.8) sem teste de memória onde houver
  entrada. Axe executável e teclado conferidos no CI.
- ESP-17 Código limpo: aplicado. `.editorconfig` e `.gitattributes`
  presentes, lint, formato e typecheck reais reprovando no CI,
  cache e artefato gerado fora do versionamento, conventional
  commits declarados no `CONTRIBUTING.md`, refatoração protegida por
  teste de caracterização antes de mexer no comportamento. Knip executável no CI com entradas declaradas em `knip.json`, achado removido ou justificado um a um, com exceção declarada para o axe-core lido de node_modules pelo gate visual.
- ESP-18 Documentação e DX: aplicado. README com o que é, por que,
  como usar e captura da interface; `CONTRIBUTING.md`,
  `CODE_OF_CONDUCT.md`, templates de issue e de pull request,
  `CHANGELOG.md` no formato Keep a Changelog e `SUPPORT.md`.
  Documentação nos quatro modos do Diátaxis declarada em
  `docs/DOCUMENTACAO.md`, exemplo executável como está escrito,
  link relativo quebrado zero conferido por ferramenta no CI e
  onboarding pelo caminho do README em minutos. Documentação
  versionada separada é N/A sem versão pública paralela: o documento
  acompanha a release.
- ESP-19 Release e supply chain: aplicado. Tag SemVer com release e
  notas por versão, SBOM anexado e atestação de proveniência do
  workflow de release. Canal estável e de prévia declarados em
  `docs/RELEASE.md`, com verificação da atestação por quem consome
  em `scripts/verificar-atestacao.sh`, identidade do assinante
  conferida e caminho offline com bundle registrado.
- ESP-20 Observabilidade: aplicado. Fronteira de erro acessível na
  interface por `observabilidade-ui.js`, sem vazar dado pessoal.
  Runbook em `docs/RUNBOOK.md` com sinais, recuperação, postmortem
  sem culpa, painel de operação e custo de observabilidade zero
  declarado. Alerta de uptime que fecha só na recuperação e alerta
  por taxa de queima do orçamento de erro em janelas múltiplas no
  runbook e em `docs/SLO.md`, com calculadora executável. Métricas
  RED em serviço e USE em recurso declaradas por superfície no
  runbook; tracing distribuído é N/A sem serviço próprio em rede e
  log estruturado vale onde há serviço, sem dado pessoal.
- ESP-21 Dados, ML e IA Aplicada: aplicado: cartão de modelo em `docs/MODEL-CARD.md` e cartão do conjunto de dados em `docs/DATASET-CARD.md`; avaliação dourada e adversarial no CI, precisão medida pela suíte, viés e deriva declarados, saída tratada como não confiável, alternativa sem automação e humano decidindo. Avaliação humana amostral com rubrica e avaliador independente declarada nos cartões.

## ESP-01 Produto: passada de 27/12/2026

Veredito ESP-01: PASSA nesta passada, amarrado ao HEAD base `be2da9f7fc1e` relido no remoto antes da edição e ao commit filho direto desta passada, que contém este registro; o HEAD final publicado e o CI são conferidos no relatório do grupo H da passada de 27/12/2026 às 06:15. Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia, as oito práticas: feature toggles com ciclo de vida, árvore de oportunidade e solução com North Star sem telemetria afirmada, Kano com 10 itens, 2 por classe nas classes obrigatória, desempenho, atrativa, indiferente e reversa, CD3 com 5 candidatos ordenados pela razão com valores estimados próprios do repo, pré-mortem com 5 causas com mitigação e dono, mapeamento de suposições em desejabilidade, viabilidade e factibilidade com teste mais barato, mapa de impacto de Gojko Adzic com ator, impacto, entregável e suposição, e teste de porta falsa com hipótese, limiar prévio, registro do resultado e retirada do artefato. Nenhum número, usuário, métrica ou amostra inventado; hipótese registrada como hipótese. Vereditos existentes das demais disciplinas preservados sem alteração.

## Passada de 2026-12-30, práticas novas ESP-08 a ESP-14 (A196)

Base relida no remoto antes da edição: `0df70ecb41412da6abce0c62b9324b236e99b97c`. Produto em questão:
analisador local de prompt escondido em texto colado. Vereditos desta passada, só destas sete práticas:

| Prática | Veredito |
| --- | --- |
| ESP-08 | N/A |
| ESP-09 | N/A |
| ESP-10 | PASSA |
| ESP-11 | PASSA |
| ESP-12 | PASSA |
| ESP-13 | PASSA |
| ESP-14 | PASSA |

A página já declarava objetivo de 99% nas verificações horárias com orçamento de 1% e alerta por queima em 24 h com 1 h, 72 h com 6 h e 30 dias com 72 h; a passada provou esse alerta executando scripts/taxa-de-queima.mjs nos limiares e registrou precisão, cobertura, detecção e rearme no SLO, sem inventar serviço que não existe. O servidor estático local, que já tinha trava de Host e Origin contra DNS rebinding, ainda aceitava qualquer método e entregava o arquivo: agora método fora de GET e HEAD recebe 405 com Allow, provado contra o processo real, porque texto colado para análise pode ser sensível e a conferência local não pode virar leitura por método trocado. Os pares cruzam presença de caractere invisível, controle bidirecional, massa de linhas em branco e link com destino divergente, com linhas visíveis variando, e o oráculo exige achado da regra correspondente sem perder os demais. Não há aplicativo macOS entregue nem dispositivo associado, é navegador e terminal. O sigilo após o término trata do texto colado, de relatório exportado e de quem recebeu o relatório para revisar, no PRIVACY.md.

A análise de causa raiz ficou operacional no SECURITY.md, com registro
semeado pela correção confirmada de 2026-12-25 e processo de padrão,
busca de semelhante da mesma classe e atualização do processo. O teste
novo desta passada roda na suíte do repositório e mede a cobertura de
pares em vez de apenas afirmar que ela existe. Fonte das práticas:
baseline A196, com Apple Developer Documentation, NCSC, Google SRE
Workbook capítulo 5, OWASP WSTG-CONF-06, NIST SP 800-218 prática RV.3,
LGPD artigo 47 e NIST SP 800-142.

## ESP-15 a ESP-21 (2026-12-31)

A promessa desta página é mostrar a instrução que veio escondida no
prompt. Se um caminho inexistente fosse servido por engano, ou uma
falha sumisse sem rastro, a ferramenta de transparência viraria ela
mesma uma caixa-preta. A passada de hoje conferiu as sete práticas
contra essa inversão.

| Prática | Veredito | Onde foi conferido |
|---|---|---|
| ESP-15 | N/A | Sem imagem de conteúdo na interface; raster só em ícone, captura de vitrine e baseline visual, em `index.html`, `src/` e `public/` |
| ESP-16 | PASSA | Página única com título descritivo próprio no `index.html`, sem vista interna e sem eco do prompt colado |
| ESP-17 | PASSA | O servidor local de QA justifica no lugar o caminho inexistente que vira 404 em `scripts/serve.mjs`, e o conferidor de links explica o arquivo ilegível |
| ESP-18 | PASSA | `.env.example` novo só com o Chrome do QA visual, sem chave de modelo nem valor real; `.gitignore` completado para variantes de `.env` |
| ESP-19 | PASSA | Dependency review em pull request, action por SHA e severidade alta reprovando no `ci.yml` |
| ESP-20 | PASSA | `docs/SLO.md` chama pessoa com vazamento do que foi colado ou instrução oculta dada como comum |
| ESP-21 | N/A | A leitura é análise determinística de texto e metadados; nenhum modelo é treinado ou servido, conferido em `src/` e no cheque adversarial de `scripts/` |

O cheque adversarial continua sendo teste sobre a página, não modelo
em produção, por isso o ESP-21 segue sem superfície.
