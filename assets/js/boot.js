/* =============================================================
   ZOHATEC — assets/js/boot.js
   Marks <html> with .js as early as possible so scroll-reveal
   styles only apply when JavaScript is available (keeps content
   visible without JS / for crawlers).

   file:// fallback — a downloaded ZIP opened straight from disk
   cannot use root-relative URLs ("/", "/bn/"): this maps them to
   relative paths so the logo, language switcher and footer links
   behave exactly like on a hosted server.
   ============================================================= */
"use strict";

document.documentElement.classList.add("js");

if (location.protocol === "file:") {
  document.addEventListener("DOMContentLoaded", function () {
    var dir = location.pathname.replace(/[^/]*$/, ""); // directory of current page
    var onBn = dir.indexOf("/bn/") !== -1;
    var file = location.pathname.split("/").pop() || "index.html";
    var isHome = file === "" || file === "index.html";

    document.querySelectorAll('a[href="/"], a[href="/bn/"], a[href="./"], a[href="index.html"]').forEach(function (a) {
      var h = a.getAttribute("href");
      if (h === "/bn/") {
        a.setAttribute("href", onBn ? "index.html" : "bn/index.html");
      } else if (h === "/" || h === "./" || h === "index.html") {
        if (isHome) {
          a.setAttribute("href", "index.html");
        } else {
          a.setAttribute("href", onBn ? "../index.html" : "index.html");
        }
      }
    });

    /* Service page cross-links (e.g. /web-development.html <-> /bn/web-development.html) */
    if (!isHome) {
      document.querySelectorAll('a[data-bn-href], a[data-en-href]').forEach(function (a) {
        var bn = a.getAttribute("data-bn-href");
        var en = a.getAttribute("data-en-href");
        if (bn && onBn) a.setAttribute("href", "../" + bn.replace(/^\/bn\//, ""));
        if (en && !onBn) a.setAttribute("href", en);
      });
    }
  });
}
