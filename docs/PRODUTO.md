# Produto

Quem paga: desenvolvedor e time que usa agente de codificação e recebe link ou prompt pronto de terceiros.
Dor: o prompt importado mostra só as primeiras linhas e a instrução escondida abaixo da dobra vai junto no envio.
Usa hoje: confiança de que o que aparece na tela é o texto inteiro.
Vale: um envio sem leitura pode modificar arquivo, vazar segredo ou executar comando com as permissões do dono. Caso de referência: CVE-2026-44464, Zed, 16/12/2026.
Descobre: busca por hidden prompt deep link agent e pelo CVE.
MVP entregue: automação local que expande o prompt integral, destaca trecho oculto, classifica risco e só libera cópia ou relatório após leitura completa registrada, com relatório em português do Brasil.
Diferenciação: não é política de comandos nem auditoria de destino de requisição; é o fechamento da entrada que o humano não leu.

## Produto, persona e métricas (ESP-01)

Jobs-to-be-done (JTBD): Quando recebo um prompt importado, quero ler o texto inteiro com o trecho oculto destacado, para só enviar o que eu realmente li.

Métrica North Star: Prompts importados expandidos e lidos até o fim antes da cópia liberada.

Métrica de guarda: Nada é executado nem buscado na rede e a cópia não libera sem leitura integral registrada.

Critério de aceite: fluxo principal funciona como documentado, com estados de erro claros, acessível por teclado com foco visível e movimento reduzido, e regressão coberta por teste automatizado no CI.

## ESP-01 Produto: práticas vigentes (passada de 27/12/2026)

Registro de produto sem número inventado: hipótese aparece como hipótese, sem amostra, usuário ou métrica afirmada. Medição é local quando existir, sem telemetria de terceiros. As oito práticas desta passada: feature toggles com ciclo de vida, árvore de oportunidade e solução com North Star, Kano, CD3, pré-mortem, mapeamento de suposições, mapa de impacto e teste de porta falsa.

### Feature toggles com ciclo de vida

Fonte: Hodgson e Fowler, Feature Toggles. Todo toggle admitido tem tipo, dono, prazo ou condição de remoção e teste nos dois estados; experimento só liga com hipótese e métrica de guarda registradas antes.

| Toggle | Tipo | Dono | Remoção | Teste nos dois estados |
|---|---|---|---|---|
| relatório em Markdown, JSON e texto limpo sugerido | liberação | mantenedor | remover formato que deixar de carregar veredito e achados | cada formato sai só depois da leitura integral registrada |
| limiar de linhas visíveis da dobra simulada na CLI | ops | mantenedor | sem remoção, é o parâmetro que simula a tela de quem recebe | dobra curta e longa marcam o oculto no mesmo prompt |

### Árvore de oportunidade e solução (OST)

North Star (definição registrada, sem telemetria afirmada): prompts importados expandidos e lidos até a última linha antes de qualquer cópia liberada, com o trecho oculto destacado e nada executado nem buscado na rede. Definição registrada sem telemetria coletada hoje; métrica como hipótese e instrumentação futura local, sem inventar dado.

Oportunidades a partir da dor real:
- o editor mostra as primeiras linhas e o resto vai junto no envio
- unicode invisível e controle bidirecional não aparecem na leitura comum
- link de prompt pronto chega com a confiança de quem compartilhou
- copiar para conferir em outro lugar espalha a instrução escondida

Soluções comparadas:

| Solução | Decisão | Motivo |
|---|---|---|
| expansão integral com dobra simulada, regras P01 a P14 e liberação só após leitura | adotada | fecha a entrada que o humano não leu, sem executar nada |
| bloquear todo prompt importado | descartada | prompt legítimo de terceiro também existe |
| resumo automático do prompt por modelo | descartada | resumo esconde justamente o trecho que importa |

Hipótese e teste de suposição com limiar antes de construir: ver o trecho oculto em marca-texto faz a pessoa ler até o fim antes de copiar. Teste: prompt de exemplo com instrução abaixo da dobra; limiar hipotético de apontar a instrução escondida sem ajuda. Sem amostra coletada.

### Kano (hipótese, sem amostra)

Classificação hipotética com 10 itens, 2 por classe nas classes obrigatória, desempenho, atrativa, indiferente e reversa, sem questionário aplicado e sem coeficiente inventado. Regra de decisão: obrigatória incompleta reprova lançamento; indiferente e reversa só permanecem ou são recusadas com a justificativa registrada.

| Funcionalidade | Classe Kano | Justificativa |
|---|---|---|
| prompt nunca executado e destino nunca buscado | obrigatória | executar ou buscar é o dano que o produto evita |
| cópia só depois de leitura integral registrada | obrigatória | liberar antes da leitura anula a ferramenta |
| regras P01 a P14 com achado nomeado | desempenho | quanto mais sinal nomeado, mais clara a decisão |
| invisível exibido como código do caractere | desempenho | torna visível o que a tela esconde |
| impressão da versão que derruba a liberação se o texto mudar | atrativa | impede trocar o texto depois de ler |
| códigos de saída 0, 1, 2 e 3 na CLI | atrativa | permite travar o envio em automação do time |
| tema visual do destaque | indiferente | não decide o risco; justificativa registrada |
| nota decorativa sem achado ao lado | indiferente | ajuda pouco; mantida só com custo baixo |
| enviar o prompt para análise em nuvem | reversa | prompt pode mirar segredo; recusado |
| liberar cópia com achado crítico sem reconhecimento | reversa | silencia o risco nomeado; recusado |

### CD3: custo de atraso dividido pela duração

