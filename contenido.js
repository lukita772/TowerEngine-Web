// Todo lo que cambia de una versión a otra está en este archivo.
// Para publicar una versión nueva alcanza con editarlo y volver a subir la carpeta.

// La más nueva va primero. "fecha" es texto libre.
const VERSIONES = [
  {
    nombre: "Versión 0.3",
    fecha: "28 de diciembre de 2026",
    grupos: [
      ["Base de datos", [
        "Razas y rangos de monstruos editables, con nivel a elección al ubicarlos.",
        "Tiers y tipos de arma, escudo y vestimenta, cada uno con su ficha.",
        "Solapa de NPC: movimiento, precios y defensa de un puesto.",
        "Tinte de color para cada tipo de monstruo o NPC.",
      ]],
      ["Combate", [
        "Ataque a distancia, con proyectiles que viajan y chocan.",
        "Bloqueo con escudo, para el héroe y los monstruos.",
        "Un sonido de impacto para cada tipo de daño.",
      ]],
      ["Héroe", [
        "Sigue al mouse con el clic apretado y frena suave.",
        "Animación de caminar con el doble de dibujos.",
        "Aviso y efecto de luz al subir de nivel.",
      ]],
      ["Ambiente", [
        "Clima de nieve.",
        "Diálogos en globos sobre quien habla.",
        "El personaje bajo el mouse se ilumina.",
      ]],
      ["Rendimiento", [
        "Pantalla de carga, con lectura de varias imágenes a la vez.",
        "Solo se procesa la parte del mapa que está a la vista.",
      ]],
      ["A tener en cuenta", [
        "El héroe todavía no se guarda en el disco.",
        "Lo nuevo no se probó en una partida real entre dos computadoras.",
        "Los mapas anteriores abren en la 0.3, pero no al revés.",
      ]],
    ],
  },
  {
    nombre: "Versión 0.2",
    fecha: "27 de diciembre de 2026",
    grupos: [
      ["Multijugador", [
        "Partidas de hasta cuatro personas, por red local o internet.",
        "El mapa llega por la red: quien se une no necesita tenerlo.",
      ]],
      ["Base de datos", [
        "Fichas para editar cada tipo de monstruo sin programar.",
        "Ítems únicos propios, con quién los suelta y con qué probabilidad.",
      ]],
      ["Recursos propios", [
        "Paquetes con pisos, objetos, personajes, monstruos, ítems y sonidos.",
        "Avisos que explican cómo corregir un archivo.",
      ]],
      ["Mapas", [
        "Entradas a otros mapas, con cartel y destino a elección.",
        "Cofres con botín y alijo personal.",
        "Muros y cercos que se unen solos.",
      ]],
      ["Personajes", [
        "Lacayos que escoltan a su jefe.",
        "Mercadería de cada comerciante a elección.",
      ]],
    ],
  },
  {
    nombre: "Versión 0.1",
    fecha: "26 de diciembre de 2026. Primera versión.",
    grupos: [
      ["Editor", [
        "Pisos, objetos, piezas, NPC, enemigos, regiones y clima.",
        "Paleta con pestañas y buscador, y deshacer.",
        "Botón «Probar» para jugar el mapa sin salir del programa.",
      ]],
      ["Mapas", [
        "Generador por entorno: desierto, bosque, selva y calabozo.",
        "Mapas fijos y procedurales, unidos por regiones.",
        "Suelo continuo, sin cuadrícula a la vista.",
      ]],
      ["Juego", [
        "Daño físico y elemental, auras, jefes con lacayos y botín.",
        "Atributos, niveles, inventario y equipo que se ve puesto.",
        "Comercio, reparación y pociones.",
      ]],
      ["Ambiente", [
        "Sombras, antorchas, lluvia, niebla y sonido.",
      ]],
    ],
  },
];

// Cada imagen son dos archivos en img/: nombre.webp (1280 px de ancho o más) y nombre_mini.webp (640 x 360).
const GALERIA = [
  ["campamento", "Un campamento armado en el editor"],
  ["nieve", "El mismo motor con clima de nieve"],
  ["editor", "Un mapa a medio armar en el editor"],
  ["paleta", "La paleta, filtrada por el buscador"],
  ["razas", "Base de datos: una raza y cómo crece por nivel"],
  ["tiers", "Base de datos: un tier de armas"],
  ["items_unicos", "Base de datos: un ítem único y su descripción"],
  ["npcs", "Base de datos: el comportamiento de un NPC"],
  ["recursos", "Los recursos propios, con los errores explicados"],
  ["mapa_nuevo", "La ventana que genera un mapa nuevo"],
  ["region", "Una región que lleva a otro mapa"],
  ["multijugador", "Crear una partida o unirse"],
  ["caverna", "Una entrada a otro mapa, con su cartel"],
  ["portal", "Un portal, con color a elección"],
  ["arco", "Ataque a distancia"],
  ["rey_esqueleto", "Un jefe con sus lacayos"],
  ["cofre", "Un cofre recién abierto, con el botín en el piso"],
  ["fogatas", "Fuegos con luz propia"],
  ["globo", "Un diálogo en su globo"],
  ["brillo", "El efecto al subir de nivel"],
  ["prendas", "Prendas que se combinan sobre el héroe"],
  ["alijo", "El alijo y la mochila"],
  ["lluvia", "Lluvia"],
  ["niebla", "Niebla"],
];

// Personajes de muestra. ancho y alto: un cuadro de la hoja img/e_<id>.webp, que tiene 8 cuadros por 8 direcciones.
// "mira" es la dirección en la que empieza (0 = de frente).
const PERSONAJES = [
  { id: "heroe", nombre: "Héroe", ancho: 40, alto: 81 },
  { id: "bruja", nombre: "Bruja", ancho: 70, alto: 77 },
  { id: "herrero", nombre: "Herrero", ancho: 46, alto: 77 },
  { id: "mercenario", nombre: "Mercenario", ancho: 42, alto: 102 },
  { id: "vaca", nombre: "Vaca", mira: 1, ancho: 100, alto: 89 },
  { id: "esqueleto", nombre: "Esqueleto", ancho: 82, alto: 85 },
  { id: "arquero", nombre: "Arquero", ancho: 65, alto: 83 },
  { id: "bandido", nombre: "Bandido", ancho: 70, alto: 77 },
  { id: "demonio", nombre: "Demonio", ancho: 43, alto: 69 },
  { id: "lobo", nombre: "Lobo", mira: 1, ancho: 76, alto: 65 },
  { id: "arana", nombre: "Araña", ancho: 66, alto: 48 },
  { id: "gusano", nombre: "Gusano", mira: 1, ancho: 88, alto: 61 },
  { id: "jefe", nombre: "Jefe", ancho: 92, alto: 95 },
  { id: "capitan", nombre: "Capitán", ancho: 118, alto: 191 },
  { id: "rey", nombre: "Rey", ancho: 254, alto: 265 },
];
