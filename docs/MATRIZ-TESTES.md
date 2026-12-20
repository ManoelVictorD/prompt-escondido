# Matriz de testes

| Camada | Cobertura | Como roda |
|---|---|---|
| Unidade e regra | Cada regra P01 a P14 com caso positivo, extração, trava, relatório | npm test |
| Adversarial de IA Aplicada | Prompt injection abaixo da dobra, sigilo, unicode, bidi, homoglifo | testes e casos embutidos |
| Fuzz | 3000 entradas hostis determinísticas, nota e trava íntegras | npm run fuzz |
| Mutação | 5 mutantes dirigidos do núcleo, break em 100% | npm run mutacao |
| Cobertura | Núcleo medido com cobertura do Node | npm run coverage |
| Lint e proibições | Sintaxe, sem execução, sem rede, sem innerHTML, sem travessão, tamanho de arquivo | npm run lint |
| Frescor | Fonte do caso com validade de 30 dias | npm run frescor |
| Performance | Orçamento de bytes da página | npm run perf |
| Visual | Screenshots desktop, tablet e celular olhados no nascimento; console e acessibilidade no CI | scripts/visual.mjs e workflow |
| Contrato da CLI | Códigos 0, 1, 2 e 3, formatos texto, JSON e Markdown | uso manual e exemplos |

N/A por superfície inexistente: back-end, banco de dados, IoT e firmware. O produto é local e estático por decisão.
