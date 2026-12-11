document.addEventListener("DOMContentLoaded", function () {
  var main = document.querySelector("#content main") || document.querySelector("main");
  if (!main) return;

  var footer = document.createElement("footer");
  footer.className = "autor-footer";
  footer.innerHTML =
    "<hr>" +
    "<p><strong>Tu Nombre</strong><br>" +
    "Docente-investigador · Universidad Santiago de Cali<br>" +
    '<a href="mailto:tu-correo@ejemplo.com">tu-correo@ejemplo.com</a> · ' +
    '<a href="https://github.com/TU_USUARIO">GitHub</a></p>' +
    "<p><small>© 2026 · Material de apoyo para estudiantes</small></p>";
  main.appendChild(footer);
});
