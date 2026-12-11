/* Trilha Agêntica — motor de progressão, quizzes e certificado.
   Sem servidor: estado em localStorage, cache via service worker. */
(function () {
  "use strict";
  var CHAVE = "trilha-agentica-v1";
  var XP_LICAO = 20, XP_ACERTO = 30, XP_MODULO = 50;
  var modulos = window.TRILHA.modulos;
  var estado = carregar();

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

  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.classList.add("mostra");
    setTimeout(function () { t.classList.remove("mostra"); }, 3400);
  }

  function renderProgresso() {
    var n = nivelAtual(), feitos = modulos.filter(function (m) { return estado.concluidos[m.id]; }).length;
    $("#nivel-icone").textContent = n.icone;
    $("#nivel-nome").textContent = n.nome;
    $("#nivel-detalhe").textContent = estado.xp + " de " + xpMaximo() + " XP · " + feitos + " de " + modulos.length + " estações";
    $("#barra-xp").style.width = Math.min(100, Math.round(estado.xp / xpMaximo() * 100)) + "%";
    $("#badges").innerHTML = modulos.map(function (m) {
      var ganho = !!estado.concluidos[m.id];
      return '<span class="badge' + (ganho ? " ganho" : "") + '">' + esc(m.badge.nome) + (ganho ? "" : " · a carimbar") + "</span>";
    }).join("");
    $("#btn-continuar").textContent = feitos === 0 ? "Embarcar na estação 1" : (todosConcluidos() ? "Ver meu certificado" : "Continuar de onde parei");
    $("#certificado").hidden = !todosConcluidos();
  }

  function renderMapa() {
    $("#mapa").innerHTML = modulos.map(function (m, i) {
      var feito = !!estado.concluidos[m.id], aberto = desbloqueado(i);
      var estadoTxt = feito ? '<span class="estado ok">Concluída · ' + esc(m.badge.nome) + "</span>"
        : aberto ? '<span class="estado aberto">Embarque liberado</span>'
        : '<span class="estado travado">Aguardando estação anterior</span>';
      var melhor = estado.melhores[m.id] != null ? " · melhor quiz " + estado.melhores[m.id] + "/" + m.quiz.length : "";
      return '<button type="button" class="estacao-linha' + (feito ? " feita" : "") + '" data-modulo="' + i + '" style="--cor:' + m.cor + '"' + (aberto ? "" : " disabled") + ">"
        + '<span class="ponto" aria-hidden="true"></span>'
        + '<span><span class="cod">Estação ' + m.numero + " · " + m.icone + melhor + "</span>"
        + "<h3>" + esc(m.titulo) + "</h3><p>" + esc(m.promessa) + "</p></span>"
        + estadoTxt + "</button>";
    }).join("");
    Array.prototype.forEach.call(document.querySelectorAll("[data-modulo]"), function (b) {
      b.addEventListener("click", function () { abrirModulo(Number(b.getAttribute("data-modulo"))); });
    });
  }

  function abrirModulo(i) {
    var m = modulos[i], caixa = $("#modulo");
    caixa.hidden = false;
    caixa.style.setProperty("--cor", m.cor);
    var licoes = m.licoes.map(function (l, j) {
      return '<article class="licao"><p class="margem"><b>' + (j + 1) + "</b>Lição " + (j + 1) + " de " + m.licoes.length + '</p><div><h3>' + esc(l.titulo) + "</h3>"
        + '<p class="analogia">' + esc(l.analogia) + "</p><p>" + esc(l.texto) + "</p>"
        + '<p class="exemplo">' + esc(l.exemplo) + "</p>"
        + '<div class="prompt"><code>“' + esc(l.prompt) + '”</code><button type="button" class="btn copiar" data-texto="' + esc(l.prompt) + '">Copiar prompt</button></div></div></article>';
    }).join("");
    var quiz = m.quiz.map(function (q, qi) {
      var ops = q.opcoes.map(function (op, oi) {
        return '<label class="opcao"><input type="radio" name="q' + qi + '" value="' + oi + '"><span class="letra">' + "ABCD"[oi] + '</span><span>' + esc(op) + "</span></label>";
      }).join("");
      return '<fieldset class="pergunta" data-q="' + qi + '"><legend>' + (qi + 1) + ". " + esc(q.pergunta) + "</legend>" + ops
        + '<p class="explica" hidden></p></fieldset>';
    }).join("");
    caixa.innerHTML = '<p class="selo">Estação ' + m.numero + " · " + m.icone + " · carimbo: " + esc(m.badge.nome) + "</p>"
      + "<h2>" + esc(m.titulo) + "</h2><p class=\"secao-sub\">" + esc(m.promessa) + "</p>"
      + licoes
      + '<form class="quiz" id="form-quiz"><h3>Quiz da estação</h3><p class="secao-sub">Responda as ' + m.quiz.length + " perguntas. Você precisa de pelo menos 75% para concluir o módulo e desbloquear o próximo.</p>"
      + quiz + '<button class="btn btn-solido" type="submit">Corrigir quiz</button><p class="resultado" id="resultado" aria-live="polite"></p></form>';
    caixa.scrollIntoView({ behavior: "smooth", block: "start" });
    Array.prototype.forEach.call(caixa.querySelectorAll(".copiar"), function (b) {
      b.addEventListener("click", function () {
        var txt = b.getAttribute("data-texto");
        if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { toast("Prompt copiado. Cole no Muse e teste."); });
        else toast(txt);
      });
    });
    $("#form-quiz").addEventListener("submit", function (ev) {
      ev.preventDefault(); corrigir(m, i);
    });
  }

  function corrigir(m, i) {
    var acertos = 0;
    m.quiz.forEach(function (q, qi) {
      var fs = document.querySelector('[data-q="' + qi + '"]');
      var sel = fs.querySelector("input:checked");
      var valor = sel ? Number(sel.value) : -1;
      if (valor === q.correta) acertos++;
      Array.prototype.forEach.call(fs.querySelectorAll(".opcao"), function (op, oi) {
        op.classList.toggle("certa", oi === q.correta);
        op.classList.toggle("errada", oi === valor && valor !== q.correta);
      });
      var ex = fs.querySelector(".explica");
      ex.hidden = false;
      ex.textContent = (valor === q.correta ? "✓ " : "✗ ") + q.explica;
    });
    var necessario = Math.ceil(m.quiz.length * 0.75);
    var passou = acertos >= necessario;
    var antes = estado.melhores[m.id] || 0;
    if (acertos > antes) {
      /* XP incremental: só o que ainda não foi ganho neste módulo. */
      var ganho = (acertos - antes) * XP_ACERTO;
      if (antes === 0) ganho += m.licoes.length * XP_LICAO;
      estado.xp += ganho;
      estado.melhores[m.id] = acertos;
    }
    if (passou && !estado.concluidos[m.id]) {
      estado.concluidos[m.id] = true;
      estado.xp += XP_MODULO;
      confetes();
      toast("Carimbo no passe: " + m.badge.nome + ".");
    }
    salvar(); renderProgresso(); renderMapa();
    $("#resultado").textContent = passou
      ? acertos + " de " + m.quiz.length + " — estação concluída. " + (i + 1 < modulos.length ? "A próxima estação já está liberada no quadro." : "Você completou a trilha. Seu certificado está logo abaixo!")
      : "Você fez " + acertos + " de " + m.quiz.length + ". Precisa de " + necessario + " para concluir. Releia as explicações e tente de novo — errar aqui é grátis.";
    if (passou && todosConcluidos()) setTimeout(function () { $("#certificado").scrollIntoView({ behavior: "smooth" }); }, 900);
  }

  /* Confetes leves em canvas, sem biblioteca. */
  function confetes() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var c = $("#confetes"), ctx = c.getContext("2d");
    c.width = innerWidth; c.height = innerHeight;
    var cores = ["#e2001a", "#007a3d", "#e67e00", "#005ca9", "#141414"], pecas = [];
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

  /* Certificado em canvas: nome, XP, nível, data e código de verificação. */
  function codigoVerificacao(nome) {
    var s = nome + "|" + estado.xp + "|" + new Date().toISOString().slice(0, 10), h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return "TA-" + h.toString(36).toUpperCase().padStart(7, "0");
  }
  function gerarCertificado(nome) {
    /* Bilhete-certificado: papel, faixa vermelha, canhoto picotado, série em mono. */
    var c = $("#cert-canvas"), x = c.getContext("2d"), W = c.width, H = c.height;
    var FONTE = '"Libre Franklin","Helvetica Neue",Helvetica,Arial,sans-serif';
    var MONO = '"IBM Plex Mono",ui-monospace,Menlo,monospace';
    x.fillStyle = "#f4f4f1"; x.fillRect(0, 0, W, H);
    x.fillStyle = "#e2001a"; x.fillRect(0, 0, W, 92);
    x.fillStyle = "#ffffff"; x.textAlign = "left";
    x.font = "900 44px " + FONTE;
    x.fillText("TRILHA AGÊNTICA", 72, 62);
    x.textAlign = "right"; x.font = "600 30px " + MONO;
    x.fillText("LINHA CLAUDE · PASSE COMPLETO", W - 72, 60);
    /* canhoto */
    var canhotoX = W - 330;
    x.strokeStyle = "#141414"; x.lineWidth = 3;
    x.setLineDash([10, 12]);
    x.beginPath(); x.moveTo(canhotoX, 130); x.lineTo(canhotoX, H - 60); x.stroke();
    x.setLineDash([]);
    x.fillStyle = "#141414"; x.textAlign = "left";
    x.font = "600 26px " + MONO;
    x.fillText("CANHOTO", canhotoX + 44, 210);
    x.font = "900 64px " + FONTE;
    x.fillText(estado.xp + " XP", canhotoX + 44, 300);
    x.font = "600 27px " + MONO;
    x.fillText("NÍVEL " + nivelAtual().icone, canhotoX + 44, 380);
    x.font = "800 38px " + FONTE;
    x.fillText(nivelAtual().nome, canhotoX + 44, 432);
    x.font = "600 25px " + MONO;
    x.fillText("6 / 6 ESTAÇÕES", canhotoX + 44, 540);
    x.fillText("24 PERGUNTAS", canhotoX + 44, 592);
    x.fillText(codigoVerificacao(nome), canhotoX + 44, 700);
    /* carimbo */
    x.save();
    x.translate(canhotoX + 150, 880); x.rotate(-0.14);
    x.strokeStyle = "#007a3d"; x.lineWidth = 5; x.strokeRect(-128, -52, 256, 104);
    x.fillStyle = "#007a3d"; x.textAlign = "center";
    x.font = "600 30px " + MONO; x.fillText("CONCLUÍDO", 0, -6);
    x.font = "600 24px " + MONO; x.fillText("FIM DA LINHA", 0, 32);
    x.restore();
    /* corpo */
    x.textAlign = "left"; x.fillStyle = "#141414";
    x.font = "600 28px " + MONO;
    x.fillText("CERTIFICADO DE CONCLUSÃO", 72, 240);
    x.font = "400 36px " + FONTE; x.fillStyle = "#4a4a47";
    x.fillText("Certificamos que", 72, 330);
    x.fillStyle = "#141414";
    var tamanho = 96;
    x.font = "900 " + tamanho + "px " + FONTE;
    while (x.measureText(nome).width > canhotoX - 170 && tamanho > 42) {
      tamanho -= 6; x.font = "900 " + tamanho + "px " + FONTE;
    }
    x.fillText(nome, 72, 445);
    x.fillStyle = "#e2001a"; x.fillRect(72, 482, 190, 10);
    x.fillStyle = "#4a4a47"; x.font = "400 37px " + FONTE;
    x.fillText("percorreu as seis estações da trilha de agentes", 72, 580);
    x.fillText("pessoais com Muse e os protocolos MCP, Poppy,", 72, 634);
    x.fillText("UCP, ACP, AP2 e A2A do comércio agêntico.", 72, 688);
    /* mapa da linha em miniatura */
    var cores = ["#e2001a", "#007a3d", "#e67e00", "#005ca9", "#6c3483", "#141414"];
    var codigos = ["DES", "MCP", "POP", "COM", "CON", "MIS"];
    x.strokeStyle = "#141414"; x.lineWidth = 7;
    x.beginPath(); x.moveTo(92, 800); x.lineTo(canhotoX - 110, 800); x.stroke();
    for (var i = 0; i < 6; i++) {
      var px = 92 + i * ((canhotoX - 202) / 5);
      x.beginPath(); x.arc(px, 800, 19, 0, Math.PI * 2);
      x.fillStyle = cores[i]; x.fill();
      x.fillStyle = "#141414"; x.textAlign = "center";
      x.font = "600 25px " + MONO;
      x.fillText(codigos[i], px, 862);
    }
    x.textAlign = "left"; x.fillStyle = "#4a4a47";
    x.font = "600 27px " + MONO;
    var data = new Date().toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
    x.fillText(data.toUpperCase() + "  ·  JEANMEIRA.GITHUB.IO/TRILHA-AGENTES-MUSE", 72, 990);
    x.strokeStyle = "#141414"; x.lineWidth = 4; x.strokeRect(24, 24, W - 48, H - 48);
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

  $("#btn-continuar").addEventListener("click", function (ev) {
    if (todosConcluidos()) { ev.preventDefault(); $("#certificado").scrollIntoView({ behavior: "smooth" }); return; }
    var i = modulos.findIndex(function (m, j) { return desbloqueado(j) && !estado.concluidos[m.id]; });
    if (i >= 0) setTimeout(function () { abrirModulo(i); }, 60);
  });
  $("#btn-reset").addEventListener("click", function () {
    if (!confirm("Apagar todo o progresso salvo neste navegador e recomeçar a trilha?")) return;
    estado = padrao(); salvar(); renderProgresso(); renderMapa();
    $("#modulo").hidden = true; $("#cert-acoes").hidden = true;
    toast("Progresso apagado. De volta à estação 1.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* PWA: instalação + service worker para funcionar offline. */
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

  renderProgresso();
  renderMapa();
})();
