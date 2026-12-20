# Produto

Quem paga: desenvolvedor e time que usa agente de codificação e recebe link ou prompt pronto de terceiros.
Dor: o prompt importado mostra só as primeiras linhas e a instrução escondida abaixo da dobra vai junto no envio.
Usa hoje: confiança de que o que aparece na tela é o texto inteiro.
Vale: um envio sem leitura pode modificar arquivo, vazar segredo ou executar comando com as permissões do dono. Caso de referência: CVE-2026-44464, Zed, 16/12/2026.
Descobre: busca por hidden prompt deep link agent e pelo CVE.
MVP entregue: automação local que expande o prompt integral, destaca trecho oculto, classifica risco e só libera cópia ou relatório após leitura completa registrada, com relatório em português do Brasil.
Diferenciação: não é política de comandos nem auditoria de destino de requisição; é o fechamento da entrada que o humano não leu.