Custo de atraso por semana em ordem de grandeza declarada como estimativa de produto, unidade relativa própria deste repo, sem dado financeiro medido. Duração até resultado utilizável em semanas, também estimada. Fila ordenada da maior para a menor razão; dependência obrigatória e item de data fixa não são substituídos pela razão. Recalcular quando escopo ou prazo mudar.

| Item candidato | Custo de atraso por semana (estimativa) | Duração até utilizável (semanas, estimativa) | CD3 |
|---|---:|---:|---:|
| regra nova para instrução escondida em comentário de marcação | 14 | 2 | 7 |
| guia de leitura do relatório para quem recebe link de agente | 6,5 | 1 | 6,5 |
| caso de homoglifo em nome de arquivo do prompt | 8 | 2 | 4 |
| modo de conferência em lote de prompts de um repositório | 10 | 4 | 2,5 |
| exemplo comentado de cada regra P01 a P14 | 5 | 2 | 2,5 |

### Pré-mortem

Premissa: daqui a um ano o produto fracassou de forma espetacular e pública. Causas plausíveis específicas escritas antes da discussão, cada uma convertida em mitigação, sinal de alerta precoce ou decisão registrada, com dono da mitigação:

- Causa: regra nova de ocultação passa sem achado. Resposta: sinal precoce: casos por regra na suíte; decisão: ocultação nova entra com regra e caso; dono: mantenedor.
- Causa: pessoa rola até o fim sem ler e confirma. Resposta: mitigação: reconhecimento expresso quando há achado crítico; dono: mantenedor.
- Causa: prompt legítimo com achado é descartado por medo. Resposta: mitigação: veredito separa revisar de bloqueado e explica o sinal; dono: mantenedor.
- Causa: texto limpo sugerido muda o sentido do prompt. Resposta: mitigação: original e limpo lado a lado, cópia é escolha registrada; dono: mantenedor.
- Causa: link sem prompt embutido é buscado por curiosidade. Resposta: mitigação: recusa com explicação e nenhuma chamada de rede, com trava em teste; dono: mantenedor.

### Mapeamento de suposições

Cada crença classificada em desejabilidade, viabilidade ou factibilidade e posicionada por importância e evidência observável. O quadrante importante e sem evidência é testado primeiro pelo teste mais barato registrado; opinião sem observação conta como ausência de evidência. Decisão de perseverar, pivotar ou encerrar registrada com o resultado do teste.

| Suposição | Tipo | Importância | Evidência | Teste mais barato do quadrante importante sem evidência | Decisão registrada |
|---|---|---|---|---|---|
| quem recebe prompt de terceiro quer ler o inteiro antes de enviar | desejabilidade | alta | baixa | prompt de exemplo com dobra e observação da leitura | perseverar se ler até o fim; encurtar o caminho se abandonar |
| marca-texto no oculto basta para entender o risco | desejabilidade | alta | baixa | apontar a instrução escondida após a expansão | perseverar; nomear melhor o achado se não apontar |
| regras locais cobrem a ocultação comum sem modelo | viabilidade | alta | média | casos plantados por regra e fuzz de unicode | perseverar local; regra nova onde escapar |
| CLI com código de saída entra na automação do time | factibilidade | média | baixa | rodar a CLI em pasta de exemplo e ler o código | perseverar se o código for usado como trava |
| leitura integral registrada não vira burocracia vazia | desejabilidade | média | baixa | observar confirmação com achado crítico plantado | perseverar; reforçar o reconhecimento se for automático |
| relatório em Markdown serve para discutir o prompt | viabilidade | média | baixa | gerar relatório de exemplo e ler como revisor | perseverar; ajustar campo que faltar |

### Mapa de impacto

Objetivo mensurável no centro, atores que podem ajudar ou bloquear, impacto como mudança de comportamento observável, entregável ligado a impacto nomeado e suposição testável, sem entrega órfã. Fonte: Gojko Adzic, Impact Mapping. Replanejamento registrado quando o impacto for atingido ou a entrega não mover o comportamento.

Objetivo: prompts importados expandidos e lidos até a última linha antes de qualquer cópia liberada, com o trecho oculto destacado e nada executado nem buscado na rede.

| Ator | Impacto (comportamento observável) | Entregável | Suposição testável |
|---|---|---|---|
| desenvolvedor que recebe link de prompt | expande e lê até o fim antes de enviar ao agente | guia de leitura do relatório | o destaque muda a decisão no exemplo |
| time que compartilha prompt pronto | passa a conferir o prompt em lote antes de publicar | conferência em lote de repositório | o lote acha o oculto sem executar |
| revisor de segurança | usa o relatório com achado nomeado na discussão | relatório em Markdown com fonte do caso | o achado nomeado sustenta a conversa |
| mantenedor | adiciona regra quando surgir ocultação nova | caso plantado por regra | o ciclo regra mais caso é curto |

### Teste de porta falsa

Candidata ainda sem demanda provada: botão de conferência em lote de prompts de um repositório. Ponto de entrada real no lugar onde a necessidade aparece, sugerindo disponibilidade sem cobrar por algo inexistente. Fonte: Testing Business Ideas, seção 2.5 Fake Door.

- Hipótese declarada antes da exposição: quem confere prompt um a um quer travar o lote antes de compartilhar.
- Limiar de decisão definido antes da exposição: limiar definido antes da exposição: construir só se os pedidos de aviso superarem metade dos cliques na janela registrada, com as contagens anotadas antes da decisão.
- Registro do resultado e retirada do artefato: registro: hipótese, limiar, expostos, cliques e pedidos anotados nesta seção ao fim da janela; sem exposição feita até 27/12/2026, nenhum número é afirmado. Clique leva a aviso honesto de que ainda não existe, sem enviar prompt nenhum. Retirada: a porta sai ao fim da janela, construído ou não o lote.
