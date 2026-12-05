(function () {
  "use strict";

  var SALDO_ACTUAL = 13500; // $3.500 disponibles + $10.000 pendientes por activar
  var MIN = 2000;
  var MAX = 200000;

  function cop(n) {
    return "$" + Number(n).toLocaleString("es-CO") + " COP";
  }

  /* Cerrar avisos */
  document.querySelectorAll("[data-close]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var el = document.getElementById(btn.dataset.close);
      if (el) el.hidden = true;
    });
  });

  /* Formulario de recarga (vista Pagos y Recargas y Main) */
  var form = document.getElementById("formRecarga");
  if (form) {
    var input = document.getElementById("montoCustom");
    var botones = form.querySelectorAll(".monto-btn");
    var subtotal = document.getElementById("subtotal");
    var total = document.getElementById("total");
    var msg = document.getElementById("errMonto");
    var msgOriginal = msg.textContent;

    function actualizar() {
      var valor = Number(input.value) || 0;
      subtotal.textContent = cop(valor);
      total.textContent = cop(valor);
      botones.forEach(function (b) {
        b.classList.toggle("is-selected", Number(b.dataset.monto) === valor);
      });
      msg.textContent = msgOriginal;
      msg.classList.remove("hint--error");
    }

    botones.forEach(function (b) {
      b.addEventListener("click", function () {
        input.value = b.dataset.monto;
        actualizar();
      });
    });
    input.addEventListener("input", actualizar);

    form.querySelectorAll(".metodo input").forEach(function (radio) {
      radio.addEventListener("change", function () {
        form.querySelectorAll(".metodo").forEach(function (m) {
          m.classList.toggle("is-selected", m.contains(radio) && radio.checked);
        });
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valor = Number(input.value);
      if (!valor || valor < MIN || valor > MAX) {
        msg.textContent = "Ingresa un valor entre $2.000 y $200.000 COP.";
        msg.classList.add("hint--error");
        input.focus();
        return;
      }
      var metodo = form.querySelector('input[name="metodo"]:checked').value;
      window.location.href =
        "recarga-exitosa.html?monto=" + valor + "&metodo=" + encodeURIComponent(metodo);
    });
  }

  /* Modal de recarga exitosa: toma los datos de la URL */
  var mMonto = document.getElementById("mMonto");
  if (mMonto) {
    var params = new URLSearchParams(window.location.search);
    var monto = Number(params.get("monto")) || 10000;
    var metodo = params.get("metodo") || "PSE / Nequi";
    mMonto.textContent = cop(monto);
    document.getElementById("mSaldo").textContent = cop(SALDO_ACTUAL + monto);
    document.getElementById("mMetodoTxt").textContent = metodo;
    document.getElementById("mMetodo").textContent = metodo.replace(" / ", " - ");

    var ahora = new Date();
    var h = ahora.getHours();
    var m = String(ahora.getMinutes()).padStart(2, "0");
    document.getElementById("mFecha").textContent =
      "Hoy, " + (h % 12 || 12) + ":" + m + (h >= 12 ? " PM" : " AM");

    document.getElementById("btnPdf").addEventListener("click", function () {
      window.print();
    });
  }
})();
