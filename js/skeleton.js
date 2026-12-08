// Esqueletos de carga — en vez de un simple "Cargando…" en texto, se
// muestra la forma de lo que va a aparecer (como hacen la mayoría de apps
// conocidas). Mejora percibida aunque la carga real sea casi instantánea.
export function skeletonFilas(n = 4) {
  return Array.from({ length: n })
    .map(
      () => `
      <div class="fila-acto skeleton">
        <div class="icono-cat skeleton-bloque" style="background:var(--piedra)"></div>
        <div class="cuerpo">
          <div class="skeleton-linea" style="width:34%"></div>
          <div class="skeleton-linea" style="width:72%;height:13px;margin:7px 0"></div>
          <div class="skeleton-linea" style="width:50%"></div>
        </div>
      </div>`
    )
    .join('');
}

export function skeletonTarjetas(n = 3) {
  return Array.from({ length: n })
    .map(
      () => `
      <div class="card skeleton">
        <div class="skeleton-linea" style="width:46%;height:15px;margin-bottom:9px"></div>
        <div class="skeleton-linea" style="width:92%"></div>
        <div class="skeleton-linea" style="width:68%;margin-top:5px"></div>
      </div>`
    )
    .join('');
}

export function skeletonEnlaces(n = 4) {
  return Array.from({ length: n })
    .map(
      () => `
      <div class="fila-enlace skeleton" style="cursor:default">
        <div class="icono-circulo skeleton-bloque" style="background:var(--piedra)"></div>
        <div class="texto">
          <div class="skeleton-linea" style="width:55%;height:13px"></div>
          <div class="skeleton-linea" style="width:80%;margin-top:6px"></div>
        </div>
      </div>`
    )
    .join('');
}
