{
  const $ = (id) => document.getElementById(id);
  const crear = (etiqueta, texto = "", clase = "") => {
    const e = document.createElement(etiqueta);
    if (texto) e.textContent = texto;
    if (clase) e.className = clase;
    return e;
  };

  // Idioma: cada uno tiene su dirección, la página principal en español y en/ en inglés, para que Google muestre las dos.
  // El español es el texto de la página. El inglés está al lado, en data-en y data-en-alt, y en contenido.js.
  const idioma = document.documentElement.lang === "en" ? "en" : "es";
  if (idioma === "es" && new URLSearchParams(location.search).get("lang") === "en") location.replace("en/" + location.hash);
  const t = (par) => (Array.isArray(par) ? par[idioma === "en" ? 1 : 0] || par[0] : par);
  const alCambiar = [];
  const traducir = (e, par, campo = "textContent") => { alCambiar.push(() => { e[campo] = t(par); }); return e; };
  for (const e of document.querySelectorAll("[data-en]")) traducir(e, [e.innerHTML, e.dataset.en], "innerHTML");
  for (const e of document.querySelectorAll("[data-en-alt]")) traducir(e, [e.alt, e.dataset.enAlt], "alt");

  // Personajes: cada hoja tiene una dirección por fila, y cada clic pasa a la siguiente.
  for (const p of PERSONAJES) {
    const boton = crear("button");
    boton.type = "button";
    traducir(boton, ["Girar", "Turn"], "title");
    const dibujo = crear("i");
    dibujo.style.cssText = `--w:${p.ancho}px;width:calc(var(--w)*var(--z));height:calc(${p.alto}px*var(--z));background-image:url(img/e_${p.id}.webp);background-size:800% 800%`;
    let fila = p.mira || 0;
    const girar = () => { dibujo.style.backgroundPositionY = `calc(${-fila * p.alto}px*var(--z))`; };
    girar();
    boton.onclick = () => { fila = (fila + 1) % 8; girar(); };
    boton.append(dibujo, traducir(crear("b"), p.nombre));
    $("fila").append(boton);
  }

  // Deja el elegido en el medio de su tira.
  const centrar = (tira, elegido) => { tira.scrollLeft = elegido.offsetLeft - (tira.clientWidth - elegido.offsetWidth) / 2; };

  // Galería: se ve una captura por vez. Al tocarla se amplía en el visor, que pasa las mismas capturas.
  const visor = $("visor");
  const grande = document.querySelector("#foto button");
  const miniaturas = [];
  let actual = 0;
  const poner = (foto, i) => {
    const [archivo, ...par] = GALERIA[i];
    foto.src = `img/${archivo}.webp`;
    foto.alt = t(par);
  };
  const mostrar = (i) => {
    actual = (i + GALERIA.length) % GALERIA.length;
    const texto = t(GALERIA[actual].slice(1));
    poner(grande.firstChild, actual);
    document.querySelector("#foto span").textContent = texto;
    document.querySelector("#foto b").textContent = `${actual + 1} / ${GALERIA.length}`;
    miniaturas.forEach((m, n) => m.setAttribute("aria-pressed", n === actual));
    centrar($("fotos"), miniaturas[actual]);
    if (visor.open) ampliar();
  };
  const ampliar = () => {
    poner(visor.querySelector("img"), actual);
    visor.querySelector("p").textContent = t(GALERIA[actual].slice(1));
    if (!visor.open) visor.showModal();
  };
  const pasar = (paso) => {
    mostrar(actual + paso);
    poner(new Image(), (actual + paso + GALERIA.length) % GALERIA.length); // la que sigue, para que no haya espera
  };
  GALERIA.forEach(([archivo, ...par], i) => {
    const boton = crear("button");
    boton.type = "button";
    const mini = crear("img");
    mini.loading = "lazy";
    traducir(mini, par, "alt");
    mini.src = `img/${archivo}_mini.webp`;
    boton.append(mini);
    boton.onclick = () => mostrar(i);
    miniaturas.push(boton);
    $("fotos").append(boton);
  });
  grande.onclick = ampliar;
  traducir(grande, ["Ampliar", "Enlarge"], "title");
  traducir($("fotoAnterior"), ["Imagen anterior", "Previous image"], "ariaLabel");
  traducir($("fotoPosterior"), ["Imagen siguiente", "Next image"], "ariaLabel");
  $("fotoAnterior").onclick = $("antes").onclick = () => pasar(-1);
  $("fotoPosterior").onclick = $("despues").onclick = () => pasar(1);
  // En el celular también se pasa deslizando el dedo.
  let toque = null;
  grande.addEventListener("touchstart", (e) => { toque = e.touches.length === 1 ? e.touches[0] : null; }, { passive: true });
  grande.addEventListener("touchend", (e) => {
    if (!toque) return;
    const x = e.changedTouches[0].clientX - toque.clientX;
    const y = e.changedTouches[0].clientY - toque.clientY;
    if (Math.abs(x) > 40 && Math.abs(x) > 2 * Math.abs(y)) pasar(x < 0 ? 1 : -1);
  });
  alCambiar.push(() => mostrar(actual));
  $("cerrar").onclick = () => visor.close();
  visor.onclick = (e) => { if (e.target === visor) visor.close(); };
  visor.onkeydown = (e) => {
    if (e.key === "ArrowLeft") pasar(-1);
    if (e.key === "ArrowRight") pasar(1);
  };

  // Versiones: se ve una por vez, y la tira va de la más vieja a la más nueva.
  const ventanas = [];
  for (const v of [...VERSIONES].reverse()) {
    const ventana = crear("article");
    const grupos = crear("div", "", "grupos");
    for (const [titulo, notas] of v.grupos) {
      const grupo = crear("section");
      const lista = crear("ul");
      lista.append(...notas.map((n) => traducir(crear("li"), n)));
      grupo.append(traducir(crear("h4"), titulo), lista);
      grupos.append(grupo);
    }
    ventana.append(traducir(crear("h3"), v.nombre), traducir(crear("p", "", "fecha"), v.fecha), grupos);
    $("notas").append(ventana);

    const numero = crear("button", [v.nombre].flat()[0].replace(/^\D+/, ""), "boton");
    numero.type = "button";
    traducir(numero, v.nombre, "title");
    const lugar = ventanas.push([ventana, numero]) - 1;
    numero.onclick = () => verVersion(lugar);
    $("tira").append(numero);
  }
  let version = ventanas.length - 1;
  const verVersion = (i) => {
    version = Math.max(0, Math.min(ventanas.length - 1, i));
    ventanas.forEach(([ventana, numero], n) => {
      ventana.hidden = n !== version;
      numero.setAttribute("aria-pressed", n === version);
    });
    $("anterior").disabled = version === 0;
    $("posterior").disabled = version === ventanas.length - 1;
    centrar($("tira"), ventanas[version][1]);
  };
  $("anterior").onclick = () => verVersion(version - 1);
  $("posterior").onclick = () => verVersion(version + 1);
  traducir($("anterior"), ["Versión anterior", "Previous version"], "ariaLabel");
  traducir($("posterior"), ["Versión siguiente", "Next version"], "ariaLabel");
  verVersion(version);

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

  // El enlace a la wiki aparece solo cuando sus páginas ya están publicadas.
  fetch("https://raw.githubusercontent.com/wiki/lukita772/TowerEngine-Web/Primer-mapa.md", { method: "HEAD" })
    .then((r) => { document.getElementById("wiki").hidden = !r.ok; }).catch(() => {});

  for (const cambio of alCambiar) cambio();

  // Al cambiar de idioma se sigue en la misma sección.
  for (const a of document.querySelectorAll("#idioma a")) {
    if (a.lang === idioma) a.setAttribute("aria-current", "page");
    a.addEventListener("click", () => {
      const seccion = document.querySelector("nav a.aqui");
      a.href = a.getAttribute("href").split("#")[0] + (seccion ? seccion.hash : "");
    });
  }

  // En en/ los enlaces a una sección no tienen que salir de la página.
  if (document.querySelector("base")) document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    if (location.hash === a.hash) document.querySelector(a.hash).scrollIntoView();
    else location.hash = a.hash;
  });
  if (location.hash && document.getElementById(location.hash.slice(1))) document.getElementById(location.hash.slice(1)).scrollIntoView({ behavior: "instant" });
  avanzar();
}
