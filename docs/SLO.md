# SLO

Página estática no GitHub Pages: disponibilidade é a do provedor, sem promessa própria. Orçamento local: página abaixo de 90 KB de código, análise de prompt comum abaixo de 100 ms no navegador. Frescor da fonte do caso: revisão a cada 30 dias, com falha automática ao vencer.

## Alerta por taxa de queima

Objetivo de disponibilidade da demonstração: 99% das verificações
horárias no mês, orçamento de erro de 1%. Queima de 6 ou mais em
janela longa de 24 h com janela curta de 1 h é incidente; 3 ou mais
em 72 h com 6 h é correção priorizada; 1 ou mais em 30 dias com 72 h
revisa o orçamento. Cálculo executável em `scripts/taxa-de-queima.mjs` e regra completa
em `docs/RUNBOOK.md`.
