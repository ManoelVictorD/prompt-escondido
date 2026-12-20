# Dicionário de dados

- veredito: liberado, revisar, bloqueado ou vazio.
- nota: 0 a 100, desconto por severidade do achado (crítica 34, alta 18, média 8, baixa 3).
- achado: regra, severidade, linha, título, detalhe, correção e trecho marcado.
- impressão: FNV-1a de 32 bits do texto, identifica a versão lida; não é assinatura de segurança.
- leitura: impressão, linhas vistas, confirmação expressa e reconhecimento de risco quando crítico.
- texto limpo: sem invisíveis e controles, linhas em branco colapsadas; instrução perigosa não é apagada.
