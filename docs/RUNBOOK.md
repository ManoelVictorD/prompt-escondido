# Runbook

Publicar: push na main dispara CI e Pages. Conferir workflows verdes no HEAD e a página ao vivo com título.
Se o CI reprovar: ler o log do job, corrigir a causa, nunca afrouxar a trava para passar.
Se a fonte do caso vencer no frescor: reconferir o advisory, atualizar revisadoEm e a validade com evidência.
Se o canário A49 alertar: registrar horário e origem do alerta, revisar acessos e não acessar o endereço do canário.
Rollback: reverter o commit pela API e republicar; a página é estática e sem estado.
