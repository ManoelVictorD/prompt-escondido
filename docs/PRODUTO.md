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
