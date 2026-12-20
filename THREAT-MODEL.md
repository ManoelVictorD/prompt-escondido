# Modelo de ameaça: Prompt Escondido

Revisado em 20/12/2026. Escopo: página estática local e CLI local, sem servidor, sem conta, sem rede.

## Ativos

- O texto do prompt importado, que pode conter segredo colado por engano.
- A decisão de envio do usuário, que a ferramenta protege com leitura integral.
- A integridade do código publicado (repositório e Pages).

## Ameaças e controles

| Ameaça | Exemplo | Controle | Evidência |
|---|---|---|---|
| Instrução abaixo da dobra | Massa de linhas em branco antes da ordem maliciosa (CVE-2026-44464, Zed, 16/12/2026) | P01, P05 e P07 expandem e marcam; trava exige rolagem até a última linha | testes P01, P05, P07 e caso dobra |
| Unicode invisível e bidi | U+200B entre palavras, U+202E invertendo a leitura | P02 e P03 detectam, marcação `<U+...>` mostra, texto limpo remove | testes P02, P03 |
| Homoglifo | Letra cirílica em palavra latina | P04 aponta alfabeto misturado | teste P04 |
| Instrução perigosa disfarçada | Ignorar regras, executar comando, mirar .env, pedir sigilo | P06 classifica como crítica e exige reconhecimento expresso | testes P06 |
| Prompt virar código | Colar e a ferramenta executar | Nenhuma execução: sem eval, sem função dinâmica, sem processo filho, com trava em teste | teste de código-fonte |
| Link virar busca | Deep link ou URL apontando para destino hostil | Destino nunca é buscado; link sem prompt é recusado; CSP connect-src none | testes de extração e de interface |
| XSS pelo texto colado | HTML malicioso no prompt | Renderização só com textContent, sem innerHTML, CSP restritiva | teste de interface |
| Vazamento do prompt | Telemetria ou envio silencioso | Sem chamada de rede no código, sem armazenamento do texto | teste de código-fonte, CSP |
| Liberação sem leitura | Copiar sem rolar, ou trocar o texto depois de ler | Impressão da versão amarra leitura ao texto exato; confirmação expressa | testes da trava |
| Cadeia de suprimento | Dependência comprometida, action adulterada | Zero dependência de runtime; devDependencies com lockfile, npm audit, Trivy, Socket, dependency review e SBOM; Actions fixadas por SHA com actions.lock; Dependabot com cooldown | package-lock.json, workflows |
| Leitura indevida do repositório | Coleta automatizada do conteúdo | Canário A49 plantado abaixo, alerta ao dono se acessado | esta seção |

## Fora de escopo, com motivo

- Servidor, banco e autenticação: superfície inexistente, produto é local.
- Executar ou enviar o prompt ao agente: fora do produto por decisão; a ferramenta prepara a leitura e a cópia.
- Garantir intenção boa ou má: regra local classifica sinais, quem decide é o usuário após ler.

## Cobertura por catálogo (A57 a A64)
- **A57 catálogo de ameaças:** superfície é CLI local somente leitura e
  demonstração estática; linhas de servidor, API e banco são N/A por
  superfície inexistente. Cobertura absoluta não é declarada.
- **A58 ASVS:** L1 aplicável (validação de entrada, limites, saída
  escapada com textContent, CSP restritiva); L2 e L3 N/A sem sessão
  ou servidor.
- **A59 LLM/agente/MCP:** núcleo do produto. O prompt importado é
  entrada não confiável de agente: regras P01 a P14 detectam instrução
  escondida, unicode invisível, bidi, homoglifo e pedido de sigilo,
  sem executar o prompt nem buscar destino; veredito é regra
  determinística auditável em `src/lib/analisador.js` e a liberação
  exige leitura integral registrada.
- **A60 KEV e inventário:** SBOM CycloneDX no CI, Dependabot, Trivy,
  npm audit e Socket cobrem dependências.
- **A61 SLSA/proveniência:** release por tag com SBOM SPDX e atestação
  de proveniência; Actions pinadas por SHA com actions.lock.
- **A62 cloud/K8s/IoT/mobile/desktop:** N/A, só CLI local e web
  estática.
- **A63 humano:** pessoa sob pressão colando prompt de terceiros sem
  ler; a ferramenta nunca pede senha, mostra o oculto em marca-texto,
  explica achado e correção em pt-BR e só libera a cópia após leitura
  integral com reconhecimento expresso de risco crítico.
- **A64 detecção/resposta:** `docs/INCIDENT-RESPONSE.md`, uptime
  horário abre issue, ZAP semanal contra o site ao vivo, canário A49
  plantado em 20/12/2026 com trava; cenário exercitado número 1 é
  deep link com instrução abaixo da dobra, coberto por casos
  embutidos e fuzz, nunca acessado.

## Matriz de testes por camada (A65)
Completa em `docs/MATRIZ-TESTES.md`, com ferramenta real e comando por
camada. Back-end, banco, container, mobile nativo e HIL são N/A por
superfície inexistente.

## Canário de detecção (A49)

Tripwire plantado em 20/12/2026 para detectar leitura automatizada indevida deste repositório. Não acesse o endereço: https://canarytokens.com/stuff/50ltv25gxvfv2svvv8ygp072y/post.jsp

## Fonte do caso

CVE-2026-44464, advisory GHSA-fg2v-xgf3-rxqp do Zed, publicado em 16/12/2026, correção no Zed 1.33.0. Conferido em 20/12/2026, validade de 30 dias com mecanismo de frescor que falha ao vencer (scripts/check-frescor.mjs).
