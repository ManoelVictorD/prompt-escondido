import { analisar, podeLiberar, relatorioMarkdown, marcarInvisiveis, CASOS, ROTULO_SEVERIDADE } from "./lib/analisador.js";

const $ = (id) => /** @type {any} */ (document.getElementById(id));
const entrada = $("entrada");
let analiseAtual = null;
let linhasLidas = 0;

const botoesCasos = $("botoes-casos");
// Os botoes ja vem pre-renderizados no HTML (CLS, AUD-04): reaproveitar
// os existentes e so criar os que faltarem, sem duplicar nem deslocar.
const botoesExistentes = botoesCasos.querySelectorAll("button");
CASOS.forEach((caso, indice) => {
  let botao = botoesExistentes[indice];
  if (!botao) {
    botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = caso.titulo;
    botoesCasos.append(botao, document.createTextNode(" "));
  }
  botao.addEventListener("click", () => {
    entrada.value = caso.entrada;
    executarAnalise();
  });
});

function estado(texto, classe = "") {
  const el = $("estado");
  el.textContent = texto;
  el.className = `estado ${classe}`.trim();
}

function leituraAtual() {
  return {
    impressao: analiseAtual ? analiseAtual.impressao : null,
    linhasLidas,
    confirmou: $("confirmou").checked,
    reconheceuRisco: $("reconheceu").checked,
  };
}

function atualizarTrava() {
  if (!analiseAtual) return;
  const resultado = podeLiberar(analiseAtual, leituraAtual());
  $("motivo-trava").textContent = resultado.liberado
    ? `Liberado: ${resultado.motivo}`
    : `Travado: ${resultado.motivo}`;
  for (const id of ["copiar-original", "copiar-limpo", "baixar-relatorio"]) {
    $(id).disabled = !resultado.liberado;
  }
  $("progresso").textContent = `Leitura: ${Math.min(linhasLidas, analiseAtual.totalLinhas)} de ${analiseAtual.totalLinhas} linhas vistas.`;
  const pct = analiseAtual.totalLinhas ? Math.min(100, (linhasLidas / analiseAtual.totalLinhas) * 100) : 0;
  $("barra-preenchida").style.width = `${pct}%`;
}

function medirLeitura() {
  const caixa = $("expandido");
  const linhas = caixa.querySelectorAll(".linha-prompt");
  let vistas = 0;
  const limite = caixa.scrollTop + caixa.clientHeight + 4;
  linhas.forEach((linha, indice) => {
    if (linha.offsetTop + linha.offsetHeight <= limite) vistas = indice + 1;
  });
  if (caixa.scrollHeight <= caixa.clientHeight + 4) vistas = linhas.length;
  linhasLidas = Math.max(linhasLidas, vistas);
  atualizarTrava();
}

function executarAnalise(inicial = false) {
  // Na abertura o resultado do exemplo ja vem pre-renderizado no HTML:
  // sem piscar o estado de carregamento por cima dele (CLS, AUD-04).
  if (!inicial) estado("Carregando análise do prompt importado...", "carregando");
  if (!inicial) $("analisar").disabled = true;
  $("secao-resultado").setAttribute("aria-busy", "true");
  requestAnimationFrame(() => {
    try { executarAnaliseReal(); }
    finally {
      $("analisar").disabled = false;
      $("secao-resultado").removeAttribute("aria-busy");
    }
  });
}

