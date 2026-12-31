# SLO

Página estática no GitHub Pages: disponibilidade é a do provedor, sem promessa própria. Orçamento local: página abaixo de 90 KB de código, análise de prompt comum abaixo de 100 ms no navegador. Frescor da fonte do caso: revisão a cada 30 dias, com falha automática ao vencer.

## Alerta por taxa de queima

Objetivo de disponibilidade da demonstração: 99% das verificações
horárias no mês, orçamento de erro de 1%. Queima de 6 ou mais em
janela longa de 24 h com janela curta de 1 h é incidente; 3 ou mais
em 72 h com 6 h é correção priorizada; 1 ou mais em 30 dias com 72 h
revisa o orçamento. Cálculo executável em `scripts/taxa-de-queima.mjs` e regra completa
em `docs/RUNBOOK.md`.

## Queima multijanela, precisão e rearme, 2026-12-30

O alerta já declarado acima foi provado executável nesta passada:
`scripts/taxa-de-queima.mjs` calcula a queima sobre o orçamento de 1% e
sai com código de falha no limiar de incidente, exercitado em teste nos
três pares de janela. Precisão: exigir a janela curta junto da longa
evita chamado por rajada já encerrada. Cobertura: a janela de 30 dias
com 72 h pega queima lenta que as janelas curtas não veem. Detecção: a
verificação horária limita a detecção do par 24 h com 1 h a cerca de uma
hora. Rearme: o incidente só fecha com a janela curta abaixo do limiar
em verificação nova, nunca por ausência de verificação.

## Quando chamar uma pessoa (ESP-20, 2026-12-31)

Chamar uma pessoa aqui pede vazamento ou inversão: a página publicada
expondo o que o usuário colou, ou o leitor de prompt escondido
classificando instrução oculta como texto comum em caso já conhecido.
A ação é tirar do ar e corrigir antes que alguém confie no veredito
errado. Formato novo que o leitor ainda não reconhece, exemplo
desatualizado e lentidão com prompt muito longo são trabalho de
evolução em horário normal, registrados sem acordar ninguém, porque o
dano deles é a ausência de ajuda, não uma garantia falsa.
