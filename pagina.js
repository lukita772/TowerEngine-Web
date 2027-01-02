{
  const $ = (id) => document.getElementById(id);
  const crear = (etiqueta, texto = "", clase = "") => {
    const e = document.createElement(etiqueta);
    if (texto) e.textContent = texto;
    if (clase) e.className = clase;
    return e;
  };

  // Idioma: manda el enlace (?lang=en), después lo último que eligió la persona y, si no, el idioma del navegador.
  // El español es el texto de la página. El inglés está al lado, en data-en y data-en-alt, y en contenido.js.
  const guardado = () => { try { return localStorage.getItem("idioma"); } catch { return null; } };
  const valido = (i) => (i === "es" || i === "en" ? i : null);
  let idioma = valido(new URLSearchParams(location.search).get("lang")) || valido(guardado()) || (/^es\b/i.test(navigator.language) ? "es" : "en");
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

  // Galería y visor
  const visor = $("visor");
  let actual = 0;
  const mostrar = (i) => {
    actual = (i + GALERIA.length) % GALERIA.length;
    const [archivo, ...par] = GALERIA[actual];
    const texto = t(par);
    const foto = visor.querySelector("img");
    foto.src = `img/${archivo}.webp`;
    foto.alt = texto;
    visor.querySelector("p").textContent = texto;
    if (!visor.open) visor.showModal();
  };
  GALERIA.forEach(([archivo, ...par], i) => {
    const boton = crear("button");
    boton.type = "button";
    const foto = crear("img");
    foto.loading = "lazy";
    traducir(foto, par, "alt");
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
    const elegido = ventanas[version][1];
    $("tira").scrollLeft = elegido.offsetLeft - ($("tira").clientWidth - elegido.offsetWidth) / 2;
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

  // Botones de idioma
  const botones = document.querySelectorAll("#idioma button");
  const aplicar = () => {
    document.documentElement.lang = idioma;
    for (const cambio of alCambiar) cambio();
    for (const b of botones) b.setAttribute("aria-pressed", b.lang === idioma);
    avanzar();
  };
  for (const b of botones) b.onclick = () => {
    idioma = b.lang;
    try { localStorage.setItem("idioma", idioma); } catch {}
    const enlace = new URL(location.href);
    enlace.searchParams.set("lang", idioma);
    try { history.replaceState(null, "", enlace); } catch {}
    aplicar();
  };
  aplicar();
}
