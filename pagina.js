{
  const $ = (id) => document.getElementById(id);
  const crear = (etiqueta, texto = "", clase = "") => {
    const e = document.createElement(etiqueta);
    if (texto) e.textContent = texto;
    if (clase) e.className = clase;
    return e;
  };

  // Personajes: cada hoja tiene una dirección por fila, y cada clic pasa a la siguiente.
  for (const p of PERSONAJES) {
    const boton = crear("button");
    boton.type = "button";
    boton.title = "Girar";
    const dibujo = crear("i");
    dibujo.style.cssText = `--w:${p.ancho}px;width:calc(var(--w)*var(--z));height:calc(${p.alto}px*var(--z));background-image:url(img/e_${p.id}.webp);background-size:800% 800%`;
    let fila = p.mira || 0;
    const girar = () => { dibujo.style.backgroundPositionY = `calc(${-fila * p.alto}px*var(--z))`; };
    girar();
    boton.onclick = () => { fila = (fila + 1) % 8; girar(); };
    boton.append(dibujo, crear("b", p.nombre));
    $("fila").append(boton);
  }

  // Galería y visor
  const visor = $("visor");
  let actual = 0;
  const mostrar = (i) => {
    actual = (i + GALERIA.length) % GALERIA.length;
    const [archivo, texto] = GALERIA[actual];
    const foto = visor.querySelector("img");
    foto.src = `img/${archivo}.webp`;
    foto.alt = texto;
    visor.querySelector("p").textContent = texto;
    if (!visor.open) visor.showModal();
  };
  GALERIA.forEach(([archivo, texto], i) => {
    const boton = crear("button");
    boton.type = "button";
    const foto = crear("img");
    foto.loading = "lazy";
    foto.alt = texto;
    foto.src = `img/${archivo}${i < 2 ? "" : "_mini"}.webp`;
    boton.append(foto);
    boton.onclick = () => mostrar(i);
    $("fotos").append(boton);
  });
  $("antes").onclick = () => mostrar(actual - 1);
  $("despues").onclick = () => mostrar(actual + 1);
  $("cerrar").onclick = () => visor.close();
  visor.onclick = (e) => { if (e.target === visor) visor.close(); };
  visor.onkeydown = (e) => {
    if (e.key === "ArrowLeft") mostrar(actual - 1);
    if (e.key === "ArrowRight") mostrar(actual + 1);
  };

  // Versiones
  for (const v of VERSIONES) {
    const ventana = crear("article");
    ventana.append(crear("h3", v.nombre), crear("p", v.fecha, "fecha"));
    for (const [titulo, notas] of v.grupos) {
      const lista = crear("ul");
      lista.append(...notas.map((n) => crear("li", n)));
      ventana.append(crear("h4", titulo), lista);
    }
    $("notas").append(ventana);
  }

  // La barra de experiencia se llena a medida que se baja por la página.
  const barra = document.querySelector("#experiencia i");
  const secciones = [...document.querySelectorAll("nav a")].map((a) => [a, document.querySelector(a.getAttribute("href"))]);
  const avanzar = () => {
    const total = document.documentElement.scrollHeight - innerHeight;
    barra.style.transform = `scaleX(${total > 0 ? Math.min(1, scrollY / total) : 0})`;
    const pasada = secciones.filter(([, s]) => s.getBoundingClientRect().top < innerHeight * 0.4).pop();
    for (const [a] of secciones) a.classList.toggle("aqui", !!pasada && a === pasada[0]);
  };
  addEventListener("scroll", avanzar, { passive: true });
  addEventListener("resize", avanzar);
  avanzar();
}
