document.addEventListener("DOMContentLoaded", function () {
  var main = document.querySelector("#content main") || document.querySelector("main");
  if (!main) return;

  var root = (typeof path_to_root !== "undefined") ? path_to_root : "";

  var footer = document.createElement("footer");
  footer.className = "autor-footer";
  footer.innerHTML =
    "<hr>" +
    "<p><strong>Diego Fernando Loaiza Buitrago</strong><br>" +
    '<a href="mailto:dfloaiza@gmail.com">dfloaiza@gmail.com</a> · ' +
    '<a href="https://github.com/dfloaizab">GitHub</a></p>' +
    "<p><small>© 2026 · Material de apoyo para estudiantes, hecho con amor en Santiago de Cali " +
    '<img class="bandera" src="' + root + 'imagenes/cali.jpg" alt="Bandera de Cali">.' +
    "</small></p>";
  main.appendChild(footer);
});
