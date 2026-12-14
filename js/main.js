// Formularul de programare: verifică câmpurile, apoi deschide WhatsApp cu mesajul gata scris.
(function () {
  var WA = "https://wa.me/40740459726?text=";

  document.querySelectorAll("form.booking").forEach(function (form) {
    var err = form.querySelector(".form-error");
    var ok = form.querySelector(".form-ok");
    var again = form.querySelector(".wa-again");
    var day = form.querySelector('input[type="date"]');

    if (day) {
      var t = new Date();
      day.min = t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var first = null;
      form.querySelectorAll("[required]").forEach(function (el) {
        var bad = !el.value.trim();
        if (el.type === "tel" && !bad) bad = el.value.replace(/\D/g, "").length < 9;
        el.setAttribute("aria-invalid", bad ? "true" : "false");
        if (bad && !first) first = el;
      });

      if (first) {
        err.textContent = "Completează numele, un telefon valid și ce s-a întâmplat.";
        err.hidden = false;
        ok.hidden = true;
        first.focus();
        return;
      }
      err.hidden = true;

      var v = function (n) { return (form.elements[n].value || "").trim(); };
      var lines = ["Bună ziua! Aș dori o programare.", "Nume: " + v("nume"), "Telefon: " + v("telefon")];
      if (v("masina")) lines.push("Mașina: " + v("masina"));
      lines.push("Ce s-a întâmplat: " + v("problema"));
      if (v("zi")) {
        var p = v("zi").split("-");
        lines.push("Ziua dorită: " + p[2] + "." + p[1] + "." + p[0]);
      }
      lines.push("", "Atașez o poză cu parbrizul.");

      var url = WA + encodeURIComponent(lines.join("\n"));
      again.href = url;
      ok.hidden = false;
      try { window.open(url, "_blank", "noopener"); } catch (x) {}
    });

    form.querySelectorAll("[required]").forEach(function (el) {
      el.addEventListener("input", function () { el.removeAttribute("aria-invalid"); });
    });
  });
})();
