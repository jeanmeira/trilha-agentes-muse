/* Trilha Agêntica: app de uma tela por vez.
   Caminho de estações, lições em passos, quiz uma pergunta por tela.
   Sem servidor: estado em localStorage, cache via service worker. */
(function () {
  "use strict";
  var CHAVE = "trilha-agentica-v1";
  var XP_LICAO = 20, XP_ACERTO = 30, XP_MODULO = 50;
  var modulos = window.TRILHA.modulos;
  var estado = carregar();
  var telaAtual = "inicio";
  var sessao = null; /* { modulo, passo, respostas:[], conferida:bool } */

  function padrao() { return { xp: 0, concluidos: {}, melhores: {}, nome: "" }; }
  function carregar() {
    try { return Object.assign(padrao(), JSON.parse(localStorage.getItem(CHAVE) || "{}")); }
    catch (e) { return padrao(); }
  }
  function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch (e) {} }
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  function nivelAtual() {
    var n = window.TRILHA.niveis[0];
    window.TRILHA.niveis.forEach(function (x) { if (estado.xp >= x.xp) n = x; });
    return n;
  }
  function xpMaximo() {
    return modulos.reduce(function (t, m) { return t + m.licoes.length * XP_LICAO + m.quiz.length * XP_ACERTO + XP_MODULO; }, 0);
  }
  function desbloqueado(i) { return i === 0 || !!estado.concluidos[modulos[i - 1].id]; }
  function todosConcluidos() { return modulos.every(function (m) { return estado.concluidos[m.id]; }); }
  function proximaEstacao() {
    var i = modulos.findIndex(function (m, j) { return desbloqueado(j) && !estado.concluidos[m.id]; });
    return i;
  }

  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.classList.add("mostra");
    setTimeout(function () { t.classList.remove("mostra"); }, 3400);
  }
  function xpFlutua(texto) {
    var el = document.createElement("span");
    el.className = "xp-flutua"; el.textContent = texto;
    el.style.left = (innerWidth / 2 - 30) + "px";
    el.style.top = (innerHeight * 0.62) + "px";
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 1250);
  }

  /* ---------- navegação entre telas ---------- */
  function irPara(tela, voltando) {
    ["inicio", "estacao", "cert", "guia"].forEach(function (t) {
      var el = $("#tela-" + t);
      el.hidden = t !== tela;
      el.classList.remove("entrando", "voltando");
    });
    var alvo = $("#tela-" + tela);
    void alvo.offsetWidth;
    alvo.classList.add(voltando ? "voltando" : "entrando");
    telaAtual = tela;
    Array.prototype.forEach.call(document.querySelectorAll(".nav-inferior button"), function (b) {
      b.classList.toggle("ativo", b.getAttribute("data-ir") === tela || (tela === "estacao" && b.getAttribute("data-ir") === "inicio"));
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-ir]"), function (b) {
    b.addEventListener("click", function (ev) {
      ev.preventDefault();
      irPara(b.getAttribute("data-ir"), b.getAttribute("data-ir") === "inicio");
    });
  });

  /* ---------- início: progresso + caminho ---------- */
  function renderProgresso() {
    var n = nivelAtual(), feitos = modulos.filter(function (m) { return estado.concluidos[m.id]; }).length;
    $("#xp-pill").textContent = estado.xp + " XP";
    $("#nivel-icone").textContent = n.icone;
    $("#nivel-nome").textContent = n.nome;
    $("#nivel-detalhe").textContent = estado.xp + " de " + xpMaximo() + " XP · " + feitos + " de " + modulos.length + " estações";
    $("#barra-xp").style.width = Math.min(100, Math.round(estado.xp / xpMaximo() * 100)) + "%";
    $("#badges").innerHTML = modulos.map(function (m) {
      var ganho = !!estado.concluidos[m.id];
      return '<span class="badge' + (ganho ? " ganho" : "") + '">' + esc(m.badge.nome) + "</span>";
    }).join("");
    var prox = proximaEstacao();
    $("#btn-continuar").textContent = todosConcluidos() ? "Ver meu certificado"
      : feitos === 0 ? "Começar a trilha"
      : "Continuar: estação " + (prox + 1) + " · " + modulos[prox].icone;
    $("#nav-cert").disabled = !todosConcluidos();
  }

  function renderMapa() {
    var prox = proximaEstacao();
    $("#mapa").innerHTML = modulos.map(function (m, i) {
      var feito = !!estado.concluidos[m.id], aberto = desbloqueado(i);
      var sub = feito ? "Concluída · " + esc(m.badge.nome)
        : i === prox ? "Você está aqui"
        : aberto ? "Liberada" : "Bloqueada";
      return '<button type="button" class="no' + (feito ? " feita" : "") + (i === prox ? " atual" : "")
        + '" data-modulo="' + i + '" style="--cor:' + m.cor + '"' + (aberto ? "" : " disabled") + ">"
        + '<span class="circulo">' + (feito ? "✓" : m.icone) + "</span>"
        + '<span class="rotulo"><strong>' + esc(m.titulo) + "</strong><small>Estação " + m.numero + " · " + sub + "</small></span>"
        + "</button>";
    }).join("");
    Array.prototype.forEach.call(document.querySelectorAll("[data-modulo]"), function (b) {
      b.addEventListener("click", function () { abrirEstacao(Number(b.getAttribute("data-modulo"))); });
    });
  }

  $("#btn-continuar").addEventListener("click", function () {
    if (todosConcluidos()) { irPara("cert"); return; }
    var i = proximaEstacao();
    if (i >= 0) abrirEstacao(i);
  });

  /* ---------- estação em passos ----------
     Capa, cada lição em 2 passos curtos, quiz 1 pergunta por tela, resultado. */
  function montarPassos(m) {
    var passos = [{ tipo: "capa" }];
    m.licoes.forEach(function (l, j) {
      passos.push({ tipo: "licao", licao: j, parte: 1 });
      passos.push({ tipo: "licao", licao: j, parte: 2 });
    });
    m.quiz.forEach(function (q, qi) { passos.push({ tipo: "quiz", pergunta: qi }); });
    passos.push({ tipo: "resultado" });
    return passos;
  }

  function abrirEstacao(i) {
    sessao = { modulo: i, passo: 0, respostas: [], conferida: false, xpGanho: 0, registrado: false, passos: montarPassos(modulos[i]) };
    irPara("estacao");
    renderPasso();
  }

  function diagrama(v) {
    if (!v) return "";
    var corpo = "";
    if (v.tipo === "fluxo") {
      corpo = '<div class="d-fluxo">' + v.itens.map(function (item, i) {
        return '<span class="d-unidade">' + (i ? '<span class="d-seta" aria-hidden="true">→</span>' : "") + '<span class="d-no">' + esc(item) + "</span></span>";
      }).join("") + "</div>";
    } else if (v.tipo === "camadas") {
      corpo = '<div class="d-camadas">' + v.itens.map(function (item) {
        return '<div class="d-camada">' + esc(item) + "</div>";
      }).join("") + "</div>";
    } else if (v.tipo === "tabela") {
      corpo = '<div class="d-tabela">' + v.itens.map(function (item) {
        var partes = item.split("|");
        return '<div class="d-linha"><strong>' + esc(partes[0]) + "</strong><span>" + esc(partes[1] || "") + "</span><span>" + esc(partes[2] || "") + "</span></div>";
      }).join("") + "</div>";
    } else if (v.tipo === "comparativo") {
      corpo = '<div class="d-comparativo">' + v.itens.map(function (item) {
        var partes = item.split("|");
        return '<div class="d-coluna"><strong>' + esc(partes[0]) + "</strong>"
          + partes.slice(1).map(function (p) { return "<span>" + esc(p) + "</span>"; }).join("") + "</div>";
      }).join("") + "</div>";
    } else if (v.tipo === "checklist") {
      corpo = '<div class="d-checklist">' + v.itens.map(function (item) {
        return '<div class="d-item"><span>' + esc(item) + "</span></div>";
      }).join("") + "</div>";
    }
    return '<figure class="diagrama"><figcaption class="diagrama-titulo">' + esc(v.titulo) + "</figcaption>" + corpo + "</figure>";
  }

  function termosHtml(licao) {
    if (!licao.termos || !licao.termos.length) return "";
    return '<div class="termos"><span class="termos-rotulo">Termos</span>' + licao.termos.map(function (t) {
      return '<button type="button" class="termo" data-termo="' + esc(t) + '">' + esc(t) + "</button>";
    }).join("") + "</div>";
  }
  function ligarTermos(raiz) {
    Array.prototype.forEach.call(raiz.querySelectorAll("[data-termo]"), function (b) {
      b.addEventListener("click", function () {
        var termo = b.getAttribute("data-termo");
        abrirFolha("<h3 id=\"folha-titulo\">" + esc(termo) + "</h3><p>" + esc(window.TRILHA.glossario[termo] || "") + "</p>");
      });
    });
  }
  function abrirFolha(html) {
    $("#folha-conteudo").innerHTML = html;
    $("#veu").hidden = false;
  }
  function fecharFolha() { $("#veu").hidden = true; }
  $("#folha-fechar").addEventListener("click", fecharFolha);
  $("#veu").addEventListener("click", function (ev) { if (ev.target === this) fecharFolha(); });

  function renderPasso() {
    var m = modulos[sessao.modulo], passo = sessao.passos[sessao.passo];
    var palco = $("#palco"), fb = $("#feedback");
    fb.hidden = true; fb.className = "feedback";
    $("#passo-progresso").style.width = Math.round(sessao.passo / (sessao.passos.length - 1) * 100) + "%";
    $("#passo-contador").textContent = (sessao.passo + 1) + "/" + sessao.passos.length;
    $("#btn-voltar").style.visibility = sessao.passo === 0 ? "hidden" : "visible";
    $("#btn-voltar").textContent = "Voltar";
    var proximo = $("#btn-proximo");
    proximo.disabled = false;
    palco.style.setProperty("--cor", m.cor);

    if (passo.tipo === "capa") {
      palco.innerHTML = '<div class="passo"><p class="selo">Estação ' + m.numero + " de " + modulos.length + " · " + m.icone + "</p>"
        + "<h2>" + esc(m.titulo) + '</h2><p class="promessa">' + esc(m.promessa) + "</p>"
        + '<div class="cartao-texto"><p><strong>' + m.licoes.length + " lições curtas</strong> e <strong>" + m.quiz.length + " perguntas</strong>. Acerte pelo menos 75% do quiz para carimbar o passe com <strong>" + esc(m.badge.nome) + "</strong> e liberar a próxima estação.</p></div></div>";
      proximo.textContent = "Começar a lição 1";
    } else if (passo.tipo === "licao" && passo.parte === 1) {
      var l = m.licoes[passo.licao];
      palco.innerHTML = '<div class="passo"><p class="selo">Lição ' + (passo.licao + 1) + " de " + m.licoes.length + " · " + m.icone + "</p>"
        + "<h2>" + esc(l.titulo) + "</h2>"
        + '<div class="cartao-texto"><p class="analogia">' + esc(l.analogia) + "</p><p>" + esc(l.texto) + "</p></div>"
        + termosHtml(l) + "</div>";
      proximo.textContent = "Ver na prática";
    } else if (passo.tipo === "licao") {
      var l2 = m.licoes[passo.licao];
      palco.innerHTML = '<div class="passo passo-pratica"><p class="selo">Lição ' + (passo.licao + 1) + " de " + m.licoes.length + " · na prática</p>"
        + "<h2>" + esc(l2.titulo) + "</h2>"
        + diagrama(l2.visual)
        + '<div class="cartao-texto"><p class="exemplo">' + esc(l2.exemplo) + "</p></div>"
        + (l2.prompt ? '<div class="prompt"><code>“' + esc(l2.prompt) + '”</code><button type="button" class="btn copiar" data-texto="' + esc(l2.prompt) + '">Copiar prompt</button></div>' : "")
        + termosHtml(l2) + "</div>";
      proximo.textContent = passo.licao < m.licoes.length - 1 ? "Próxima lição" : "Ir para o quiz";
      var copiar = palco.querySelector(".copiar");
      if (copiar) copiar.addEventListener("click", function () {
        var txt = copiar.getAttribute("data-texto");
        if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { toast("Prompt copiado. É só colar no Muse."); });
        else toast(txt);
      });
    } else if (passo.tipo === "quiz") {
      var qi = passo.pergunta, q = m.quiz[qi];
      var escolhida = sessao.respostas[qi];
      palco.innerHTML = '<div class="passo"><p class="selo">Quiz · pergunta ' + (qi + 1) + " de " + m.quiz.length + "</p>"
        + '<p class="pergunta-txt">' + esc(q.pergunta) + '</p><div class="opcoes">'
        + q.opcoes.map(function (op, oi) {
            return '<button type="button" class="opcao' + (escolhida === oi ? " escolhida" : "") + '" data-opcao="' + oi + '">'
              + '<span class="letra">' + "ABCD"[oi] + "</span><span>" + esc(op) + "</span></button>";
          }).join("")
        + "</div></div>";
      proximo.textContent = sessao.conferida ? (qi < m.quiz.length - 1 ? "Próxima pergunta" : "Ver resultado") : "Conferir";
      proximo.disabled = escolhida == null && !sessao.conferida;
      Array.prototype.forEach.call(palco.querySelectorAll(".opcao"), function (b) {
        b.addEventListener("click", function () {
          if (sessao.conferida) return;
          sessao.respostas[qi] = Number(b.getAttribute("data-opcao"));
          renderPasso();
        });
      });
      if (sessao.conferida) mostrarFeedback(m, qi);
    } else {
      renderResultado(m);
    }
    ligarTermos(palco);
    palco.scrollTop = 0;
    requestAnimationFrame(atualizarPistaScroll);
  }

  function mostrarFeedback(m, qi) {
    var q = m.quiz[qi], valor = sessao.respostas[qi], fb = $("#feedback");
    Array.prototype.forEach.call(document.querySelectorAll(".opcao"), function (op, oi) {
      op.disabled = true;
      op.classList.toggle("certa", oi === q.correta);
      op.classList.toggle("errada", oi === valor && valor !== q.correta);
    });
    var certo = valor === q.correta;
    fb.hidden = false;
    fb.className = "feedback " + (certo ? "ok" : "erro");
    fb.innerHTML = "<strong>" + (certo ? "Isso aí." : "Não foi dessa vez.") + "</strong>" + esc(q.explica);
  }

  function renderResultado(m) {
    var acertos = m.quiz.reduce(function (t, q, qi) { return t + (sessao.respostas[qi] === q.correta ? 1 : 0); }, 0);
    var necessario = Math.ceil(m.quiz.length * 0.75);
    var passou = acertos >= necessario;
    var proximo = $("#btn-proximo");
    if (!sessao.registrado) {
      sessao.registrado = true;
      var antes = estado.melhores[m.id] || 0;
      if (acertos > antes) {
        var ganho = (acertos - antes) * XP_ACERTO;
        if (antes === 0) ganho += m.licoes.length * XP_LICAO;
        estado.xp += ganho; sessao.xpGanho += ganho;
        estado.melhores[m.id] = acertos;
      }
      if (passou && !estado.concluidos[m.id]) {
        estado.concluidos[m.id] = true;
        estado.xp += XP_MODULO; sessao.xpGanho += XP_MODULO;
        confetes();
      }
      salvar(); renderProgresso(); renderMapa();
      if (sessao.xpGanho > 0) xpFlutua("+" + sessao.xpGanho + " XP");
    }
    var ultima = sessao.modulo === modulos.length - 1;
    $("#palco").innerHTML = '<div class="passo resultado"><p class="selo">Estação ' + m.numero + " · " + m.icone + "</p>"
      + "<h2>" + (passou ? "Estação concluída." : "Faltou pouco.") + "</h2>"
      + '<p class="placar">' + acertos + "<small>/" + m.quiz.length + " no quiz</small></p>"
      + (passou
          ? '<span class="carimbo">' + esc(m.badge.nome) + "</span>"
            + "<p>" + (ultima ? "Você percorreu a linha inteira e o certificado está liberado."
                             : "Carimbo no passe e próxima estação liberada no caminho.")
            + (sessao.xpGanho ? " Você ganhou " + sessao.xpGanho + " XP nesta estação." : "") + "</p>"
          : "<p>Você precisa de " + necessario + " acertos para concluir. Volte às lições ou refaça o quiz. Errar aqui não custa nada.</p>")
      + "</div>";
    proximo.textContent = passou
      ? (ultima ? "Emitir certificado" : "Próxima estação")
      : "Refazer o quiz";
    $("#btn-voltar").style.visibility = "visible";
    $("#btn-voltar").textContent = "Voltar ao caminho";
  }

  $("#btn-proximo").addEventListener("click", function () {
    if (!sessao) return;
    var m = modulos[sessao.modulo], passo = sessao.passos[sessao.passo];
    if (passo.tipo === "quiz" && !sessao.conferida) {
      sessao.conferida = true;
      renderPasso();
      return;
    }
    if (passo.tipo === "resultado") {
      var acertos = m.quiz.reduce(function (t, q, qi) { return t + (sessao.respostas[qi] === q.correta ? 1 : 0); }, 0);
      var passou = acertos >= Math.ceil(m.quiz.length * 0.75);
      if (passou && sessao.modulo === modulos.length - 1) { irPara("cert"); return; }
      if (passou) { abrirEstacao(sessao.modulo + 1); return; }
      sessao.passo = sessao.passos.findIndex(function (p) { return p.tipo === "quiz"; });
      sessao.respostas = []; sessao.conferida = false; sessao.registrado = false; sessao.xpGanho = 0;
      renderPasso();
      return;
    }
    sessao.passo++; sessao.conferida = false;
    renderPasso();
  });

  $("#btn-voltar").addEventListener("click", function () {
    if (!sessao) return;
    if (sessao.passos[sessao.passo].tipo === "resultado") { irPara("inicio", true); return; }
    if (sessao.passo > 0) { sessao.passo--; sessao.conferida = false; renderPasso(); }
  });
  $("#btn-sair").addEventListener("click", function () { irPara("inicio", true); });
  $("#btn-indice").addEventListener("click", function () {
    var html = '<h3 id="folha-titulo">Índice da trilha</h3><p>Salte para qualquer lição das estações liberadas.</p>';
    html += modulos.map(function (m, i) {
      var aberto = desbloqueado(i);
      return '<div class="indice-estacao"><strong>Estação ' + m.numero + " · " + esc(m.titulo) + "</strong>"
        + '<div class="indice-licoes">' + m.licoes.map(function (l, j) {
            return '<button type="button" data-salto="' + i + ":" + j + '"' + (aberto ? "" : " disabled") + ">"
              + (j + 1) + ". " + esc(l.titulo) + "</button>";
          }).join("") + "</div></div>";
    }).join("");
    abrirFolha(html);
    Array.prototype.forEach.call(document.querySelectorAll("[data-salto]"), function (b) {
      b.addEventListener("click", function () {
        var partes = b.getAttribute("data-salto").split(":");
        var mi = Number(partes[0]), lj = Number(partes[1]);
        fecharFolha();
        if (!sessao || sessao.modulo !== mi) abrirEstacao(mi);
        sessao.passo = 1 + lj * 2;
        sessao.conferida = false;
        irPara("estacao");
        renderPasso();
      });
    });
  });

  /* deslizar para navegar entre passos */
  var toqueX = null;
  document.addEventListener("touchstart", function (ev) { toqueX = ev.touches[0].clientX; }, { passive: true });
  document.addEventListener("touchend", function (ev) {
    if (toqueX == null || telaAtual !== "estacao" || !$("#veu").hidden) return;
    var dx = ev.changedTouches[0].clientX - toqueX;
    toqueX = null;
    if (Math.abs(dx) < 70) return;
    if (dx < 0) $("#btn-proximo").click(); else $("#btn-voltar").click();
  }, { passive: true });

  /* código de convite */
  var btnCodigo = $("#btn-copiar-codigo");
  if (btnCodigo) btnCodigo.addEventListener("click", function () {
    var codigo = $("#codigo-convite").textContent.trim();
    if (navigator.clipboard) navigator.clipboard.writeText(codigo).then(function () { toast("Código " + codigo + " copiado."); });
    else toast(codigo);
  });
  document.addEventListener("keydown", function (ev) {
    if (telaAtual !== "estacao") return;
    if (ev.key === "Enter" || ev.key === "ArrowRight") { ev.preventDefault(); $("#btn-proximo").click(); }
    if (ev.key === "ArrowLeft") { ev.preventDefault(); $("#btn-voltar").click(); }
    if (ev.key === "Escape") irPara("inicio", true);
  });

  /* confetes leves em canvas, sem biblioteca */
  function confetes() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var c = $("#confetes"), ctx = c.getContext("2d");
    c.width = innerWidth; c.height = innerHeight;
    var cores = ["#e6007e", "#1e1e5a", "#0a9d58", "#f29900", "#ffffff"], pecas = [];
    for (var k = 0; k < 140; k++) pecas.push({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * .4, w: 6 + Math.random() * 7, h: 9 + Math.random() * 9, vy: 2.4 + Math.random() * 3.4, vx: -1.6 + Math.random() * 3.2, r: Math.random() * Math.PI, vr: -.12 + Math.random() * .24, cor: cores[k % cores.length] });
    var inicio = performance.now();
    (function quadro(agora) {
      ctx.clearRect(0, 0, c.width, c.height);
      pecas.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.cor; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      });
      if (agora - inicio < 2600) requestAnimationFrame(quadro); else ctx.clearRect(0, 0, c.width, c.height);
    })(inicio);
  }

  /* certificado em canvas: bilhete rosa/marinho com canhoto e carimbo */
  function codigoVerificacao(nome) {
    var s = nome + "|" + estado.xp + "|" + new Date().toISOString().slice(0, 10), h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return "TA-" + h.toString(36).toUpperCase().padStart(7, "0");
  }
  function gerarCertificado(nome) {
    var c = $("#cert-canvas"), x = c.getContext("2d"), W = c.width, H = c.height;
    var FONTE = '"Nunito","Segoe UI",system-ui,sans-serif';
    var MONO = '"IBM Plex Mono",ui-monospace,Menlo,monospace';
    function retanguloArredondado(px, py, pw, ph, r) {
      x.beginPath();
      x.moveTo(px + r, py);
      x.arcTo(px + pw, py, px + pw, py + ph, r);
      x.arcTo(px + pw, py + ph, px, py + ph, r);
      x.arcTo(px, py + ph, px, py, r);
      x.arcTo(px, py, px + pw, py, r);
      x.closePath();
    }
    x.fillStyle = "#fff7fb"; x.fillRect(0, 0, W, H);
    x.fillStyle = "#e6007e"; retanguloArredondado(48, 48, W - 96, 120, 36); x.fill();
    x.fillStyle = "#ffffff"; x.textAlign = "left";
    x.font = "900 52px " + FONTE;
    x.fillText("Trilha Agêntica", 96, 128);
    x.textAlign = "right"; x.font = "600 30px " + MONO;
    x.fillText("PASSE COMPLETO", W - 96, 126);
    var canhotoX = W - 360;
    x.strokeStyle = "#e3b8d2"; x.lineWidth = 4;
    x.setLineDash([4, 18]); x.lineCap = "round";
    x.beginPath(); x.moveTo(canhotoX, 220); x.lineTo(canhotoX, H - 90); x.stroke();
    x.setLineDash([]);
    x.fillStyle = "#1e1e5a"; x.textAlign = "left";
    x.font = "600 26px " + MONO;
    x.fillText("CANHOTO", canhotoX + 52, 300);
    x.font = "900 58px " + FONTE;
    x.fillText(estado.xp + " XP", canhotoX + 52, 396);
    x.font = "600 27px " + MONO; x.fillStyle = "#5a5a78";
    x.fillText("NÍVEL " + nivelAtual().icone, canhotoX + 52, 480);
    x.fillStyle = "#1e1e5a";
    var tamNivel = 42;
    x.font = "900 " + tamNivel + "px " + FONTE;
    while (x.measureText(nivelAtual().nome).width > W - canhotoX - 110 && tamNivel > 24) {
      tamNivel -= 3; x.font = "900 " + tamNivel + "px " + FONTE;
    }
    x.fillText(nivelAtual().nome, canhotoX + 52, 536);
    x.font = "600 26px " + MONO; x.fillStyle = "#5a5a78";
    x.fillText("6 / 6 ESTAÇÕES", canhotoX + 52, 640);
    x.fillText("24 PERGUNTAS", canhotoX + 52, 692);
    x.fillText(codigoVerificacao(nome), canhotoX + 52, 800);
    x.save();
    x.translate(canhotoX + 155, 950); x.rotate(-0.12);
    x.strokeStyle = "#0a9d58"; x.lineWidth = 6;
    retanguloArredondado(-140, -56, 280, 112, 20); x.stroke();
    x.fillStyle = "#0a9d58"; x.textAlign = "center";
    x.font = "600 32px " + MONO; x.fillText("CONCLUÍDO", 0, -4);
    x.font = "600 25px " + MONO; x.fillText("FIM DA LINHA", 0, 36);
    x.restore();
    x.textAlign = "left"; x.fillStyle = "#e6007e";
    x.font = "600 29px " + MONO;
    x.fillText("CERTIFICADO DE CONCLUSÃO", 96, 320);
    x.font = "400 38px " + FONTE; x.fillStyle = "#5a5a78";
    x.fillText("Certificamos que", 96, 412);
    x.fillStyle = "#1e1e5a";
    var tamanho = 98;
    x.font = "900 " + tamanho + "px " + FONTE;
    while (x.measureText(nome).width > canhotoX - 190 && tamanho > 42) {
      tamanho -= 6; x.font = "900 " + tamanho + "px " + FONTE;
    }
    x.fillText(nome, 96, 530);
    x.fillStyle = "#e6007e"; retanguloArredondado(96, 566, 200, 14, 7); x.fill();
    x.fillStyle = "#5a5a78"; x.font = "400 38px " + FONTE;
    x.fillText("percorreu as seis estações da trilha de agentes", 96, 668);
    x.fillText("pessoais com Muse e os protocolos MCP, Poppy,", 96, 722);
    x.fillText("UCP, ACP, AP2 e A2A do comércio agêntico.", 96, 776);
    var cores = ["#e6007e", "#0a9d58", "#f29900", "#2d2d7a", "#7b2ff7", "#1e1e5a"];
    var codigos = ["Início", "MCP", "Poppy", "Compra", "Confiança", "Projeto"];
    x.strokeStyle = "#ffe3f1"; x.lineWidth = 16; x.lineCap = "round";
    x.beginPath(); x.moveTo(116, 900); x.lineTo(canhotoX - 130, 900); x.stroke();
    for (var i = 0; i < 6; i++) {
      var px = 116 + i * ((canhotoX - 246) / 5);
      x.beginPath(); x.arc(px, 900, 26, 0, Math.PI * 2);
      x.fillStyle = cores[i]; x.fill();
      x.lineWidth = 7; x.strokeStyle = "#ffffff"; x.stroke();
      x.fillStyle = "#1e1e5a"; x.textAlign = "center";
      x.font = "600 23px " + MONO;
      x.fillText(codigos[i], px, 972);
    }
    x.textAlign = "left"; x.fillStyle = "#5a5a78";
    x.font = "600 27px " + MONO;
    var data = new Date().toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
    x.fillText(data.toUpperCase() + "  ·  TRILHA AGÊNTICA", 96, 1052);
    return c.toDataURL("image/png");
  }

  $("#form-cert").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var nome = $("#cert-nome").value.trim();
    if (!nome) return;
    estado.nome = nome; salvar();
    var url = gerarCertificado(nome);
    $("#cert-img").src = url;
    $("#cert-download").href = url;
    $("#cert-acoes").hidden = false;
    confetes();
    toast("Certificado emitido. Parabéns, " + nome.split(" ")[0] + ".");
  });
  $("#cert-imprimir").addEventListener("click", function () { window.print(); });
  if (estado.nome) $("#cert-nome").value = estado.nome;

  $("#btn-reset").addEventListener("click", function () {
    if (!confirm("Apagar todo o progresso salvo neste navegador e recomeçar a trilha?")) return;
    estado = padrao(); salvar(); renderProgresso(); renderMapa();
    $("#cert-acoes").hidden = true;
    irPara("inicio", true);
    toast("Progresso apagado. Voltamos para a estação 1.");
  });

  /* PWA: botão discreto, some se já instalado */
  var promptInstalar = null;
  function jaInstalado() {
    return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }
  function esconderInstalar() { promptInstalar = null; $("#btn-instalar").hidden = true; }
  if (jaInstalado()) esconderInstalar();
  window.addEventListener("appinstalled", esconderInstalar);
  window.addEventListener("beforeinstallprompt", function (ev) {
    ev.preventDefault();
    if (jaInstalado()) return;
    promptInstalar = ev; $("#btn-instalar").hidden = false;
  });
  $("#btn-instalar").addEventListener("click", function () {
    if (!promptInstalar) return;
    promptInstalar.prompt();
    promptInstalar.userChoice.then(esconderInstalar);
  });
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }

  function atualizarPistaScroll() {
    [$("#palco"), $(".inicio-grade")].forEach(function (el) {
      if (!el) return;
      var temAbaixo = el.scrollHeight - el.scrollTop - el.clientHeight > 24;
      el.classList.toggle("tem-abaixo", temAbaixo);
    });
  }
  [$("#palco"), $(".inicio-grade")].forEach(function (el) {
    if (el) el.addEventListener("scroll", atualizarPistaScroll, { passive: true });
  });
  window.addEventListener("resize", atualizarPistaScroll);

  renderProgresso();
  renderMapa();
  requestAnimationFrame(atualizarPistaScroll);
})();
