# Política de segurança

Reporte vulnerabilidade pelo canal privado do GitHub: aba Security do repositório, opção de reportar vulnerabilidade de forma privada (Private Vulnerability Reporting). Não abra issue pública com detalhe explorável.

Resposta esperada: confirmação de leitura em até 7 dias corridos e correção ou plano com prazo em até 30 dias, conforme a gravidade. Versão suportada: a mais recente da branch main.

Escopo: página, CLI e regras de análise. O prompt colado nunca é executado e nenhum destino é buscado; se você encontrar caminho para qualquer um dos dois, isso é vulnerabilidade crítica para este projeto.

## Análise de causa raiz de vulnerabilidade (SSDF RV.3), 2026-12-30

Registro vivo deste repositório. Toda vulnerabilidade confirmada entra
aqui com sintoma, causa raiz além do sintoma, correção, busca de
semelhante da mesma classe no restante do código e mudança de processo
quando a causa puder voltar. As causas são relidas em conjunto a cada
rotação de especialistas em busca de padrão, e padrão encontrado vira
trava mecânica ou item de checklist, nunca só recomendação.

Primeiro registro, confirmado em 2026-12-25 no commit
`be2da9f`: verificadores do repositório abriam URL sem restringir
o esquema, alerta dynamic-urllib. Causa raiz: o código de verificação
confiava na URL de entrada e não tinha lista de esquemas permitidos,
porque nasceu como ferramenta interna e a fronteira de confiança não foi
nomeada. Correção: abridor restrito a HTTP e HTTPS. Busca de semelhante
nesta passada: varredura de abridores de URL e chamadas de rede em
scripts e src, sem outro abridor irrestrito encontrado. Processo
atualizado: verificador novo que busca rede declara esquemas permitidos
antes da primeira requisição.
Segundo registro, confirmado nesta passada em 2026-12-30: o servidor
estático local de conferência respondia a qualquer método HTTP com o
arquivo pedido. Causa raiz: o tratador de requisição nunca conferia o
método, porque nasceu para conferência visual em loopback e a checagem
de Host e caminho ocupou o lugar da checagem de método. Correção:
somente GET e HEAD, o restante recebe 405 com Allow, provado por teste
com requisição real incluindo método inventado. Busca de semelhante:
outros tratadores HTTP do repositório foram varridos nesta passada e
este era o único servidor estático local. Processo atualizado: servidor
novo, mesmo de conferência, nasce com lista de métodos permitidos.
