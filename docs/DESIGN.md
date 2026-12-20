# Design

Identidade própria: mesa de luz de revisão. Papel creme pautado (#f7f0df), tinta roxa (#2a1a4a), roxo de carimbo (#4b2e83), magenta de dobra (#c2185b) e marca-texto amarelo (#ffd60a) sobre o trecho oculto. Título em Georgia, texto em fonte do sistema, prompt em monoespaçada. Nenhuma paleta de outro projeto, nenhum visual genérico de painel.

Tokens vivem em src/styles.css, em variáveis no :root. Hierarquia: uma ideia dominante por seção, numerada como o fluxo real (colar, ler, liberar). Estados completos: aguardando, erro de entrada vazia, análise pronta, travado com motivo, liberado, cópia recusada pelo navegador, botões desabilitados, hover, foco visível e active. Responsivo em desktop, tablet e celular, com grade que vira coluna única. Contraste conferido nos pares principais: tinta sobre papel, branco sobre roxo, branco sobre magenta da dobra.
