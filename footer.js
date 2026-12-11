document.addEventListener("DOMContentLoaded", function () {
  var main = document.querySelector("#content main") || document.querySelector("main");
  if (!main) return;

  var footer = document.createElement("footer");
  footer.className = "autor-footer";
  footer.innerHTML =
    "<hr>" +
    "<p><strong>Diego Fernando Loaiza Buitrago, 2007</strong><br>" +   
    '<a href="mailto:dfloaiza@gmail.com">tu-correo@ejemplo.com</a> · ' +
    '<a href="https://github.com/dfloaizab">GitHub</a></p>' +
    "<p><small>© 2026 · Material de apoyo para estudiantes</small></p>";
  main.appendChild(footer);
});
