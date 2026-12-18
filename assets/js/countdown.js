(function () {
  "use strict";
  var J = window.JORNADA, ev = J.evento;

  /* ---------- Resposta escolhida: URL primeiro, depois sessionStorage ---------- */
  var r = new URLSearchParams(location.search).get("r");
  if (!J.respostas[r]) {
    try { r = sessionStorage.getItem("resposta"); } catch (_) { r = null; }
  }
  if (J.respostas[r]) {
    document.getElementById("resposta").textContent = "“" + J.respostas[r] + "”";
    document.getElementById("resposta-bloco").hidden = false;
  }

  /* ---------- Google Agenda ---------- */
  var paradas = J.mapa.filter(function (m) { return m.tipo === "parada"; });
  var roteiro = paradas.map(function (m) { return m.hora + " " + m.titulo; }).join("\n");
  var detalhes = "Roteiro (horários previstos):\n" + roteiro;
  if (/^https?:$/.test(location.protocol)) {
    detalhes += "\n\nO convite: " + new URL("./", location.href).href;
  }
  document.getElementById("agenda").href =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=" + encodeURIComponent(ev.titulo) +
    "&dates=" + ev.inicioAgenda + "/" + ev.fimAgenda +
    "&ctz=" + ev.fuso +
    "&location=" + encodeURIComponent(ev.local) +
    "&details=" + encodeURIComponent(detalhes);

  /* ---------- Contagem regressiva ---------- */
  var alvo = new Date(ev.inicioISO).getTime();
  var el = {};
  ["dias", "horas", "minutos", "segundos"].forEach(function (id) { el[id] = document.getElementById(id); });
  var rotuloDias = document.getElementById("rotulo-dias");
  var relogio;

  function dois(n) { return (n < 10 ? "0" : "") + n; }
  function atualizar() {
    var s = Math.ceil((alvo - Date.now()) / 1000);
    if (s <= 0) {
      clearInterval(relogio);
      document.getElementById("contagem").hidden = true;
      document.getElementById("chegou").hidden = false;
      return;
    }
    var d = Math.floor(s / 86400);
    el.dias.textContent = dois(d);
    rotuloDias.textContent = d === 1 ? "dia" : "dias";
    el.horas.textContent = dois(Math.floor(s % 86400 / 3600));
    el.minutos.textContent = dois(Math.floor(s % 3600 / 60));
    el.segundos.textContent = dois(s % 60);
  }
  relogio = setInterval(atualizar, 1000);
  atualizar();
})();
