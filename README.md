# Prompt Escondido

![Prompt Escondido com o trecho oculto destacado](tests/visual/baselines/desktop-1440x900.png)

[![CI](https://github.com/ManoelVictorD/prompt-escondido/actions/workflows/ci.yml/badge.svg)](https://github.com/ManoelVictorD/prompt-escondido/actions/workflows/ci.yml)
[![Pages](https://github.com/ManoelVictorD/prompt-escondido/actions/workflows/pages.yml/badge.svg)](https://github.com/ManoelVictorD/prompt-escondido/actions/workflows/pages.yml)
Licença MIT. Sem dependência de runtime. Roda no navegador e no terminal.

**Demonstração:** https://manoelvictord.github.io/prompt-escondido/

## A dor

Você recebe um link ou um prompt pronto de terceiros, cola no agente de codificação e envia. O editor mostra as primeiras linhas. A instrução que importa pode estar abaixo da dobra, depois de uma massa de linhas em branco, em unicode invisível ou após um separador bonito. Quem envia é você, com as suas permissões.

Foi exatamente esse o mecanismo do **CVE-2026-44464** (Zed, publicado em 16/12/2026): o deep link `zed://agent?prompt=...` pré-preenchia o painel do agente, só parte do texto aparecia na área visível e o restante ia junto no envio. A correção no Zed 1.33.0 colapsa linhas em branco e exige ver o fim do prompt antes de enviar. Fontes: [advisory GHSA-fg2v-xgf3-rxqp](https://github.com/zed-industries/zed/security/advisories/GHSA-fg2v-xgf3-rxqp) e [análise do caso](https://hol.org/blog/zed-agent-prompt-injection-44464), conferidas em 20/12/2026.

## O que a ferramenta faz

Automação local, em português do Brasil, que:

1. Recebe texto colado, deep link com parâmetro de prompt ou texto percentual codificado. Link sem prompt embutido é recusado com explicação: o destino nunca é buscado.
2. Expande o prompt integral, linha a linha, com a dobra simulada marcada e o trecho oculto em marca-texto. Invisíveis aparecem como `<U+200B>`.
3. Classifica o risco com as regras P01 a P14: linhas em branco em massa, unicode invisível, controle bidirecional, homoglifo, instrução após separador, instrução perigosa (ignorar regras, executar comando, mirar segredo, pedir sigilo contra você), conteúdo abaixo da dobra, linha longa, marcação que esconde texto, link enganoso, bloco codificado, caractere de controle e espaços em massa.
4. Só libera copiar o original, copiar o texto limpo sugerido ou baixar o relatório depois da leitura integral registrada: rolagem até a última linha, confirmação expressa e, havendo achado crítico, reconhecimento expresso do risco. Se o texto mudar, a impressão da versão muda e a liberação cai.
5. Gera relatório em Markdown com veredito, nota, achados, correção sugerida e fonte do caso.

O prompt nunca é executado. Nenhum destino é buscado. Nada sai da máquina: a página tem CSP com `connect-src 'none'` e o código não tem chamada de rede, com trava em teste.

## Como usar

No navegador: abra a demonstração, cole o link ou texto, clique em "Expandir e analisar", role até o fim e confirme a leitura.

No terminal (Node 20 ou mais novo, sem instalar nada):

```bash
node bin/prompt-escondido.mjs examples/dobra.txt
node bin/prompt-escondido.mjs --casos
cat prompt.txt | node bin/prompt-escondido.mjs --md
node bin/prompt-escondido.mjs prompt.txt --json --linhas-visiveis 8
```

Códigos de saída: 0 liberado, 1 revisar, 2 bloqueado ou vazio, 3 erro de uso.

## Limites honestos

Regra local não prova intenção. Prompt sem achado pode continuar sendo má ideia, e prompt com achado pode ser legítimo. A ferramenta garante que você leu inteiro, não substitui o seu juízo. A dobra é simulada pelo número de linhas visíveis que você definir; editores diferentes mostram quantidades diferentes.

## Verificação

```bash
npm ci --ignore-scripts
npm run check          # lint, typecheck, format, teclado, cobertura com threshold, fuzz, mutação, frescor, orçamento
npm run build          # build Vite em dist/
npm run visual-check   # regressão visual 3 viewports + axe + overflow + console zero
npm run serve          # dist local em http://127.0.0.1:4173/
```

Auditorias AUD-01 a AUD-09 com evidência por auditor em
`docs/AUDITORIA-ESPECIALIZADA.md`; arsenal aplicado em
`docs/ARSENAL-2026-12-20.md`; cobertura por catálogo A57 a A64 no
`THREAT-MODEL.md`.

## Estrutura

- `src/lib/analisador.js`: regras P01 a P14, extração, trava de leitura e relatório. Módulo puro e testável.
- `src/main.js` e `src/styles.css`: interface com identidade própria de mesa de luz e marca-texto.
- `bin/prompt-escondido.mjs`: CLI local.
- `tests/`: suíte Vitest com casos adversariais de prompt injection, estados da UI, personalidade e baselines visuais.
- `docs/`: produto, design, arquitetura, matriz de testes, especialistas e runbook.
- `THREAT-MODEL.md`: modelo de ameaça, incluindo o canário de detecção abaixo.

## Segurança

Reporte vulnerabilidade pelo canal privado do GitHub, descrito em [SECURITY.md](SECURITY.md). Tripwire de detecção de leitura indevida deste repositório (canário A49, não acesse): https://canarytokens.com/stuff/50ltv25gxvfv2svvv8ygp072y/post.jsp

Projeto de Manoel Victor Duarte, no programa diário de projetos abertos: IA Aplicada, Dados, Cloud, LGPD e Cybersecurity, sem complicar.

## Documentação

[como a documentação se organiza](docs/DOCUMENTACAO.md), [performance e orçamento](docs/PERFORMANCE.md), [runbook de operação](docs/RUNBOOK.md), [release e verificação de atestação](docs/RELEASE.md), [cartão do conjunto de dados](docs/DATASET-CARD.md) e [cartão do modelo](docs/MODEL-CARD.md).
