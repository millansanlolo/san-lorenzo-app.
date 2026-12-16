// Si se abre el archivo con doble clic (file://) el navegador bloquea
// los módulos de JavaScript por seguridad y la app se queda muda en
// "Cargando…" para siempre. Avisamos aquí en vez de dejarlo colgado.
if (location.protocol === 'file:') {
  document.getElementById('app').innerHTML = `
    <div class="titulo-pantalla">Esto no se abre con doble clic</div>
    <p class="estado-vacio" style="padding-top:0">
      Los navegadores bloquean esta app cuando se abre directamente desde
      un archivo. Súbela a
      <a href="https://app.netlify.com/drop" target="_blank" rel="noopener">netlify.com/drop</a>
      (arrastra la carpeta, sin cuenta) o sírvela en local con
      <code>python3 -m http.server</code> — más detalle en el README.
    </p>`;
}
