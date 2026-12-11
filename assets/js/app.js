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
    $("#nivel-detalhe").textContent = estado.xp + " de " + xpMaximo() + " XP · " + feitos + " de " + modulos.length + " módulos concluídos";
    $("#barra-xp").style.width = Math.min(100, Math.round(estado.xp / xpMaximo() * 100)) + "%";
    $("#badges").innerHTML = modulos.map(function (m) {
      var ganho = !!estado.concluidos[m.id];
      return '<span class="badge' + (ganho ? " ganho" : "") + '">' + m.badge.icone + " " + esc(m.badge.nome) + (ganho ? "" : " · bloqueado") + "</span>";
    }).join("");
    $("#btn-continuar").textContent = feitos === 0 ? "Começar a trilha →" : (todosConcluidos() ? "Ver meu certificado 🏆" : "Continuar de onde parei →");
    $("#certificado").hidden = !todosConcluidos();
  }

  function renderMapa() {
    $("#mapa").innerHTML = modulos.map(function (m, i) {
      var feito = !!estado.concluidos[m.id], aberto = desbloqueado(i);
      var estadoTxt = feito ? '<span class="estado ok">✓ Concluído · ' + m.badge.icone + " " + esc(m.badge.nome) + "</span>"
        : aberto ? '<span class="estado aberto">▶ Disponível agora</span>'
        : '<span class="estado travado">🔒 Conclua o módulo anterior</span>';
      var melhor = estado.melhores[m.id] != null ? " · melhor quiz: " + estado.melhores[m.id] + "/" + m.quiz.length : "";
      return '<button type="button" class="cartao" data-modulo="' + i + '" style="--cor:' + m.cor + '"' + (aberto ? "" : " disabled") + ">"
        + '<span class="num">Módulo ' + m.numero + " de " + modulos.length + melhor + "</span>"
        + '<span class="icone">' + m.icone + "</span><h3>" + esc(m.titulo) + "</h3><p>" + esc(m.promessa) + "</p>"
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
      return '<article class="licao"><h3>' + (j + 1) + ". " + esc(l.titulo) + "</h3>"
        + '<p class="analogia">' + esc(l.analogia) + "</p><p>" + esc(l.texto) + "</p>"
        + '<p class="exemplo">' + esc(l.exemplo) + "</p>"
        + '<div class="prompt"><code>“' + esc(l.prompt) + '”</code><button type="button" class="btn btn-secundario copiar" data-texto="' + esc(l.prompt) + '">Copiar prompt</button></div></article>';
    }).join("");
    var quiz = m.quiz.map(function (q, qi) {
      var ops = q.opcoes.map(function (op, oi) {
        return '<label class="opcao"><input type="radio" name="q' + qi + '" value="' + oi + '"><span>' + esc(op) + "</span></label>";
      }).join("");
      return '<fieldset class="pergunta" data-q="' + qi + '"><legend>' + (qi + 1) + ". " + esc(q.pergunta) + "</legend>" + ops
        + '<p class="explica" hidden></p></fieldset>';
    }).join("");
    caixa.innerHTML = '<p class="selo">Módulo ' + m.numero + " · " + m.icone + " " + esc(m.badge.nome) + "</p>"
      + "<h2>" + esc(m.titulo) + "</h2><p class=\"secao-sub\">" + esc(m.promessa) + "</p>"
      + licoes
      + '<form class="quiz" id="form-quiz"><h3>🎯 Quiz do módulo</h3><p class="secao-sub">Responda as ' + m.quiz.length + " perguntas. Você precisa de pelo menos 75% para concluir o módulo e desbloquear o próximo.</p>"
      + quiz + '<button class="btn btn-primario" type="submit">Corrigir quiz</button><p class="resultado" id="resultado" aria-live="polite"></p></form>';
    caixa.scrollIntoView({ behavior: "smooth", block: "start" });
    Array.prototype.forEach.call(caixa.querySelectorAll(".copiar"), function (b) {
      b.addEventListener("click", function () {
        var txt = b.getAttribute("data-texto");
        if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { toast("Prompt copiado. Cole no Muse e teste! ✦"); });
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
      toast(m.badge.icone + " Conquista desbloqueada: " + m.badge.nome + "!");
    }
    salvar(); renderProgresso(); renderMapa();
    $("#resultado").textContent = passou
      ? "🎉 " + acertos + " de " + m.quiz.length + " — módulo concluído! " + (i + 1 < modulos.length ? "O próximo já está desbloqueado no mapa." : "Você completou a trilha. Seu certificado está logo abaixo!")
      : "Você fez " + acertos + " de " + m.quiz.length + ". Precisa de " + necessario + " para concluir. Releia as explicações e tente de novo — errar aqui é grátis.";
    if (passou && todosConcluidos()) setTimeout(function () { $("#certificado").scrollIntoView({ behavior: "smooth" }); }, 900);
  }

  /* Confetes leves em canvas, sem biblioteca. */
  function confetes() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var c = $("#confetes"), ctx = c.getContext("2d");
    c.width = innerWidth; c.height = innerHeight;
    var cores = ["#7c5cff", "#ff5c8a", "#00c2a8", "#ffb020", "#ffffff"], pecas = [];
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
    var c = $("#cert-canvas"), x = c.getContext("2d"), W = c.width, H = c.height;
    var g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#140b26"); g.addColorStop(.55, "#24104d"); g.addColorStop(1, "#3a0f2e");
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = "rgba(255,255,255,.35)"; x.lineWidth = 3; x.strokeRect(46, 46, W - 92, H - 92);
    var faixa = x.createLinearGradient(0, 0, W, 0);
    faixa.addColorStop(0, "#00c2a8"); faixa.addColorStop(.5, "#7c5cff"); faixa.addColorStop(1, "#ff5c8a");
    x.fillStyle = faixa; x.fillRect(46, 46, W - 92, 14);
    x.textAlign = "center"; x.fillStyle = "#b9aede";
    x.font = "700 34px system-ui, sans-serif";
    x.fillText("✦  T R I L H A   A G Ê N T I C A  ✦", W / 2, 190);
    x.fillStyle = "#ffffff"; x.font = "800 92px system-ui, sans-serif";
    x.fillText("Certificado de Conclusão", W / 2, 310);
    x.fillStyle = "#b9aede"; x.font = "400 38px system-ui, sans-serif";
    x.fillText("Certificamos que", W / 2, 420);
    x.fillStyle = "#ffffff"; x.font = "800 84px system-ui, sans-serif";
    var tamanho = 84;
    while (x.measureText(nome).width > W - 260 && tamanho > 40) { tamanho -= 6; x.font = "800 " + tamanho + "px system-ui, sans-serif"; }
    x.fillText(nome, W / 2, 540);
    x.fillStyle = "#e7e1ff"; x.font = "400 37px system-ui, sans-serif";
    x.fillText("concluiu a trilha de agentes pessoais com Muse e os protocolos", W / 2, 640);
    x.fillText("MCP, Poppy, UCP, ACP, AP2 e A2A do comércio agêntico.", W / 2, 694);
    var data = new Date().toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
    x.fillStyle = "#ffb020"; x.font = "800 42px system-ui, sans-serif";
    x.fillText(nivelAtual().icone + " " + nivelAtual().nome + "  ·  " + estado.xp + " XP", W / 2, 810);
    x.fillStyle = "#b9aede"; x.font = "400 33px system-ui, sans-serif";
    x.fillText(data + "  ·  Código de verificação: " + codigoVerificacao(nome), W / 2, 900);
    x.font = "400 29px system-ui, sans-serif";
    x.fillText("jeanmeira.github.io/trilha-agentes-muse", W / 2, 985);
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
    toast("Certificado gerado. Parabéns, " + nome.split(" ")[0] + "! 🏆");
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
    toast("Progresso apagado. Nova jornada, novo XP. 🌱");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* PWA: instalação + service worker para funcionar offline. */
  var promptInstalar = null;
  window.addEventListener("beforeinstallprompt", function (ev) {
    ev.preventDefault(); promptInstalar = ev; $("#btn-instalar").hidden = false;
  });
  $("#btn-instalar").addEventListener("click", function () {
    if (!promptInstalar) return;
    promptInstalar.prompt();
    promptInstalar.userChoice.then(function () { promptInstalar = null; $("#btn-instalar").hidden = true; });
  });
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }

  renderProgresso();
  renderMapa();
})();
