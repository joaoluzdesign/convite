(function () {
  "use strict";
  var J = window.JORNADA;

  var ICONE = {
    pin: '<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.5s7-6.1 7-11.5a7 7 0 1 0-14 0c0 5.4 7 11.5 7 11.5Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    relogio: '<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    instagram: '<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01" stroke-width="2.4"/></svg>',
    metro: '<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="14" rx="4"/><path d="M5 10.5h14M8.5 14h.01M15.5 14h.01M8.5 17 6.5 21M15.5 17l2 4"/></svg>',
    seta: '<span class="bola"><svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8.5 7H17v8.5"/></svg></span>',
    r1: '<svg class="icone cheio" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 2.6 6.9L22 11.5l-7.4 2.6L12 21l-2.6-6.9L2 11.5l7.4-2.6Z"/></svg>',
    r2: '<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
    r3: '<svg class="icone cheio" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5S3 15 3 8.8a4.8 4.8 0 0 1 9-2.3 4.8 4.8 0 0 1 9 2.3c0 6.2-9 11.7-9 11.7Z"/></svg>',
    esquerda: '<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 6-6 6 6 6"/></svg>',
    direita: '<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 6 6 6-6 6"/></svg>'
  };

  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function maps(l) {
    var q = l.instagram ? l.nome + ", " + l.endereco : l.endereco;
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  }

  /* ---------- Ficha da party ---------- */
  document.getElementById("party-fichas").innerHTML = J.party.map(function (p) {
    return '<li class="ficha"><h3>' + esc(p.nome) + '</h3><p class="ficha-classe">' + esc(p.classe) + "</p><dl>" +
      p.atributos.map(function (a) {
        return "<div><dt>" + esc(a[0]) + '</dt><dd><span class="so-leitor">' + a[1] + ' de 100</span><span class="barra" aria-hidden="true"><i style="--v:' + a[1] + '%"></i><b></b></span></dd></div>';
      }).join("") + "</dl></li>";
  }).join("");

  /* ---------- Mapa ---------- */
  document.getElementById("mapa-lista").innerHTML = J.mapa.map(function (m) {
    var metro = m.tipo === "metro";
    var titulo = esc((m.fase ? m.fase + " · " : "") + m.titulo);
    return '<li class="' + (metro ? "trecho" : "parada") + '"><span class="marco" aria-hidden="true">' +
      (metro ? ICONE.metro : esc(m.fase.replace(/\D/g, ""))) + '</span><div><p class="mapa-hora">' + esc(m.hora) + "</p>" +
      (metro ? "<h3>" + titulo + "</h3>" : '<h3><a href="#fase-' + m.id + '">' + titulo + "</a></h3>") +
      "<p>" + esc(m.detalhe) + "</p></div></li>";
  }).join("");

  /* ---------- Cards de destino ---------- */
  document.getElementById("destinos").innerHTML = J.lugares.map(function (l) {
    var cta = l.instagram
      ? '<a class="botao" href="' + esc(l.instagram) + '" target="_blank" rel="noopener" aria-label="Ver perfil no Instagram: ' + esc(l.nome) + '">' + ICONE.instagram + "<span>Ver perfil no Instagram</span>" + ICONE.seta + "</a>"
      : '<a class="botao" href="' + maps(l) + '" target="_blank" rel="noopener" aria-label="Abrir no Google Maps: ' + esc(l.nome) + '">' + ICONE.pin + "<span>Abrir no Google Maps</span>" + ICONE.seta + "</a>";
    return '<section class="painel destino tema-' + l.id + '" id="fase-' + l.id + '" aria-labelledby="titulo-' + l.id + '">' +
      '<header class="destino-topo"><p class="etiqueta">' + esc(l.fase) + '</p><h2 class="titulo" id="titulo-' + l.id + '">' + esc(l.titulo) + "</h2></header>" +
      '<div class="suspenso cai"><div class="verso" aria-hidden="true"></div><article class="cartao">' +
      '<div class="carrossel"><ul class="trilho" tabindex="0" aria-label="Fotos: ' + esc(l.nome) + '">' +
      l.fotos.map(function (f) {
        return '<li><picture><source type="image/webp" srcset="' + f.src + '.webp"><img src="' + f.src + '.jpg" alt="' + esc(f.alt) +
          '" width="1080" height="1350" loading="lazy" decoding="async" data-lugar="' + esc(l.nome) + '"></picture></li>';
      }).join("") + "</ul>" +
      '<button class="volta seta-ant" type="button" aria-label="Foto anterior">' + ICONE.esquerda + "</button>" +
      '<button class="volta seta-prox" type="button" aria-label="Próxima foto">' + ICONE.direita + "</button>" +
      '<div class="rotulo"><div><h3>' + esc(l.nome) + "</h3><p>" + esc(l.horario) + '</p></div><div class="pontos" aria-hidden="true">' +
      l.fotos.map(function (_, i) { return "<i" + (i ? "" : ' class="ativo"') + "></i>"; }).join("") + "</div></div></div>" +
      '<div class="cartao-texto"><a class="endereco" href="' + maps(l) + '" target="_blank" rel="noopener">' + ICONE.pin + "<span>" + esc(l.endereco) + "</span></a>" +
      "<h4>Sobre o lugar</h4><p>" + esc(l.sobre) + "</p></div></article></div>" +
      '<aside class="bilhete cai"><h4>Por que aqui</h4><p>' + esc(l.porque) + "</p></aside>" + cta + "</section>";
  }).join("");

  /* ---------- Foto que falhou: tenta o JPG, depois vira bloco com nome ---------- */
  document.querySelectorAll(".trilho img").forEach(function (img) {
    img.addEventListener("error", function () {
      var source = img.parentNode.querySelector("source");
      if (source) { source.remove(); return; }
      var bloco = document.createElement("div");
      bloco.className = "sem-foto";
      bloco.textContent = img.dataset.lugar;
      img.parentNode.replaceWith(bloco);
    });
  });

  var menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Carrossel ---------- */
  document.querySelectorAll(".carrossel").forEach(function (c) {
    var trilho = c.querySelector(".trilho");
    var pontos = c.querySelectorAll(".pontos i");
    var ant = c.querySelector(".seta-ant");
    var prox = c.querySelector(".seta-prox");
    var atual = 0, pedido = 0;

    function marcar() {
      pedido = 0;
      atual = Math.max(0, Math.min(pontos.length - 1, Math.round(trilho.scrollLeft / trilho.clientWidth)));
      pontos.forEach(function (p, i) { p.classList.toggle("ativo", i === atual); });
      ant.disabled = atual === 0;
      prox.disabled = atual === pontos.length - 1;
    }
    function ir(passo) {
      trilho.scrollTo({ left: (atual + passo) * trilho.clientWidth, behavior: menosMovimento ? "auto" : "smooth" });
    }
    trilho.addEventListener("scroll", function () {
      if (!pedido) pedido = requestAnimationFrame(marcar);
    }, { passive: true });
    ant.addEventListener("click", function () { ir(-1); });
    prox.addEventListener("click", function () { ir(1); });
    ant.disabled = true;
  });

  /* ---------- Resposta ---------- */
  document.getElementById("respostas").innerHTML = Object.keys(J.respostas).map(function (k) {
    return '<a class="resposta" href="confirmado.html?r=' + k + '" data-r="' + k + '">' + (ICONE["r" + k] || "") + "<span>" + esc(J.respostas[k]) + "</span></a>";
  }).join("");
  document.getElementById("respostas").addEventListener("click", function (e) {
    var a = e.target.closest("[data-r]");
    if (!a) return;
    try { sessionStorage.setItem("resposta", a.dataset.r); } catch (_) { /* a URL já leva a resposta */ }
  });

  /* ---------- Entrada suave ao rolar ---------- */
  if (!menosMovimento && "IntersectionObserver" in window) {
    document.documentElement.classList.add("anima");
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    document.querySelectorAll(".cai").forEach(function (el) { obs.observe(el); });
  }
})();
