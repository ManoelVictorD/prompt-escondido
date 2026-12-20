# Arquitetura

Página estática e CLI compartilham o mesmo núcleo puro, src/lib/analisador.js, sem dependência e sem rede.

Fluxo: entrada (texto, deep link ou percentual) passa por extrairPrompt, que nunca busca destino; analisar aplica as regras P01 a P14 e calcula nota, veredito, texto limpo e impressão da versão; a interface mede a rolagem do texto expandido e podeLiberar amarra a liberação à impressão exata, à leitura completa e às confirmações; relatorioMarkdown gera a evidência.

Decisões: renderização só com textContent; CSP com connect-src none; CLI com códigos de saída por veredito; frescor da fonte com validade que falha ao vencer.