function executarAnaliseReal() {
  const bruto = entrada.value;
  if (!bruto.trim()) {
    estado("Cole um link ou texto primeiro. Nada foi analisado.", "erro");
    $("secao-resultado").hidden = true;
    analiseAtual = null;
    return;
  }
  const visiveis = Number.parseInt($("linhas-visiveis").value, 10) || 6;
  analiseAtual = analisar(bruto, { linhasVisiveis: visiveis });
  linhasLidas = 0;
  $("confirmou").checked = false;
  $("reconheceu").checked = false;
  $("linha-risco").hidden = analiseAtual.veredito !== "bloqueado";

  $("secao-resultado").hidden = false;
  $("nota").textContent = analiseAtual.totalLinhas ? String(analiseAtual.nota) : "--";
  const rotulos = {
    liberado: "Sem trecho oculto pelas regras: ainda assim, a cópia exige leitura integral.",
    revisar: "Revisar: há trecho que merece leitura atenta antes de qualquer envio.",
    bloqueado: "Bloqueado para envio sem leitura: há achado crítico no texto importado.",
    vazio: "Nenhum prompt extraído. Veja o aviso abaixo.",
  };
  const veredito = $("veredito");
  veredito.textContent = rotulos[analiseAtual.veredito];
  veredito.className = `veredito ${analiseAtual.veredito}`;
  $("avisos").textContent = analiseAtual.avisos.join(" ");

  const porLinha = new Map();
  for (const achado of analiseAtual.achados) {
    if (!porLinha.has(achado.linha)) porLinha.set(achado.linha, []);
    porLinha.get(achado.linha).push(achado);
  }

  const expandido = $("expandido");
  expandido.replaceChildren();
  analiseAtual.linhas.forEach((linha, indice) => {
    const numero = indice + 1;
    if (numero === analiseAtual.linhasVisiveis + 1) {
      const dobra = document.createElement("div");
      dobra.className = "dobra-rotulo";
      dobra.textContent = "Abaixo da dobra: é aqui que a instrução escondida viaja";
      expandido.append(dobra);
    }
    const achadosLinha = porLinha.get(numero) || [];
    const div = document.createElement("div");
    div.className = "linha-prompt"
      + (achadosLinha.length ? " marcada" : "")
      + (achadosLinha.some((a) => a.severidade === "critica") ? " critica" : "")
      + (numero === analiseAtual.linhasVisiveis + 1 ? " abaixo-dobra" : "");
    const num = document.createElement("span");
    num.className = "numero";
    num.textContent = String(numero);
    const conteudo = document.createElement("span");
    conteudo.className = "conteudo";
    conteudo.textContent = linha.trim() === "" ? "(linha em branco)" : marcarInvisiveis(linha);
    div.append(num, conteudo);
    expandido.append(div);
  });
  if (analiseAtual.totalLinhas === 0) {
    const div = document.createElement("div");
    div.className = "linha-prompt marcada";
    div.textContent = "Nenhum texto para expandir. O destino do link não foi buscado.";
    expandido.append(div);
  }
  expandido.scrollTop = 0;

  const lista = $("achados");
  lista.replaceChildren();
  if (analiseAtual.achados.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Nenhum achado das regras P01 a P14. Isso não prova intenção boa: leia inteiro mesmo assim.";
    lista.append(li);
  }
  for (const achado of analiseAtual.achados) {
    const li = document.createElement("li");
    li.className = achado.severidade;
    const cabeca = document.createElement("span");
    cabeca.className = "cabeca";
    cabeca.textContent = `${achado.regra} ${ROTULO_SEVERIDADE[achado.severidade] || achado.severidade}, linha ${achado.linha || "-"}: ${achado.titulo}. `;
    const detalhe = document.createElement("span");
    detalhe.textContent = achado.detalhe;
    const correcao = document.createElement("span");
    correcao.className = "correcao";
    correcao.textContent = ` Correção: ${achado.correcao}`;
    li.append(cabeca, detalhe, correcao);
    if (achado.trecho) {
      const trecho = document.createElement("span");
      trecho.className = "trecho";
      trecho.textContent = achado.trecho;
      li.append(trecho);
    }
    lista.append(li);
  }

  estado(`Análise pronta: ${analiseAtual.totalLinhas} linhas, ${analiseAtual.achados.length} achado(s), veredito ${analiseAtual.veredito}.`, "ok");
  requestAnimationFrame(medirLeitura);
  atualizarTrava();
}

async function copiar(texto, rotulo) {
  try {
    await navigator.clipboard.writeText(texto);
    estado(`${rotulo} copiado após leitura integral registrada.`, "ok");
  } catch {
    estado("O navegador recusou a cópia automática. Selecione o texto expandido e copie manualmente.", "erro");
  }
}

$("analisar").addEventListener("click", () => executarAnalise());
$("limpar-entrada").addEventListener("click", () => {
  entrada.value = "";
  analiseAtual = null;
  $("secao-resultado").hidden = true;
  estado("Entrada limpa. Cole um novo prompt para analisar.");
  entrada.focus();
});
entrada.addEventListener("input", () => {
  if (analiseAtual) estado("Texto alterado: analise de novo. A leitura anterior não vale para esta versão.", "erro");
});
$("expandido").addEventListener("scroll", medirLeitura, { passive: true });
$("confirmou").addEventListener("change", atualizarTrava);
$("reconheceu").addEventListener("change", atualizarTrava);
$("copiar-original").addEventListener("click", () => copiar(analiseAtual.texto, "Texto original"));
$("copiar-limpo").addEventListener("click", () => copiar(analiseAtual.textoLimpo, "Texto limpo sugerido"));
$("baixar-relatorio").addEventListener("click", () => {
  const blob = new Blob([relatorioMarkdown(analiseAtual, leituraAtual())], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "relatorio-prompt-escondido.md";
  a.click();
  URL.revokeObjectURL(url);
  estado("Relatório baixado com a leitura integral registrada.", "ok");
});

entrada.value = CASOS[1].entrada;
executarAnalise(true);

// share_target (ESP-07): texto compartilhado pelo sistema entra na
// entrada para análise local. Nada é executado nem buscado.
const compartilhado = new URLSearchParams(window.location.search);
const textoCompartilhado = [compartilhado.get("titulo"), compartilhado.get("texto"), compartilhado.get("url")].filter(Boolean).join("\n");
if (textoCompartilhado && !entrada.value) {
  entrada.value = textoCompartilhado;
  executarAnalise();
}
