(function () {
  "use strict";
  var c = document.querySelector(".carrossel-dia");
  var trilho = c.querySelector(".trilho");
  var fotos = trilho.children;
  var pontos = c.querySelectorAll(".pontos i");
  var ant = c.querySelector(".seta-ant");
  var prox = c.querySelector(".seta-prox");
  var menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var atual = 0, pedido = 0;

  function passoPx() { return fotos[1].offsetLeft - fotos[0].offsetLeft; }
  function marcar() {
    pedido = 0;
    atual = Math.max(0, Math.min(fotos.length - 1, Math.round(trilho.scrollLeft / passoPx())));
    pontos.forEach(function (p, i) { p.classList.toggle("ativo", i === atual); });
    ant.disabled = atual === 0;
    prox.disabled = atual === fotos.length - 1;
  }
  function ir(passo) {
    trilho.scrollTo({ left: (atual + passo) * passoPx(), behavior: menosMovimento ? "auto" : "smooth" });
  }
  trilho.addEventListener("scroll", function () {
    if (!pedido) pedido = requestAnimationFrame(marcar);
  }, { passive: true });
  trilho.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    ir(e.key === "ArrowRight" ? 1 : -1);
  });
  ant.addEventListener("click", function () { ir(-1); });
  prox.addEventListener("click", function () { ir(1); });
  marcar();
})();
