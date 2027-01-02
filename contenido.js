// Todo lo que cambia de una versión a otra está en este archivo.
// Para publicar una versión nueva alcanza con editarlo y volver a subir la carpeta.

// Cada texto va dos veces: ["en español", "in English"]. Si solo hay uno, se usa en los dos idiomas.

// La más nueva va primero. "fecha" es texto libre.
const VERSIONES = [
  {
    nombre: ["Versión 0.4", "Version 0.4"],
    fecha: ["30 de diciembre de 2026. El programa pasa a llamarse Tower Arpg Engine.", "December 30, 2026. The program is now called Tower Arpg Engine."],
    grupos: [
      [["Mapas", "Maps"], [
        ["Clima con intensidad, brillo, respawn, música y tamaño propios de cada mapa.", "Each map has its own weather and intensity, brightness, respawn, music and size."],
        ["Entornos en penumbra, con luz alrededor de cada personaje.", "Dim environments, with light around each character."],
        ["Capilla abandonada, rejas góticas y agua animada que no se puede pisar.", "Abandoned chapel, gothic railings and animated water that can’t be walked on."],
        ["Fundido a negro, con el nombre del mapa, al pasar de uno a otro.", "Fade to black, with the map’s name, when moving from one to another."],
      ]],
      [["Ítems", "Items"], [
        ["Calidad: cada ítem cae en alguna parte del rango de su tipo.", "Quality: each item lands somewhere within its type’s range."],
        ["Requisitos de fuerza y destreza.", "Strength and dexterity requirements."],
        ["Hueso, un material nuevo con sus cinco prendas.", "Bone, a new material with its five pieces of clothing."],
        ["Se equipan con el clic derecho y se pueden tirar al suelo.", "They can be equipped with a right click and dropped on the ground."],
      ]],
      [["Combate", "Combat"], [
        ["Estados: congelado, electrificado y sangrado.", "Status effects: frozen, electrified and bleeding."],
        ["Un golpe fuerte puede paralizar, con su propia animación.", "A hard hit can stun, with its own animation."],
        ["Flechas de fuego, de hielo y de rayo.", "Fire, ice and lightning arrows."],
      ]],
      [["Héroe", "Hero"], [
        ["Camina en línea recta a cualquier ángulo.", "Walks in a straight line at any angle."],
        ["Gira en 16 direcciones, con todas sus prendas.", "Turns in 16 directions, with all clothing."],
      ]],
      [["Base de datos", "Database"], [
        ["Razas, rangos, tiers y materiales que se pueden agregar.", "You can add races, ranks, tiers and materials."],
        ["Los tiers que suelta un monstruo dependen de su nivel.", "The tiers a monster drops depend on its level."],
      ]],
      [["NPC", "NPCs"], [
        ["Cualquiera puede curar al héroe.", "Any of them can heal the hero."],
        ["Los comerciantes eligen qué tiers venden y cada cuánto renuevan.", "Merchants can be set to sell certain tiers and restock at set intervals."],
      ]],
      [["Rendimiento", "Performance"], [
        ["En modo ventana ya no se pierden cuadros.", "No more dropped frames in windowed mode."],
        ["La ropa, los íconos y la música se leen sin frenar el juego.", "Clothing, icons and music load without stalling the game."],
      ]],
      [["A tener en cuenta", "Good to know"], [
        ["El héroe todavía no se guarda en el disco.", "The hero isn’t saved to disk yet."],
        ["Lo nuevo no se probó en una partida real entre dos computadoras.", "The new features haven’t been tested in a real game between two computers."],
        ["Los mapas anteriores abren en la 0.4, pero no al revés.", "Older maps open in 0.4, but not the other way around."],
      ]],
    ],
  },
  {
    nombre: ["Versión 0.3", "Version 0.3"],
    fecha: ["28 de diciembre de 2026", "December 28, 2026"],
    grupos: [
      [["Base de datos", "Database"], [
        ["Razas y rangos de monstruos editables, con nivel a elección al ubicarlos.", "Editable monster races and ranks, with the level chosen when placing them."],
        ["Tiers y tipos de arma, escudo y vestimenta, cada uno con su ficha.", "Weapon, shield and clothing tiers and types, each with its own form."],
        ["Solapa de NPC: movimiento, precios y defensa de un puesto.", "NPC tab: movement, prices and guarding a post."],
        ["Tinte de color para cada tipo de monstruo o NPC.", "Color tint for each type of monster or NPC."],
      ]],
      [["Combate", "Combat"], [
        ["Ataque a distancia, con proyectiles que viajan y chocan.", "Ranged attacks, with projectiles that travel and collide."],
        ["Bloqueo con escudo, para el héroe y los monstruos.", "Shield blocking, for the hero and for monsters."],
        ["Un sonido de impacto para cada tipo de daño.", "An impact sound for each damage type."],
      ]],
      [["Héroe", "Hero"], [
        ["Sigue al mouse con el clic apretado y frena suave.", "Follows the mouse while the button is held, and stops smoothly."],
        ["Animación de caminar con el doble de dibujos.", "Walking animation with twice as many frames."],
        ["Aviso y efecto de luz al subir de nivel.", "Notice and light effect on leveling up."],
      ]],
      [["Ambiente", "Atmosphere"], [
        ["Clima de nieve.", "Snowy weather."],
        ["Diálogos en globos sobre quien habla.", "Dialogue in speech bubbles above the speaker."],
        ["El personaje bajo el mouse se ilumina.", "The character under the mouse lights up."],
      ]],
      [["Rendimiento", "Performance"], [
        ["Pantalla de carga, con lectura de varias imágenes a la vez.", "Loading screen, with several images read at once."],
        ["Solo se procesa la parte del mapa que está a la vista.", "Only the visible part of the map is processed."],
      ]],
      [["A tener en cuenta", "Good to know"], [
        ["El héroe todavía no se guarda en el disco.", "The hero isn’t saved to disk yet."],
        ["Lo nuevo no se probó en una partida real entre dos computadoras.", "The new features haven’t been tested in a real game between two computers."],
        ["Los mapas anteriores abren en la 0.3, pero no al revés.", "Older maps open in 0.3, but not the other way around."],
      ]],
    ],
  },
  {
    nombre: ["Versión 0.2", "Version 0.2"],
    fecha: ["27 de diciembre de 2026", "December 27, 2026"],
    grupos: [
      [["Multijugador", "Multiplayer"], [
        ["Partidas de hasta cuatro personas, por red local o internet.", "Games for up to four people, over a local network or the internet."],
        ["El mapa llega por la red: quien se une no necesita tenerlo.", "The map is sent over the network: players who join don’t need to have it."],
      ]],
      [["Base de datos", "Database"], [
        ["Fichas para editar cada tipo de monstruo sin programar.", "Forms to edit each monster type without coding."],
        ["Ítems únicos propios, con quién los suelta y con qué probabilidad.", "Your own unique items, with who drops them and how often."],
      ]],
      [["Recursos propios", "Your own assets"], [
        ["Paquetes con pisos, objetos, personajes, monstruos, ítems y sonidos.", "Packs with floors, objects, characters, monsters, items and sounds."],
        ["Avisos que explican cómo corregir un archivo.", "Messages that explain how to fix a file."],
      ]],
      [["Mapas", "Maps"], [
        ["Entradas a otros mapas, con cartel y destino a elección.", "Entrances to other maps, with a sign and destination of your choice."],
        ["Cofres con botín y alijo personal.", "Chests with loot, and a personal stash."],
        ["Muros y cercos que se unen solos.", "Walls and fences that connect on their own."],
      ]],
      [["Personajes", "Characters"], [
        ["Lacayos que escoltan a su jefe.", "Minions that escort their boss."],
        ["Mercadería de cada comerciante a elección.", "You choose what each merchant sells."],
      ]],
    ],
  },
  {
    nombre: ["Versión 0.1", "Version 0.1"],
    fecha: ["26 de diciembre de 2026. Primera versión.", "December 26, 2026. First version."],
    grupos: [
      [["Editor", "Editor"], [
        ["Pisos, objetos, piezas, NPC, enemigos, regiones y clima.", "Floors, objects, prefabs, NPCs, enemies, regions and weather."],
        ["Paleta con pestañas y buscador, y deshacer.", "Palette with tabs and search, plus undo."],
        ["Botón «Probar» para jugar el mapa sin salir del programa.", "A “Probar” (Play) button to try the map without leaving the program."],
      ]],
      [["Mapas", "Maps"], [
        ["Generador por entorno: desierto, bosque, selva y calabozo.", "Generator by environment: desert, forest, jungle and dungeon."],
        ["Mapas fijos y procedurales, unidos por regiones.", "Fixed and procedural maps, linked by regions."],
        ["Suelo continuo, sin cuadrícula a la vista.", "Seamless ground, with no visible grid."],
      ]],
      [["Juego", "Gameplay"], [
        ["Daño físico y elemental, auras, jefes con lacayos y botín.", "Physical and elemental damage, auras, bosses with minions, and loot."],
        ["Atributos, niveles, inventario y equipo que se ve puesto.", "Attributes, levels, inventory and gear that shows on the character."],
        ["Comercio, reparación y pociones.", "Trading, repairs and potions."],
      ]],
      [["Ambiente", "Atmosphere"], [
        ["Sombras, antorchas, lluvia, niebla y sonido.", "Shadows, torches, rain, fog and sound."],
      ]],
    ],
  },
];

// Cada imagen son dos archivos en img/: nombre.webp (1280 px de ancho o más) y nombre_mini.webp (640 x 360).
const GALERIA = [
  ["campamento", "Un campamento armado en el editor", "A camp built in the editor"],
  ["capilla", "Una capilla abandonada, con su reja y un lago", "An abandoned chapel, with its railing and a lake"],
  ["nieve", "El mismo motor con clima de nieve", "The same engine in snowy weather"],
  ["editor", "Un mapa a medio armar en el editor", "A half-built map in the editor"],
  ["paleta", "La paleta, filtrada por el buscador", "The palette, filtered by the search box"],
  ["razas", "Base de datos: una raza y cómo crece por nivel", "Database: a race and how it grows per level"],
  ["tiers", "Base de datos: un tier de armas", "Database: a weapon tier"],
  ["materiales", "Base de datos: los materiales de la vestimenta", "Database: clothing materials"],
  ["items_unicos", "Base de datos: un ítem único y su descripción", "Database: a unique item and its description"],
  ["npcs", "Base de datos: el comportamiento de un NPC", "Database: an NPC’s behavior"],
  ["recursos", "Los recursos propios, con los errores explicados", "Your own assets, with errors explained"],
  ["mapa_nuevo", "Un mapa nuevo, con su clima, su brillo y su respawn", "A new map, with its weather, brightness and respawn"],
  ["musica", "La música de un mapa, con temas propios", "A map’s music, with custom tracks"],
  ["region", "Una región que lleva a otro mapa", "A region that leads to another map"],
  ["multijugador", "Crear una partida o unirse", "Hosting or joining a game"],
  ["caverna", "Una entrada a otro mapa, con su cartel", "An entrance to another map, with its sign"],
  ["portal", "Un portal, con color a elección", "A portal, in a color of your choice"],
  ["arco", "Ataque a distancia", "Ranged attack"],
  ["flechas", "Flechas de fuego, de hielo y de rayo", "Fire, ice and lightning arrows"],
  ["estados", "Sin estados, congelado, electrificado y sangrando", "No status effect, frozen, electrified and bleeding"],
  ["cura", "Un personaje que cura al héroe", "A character healing the hero"],
  ["direcciones", "Las dieciséis direcciones del héroe", "The hero’s sixteen directions"],
  ["rey_esqueleto", "Un jefe con sus lacayos", "A boss with its minions"],
  ["cofre", "Un cofre recién abierto, con el botín en el piso", "A freshly opened chest, with its loot on the ground"],
  ["fogatas", "Fuegos con luz propia", "Fires that cast their own light"],
  ["globo", "Un diálogo en su globo", "Dialogue in its speech bubble"],
  ["brillo", "El efecto al subir de nivel", "The level-up effect"],
  ["prendas", "Prendas que se combinan sobre el héroe", "Clothing combined on the hero"],
  ["alijo", "El alijo y la mochila", "The stash and the backpack"],
  ["lluvia", "Lluvia", "Rain"],
  ["niebla", "Niebla", "Fog"],
];

// Personajes de muestra. ancho y alto: un cuadro de la hoja img/e_<id>.webp, que tiene 8 cuadros por 8 direcciones.
// "mira" es la dirección en la que empieza (0 = de frente).
const PERSONAJES = [
  { id: "heroe", nombre: ["Héroe", "Hero"], ancho: 40, alto: 81 },
  { id: "bruja", nombre: ["Bruja", "Witch"], ancho: 70, alto: 77 },
  { id: "herrero", nombre: ["Herrero", "Blacksmith"], ancho: 46, alto: 77 },
  { id: "mercenario", nombre: ["Mercenario", "Mercenary"], ancho: 42, alto: 102 },
  { id: "vaca", nombre: ["Vaca", "Cow"], mira: 1, ancho: 100, alto: 89 },
  { id: "esqueleto", nombre: ["Esqueleto", "Skeleton"], ancho: 82, alto: 85 },
  { id: "arquero", nombre: ["Arquero", "Archer"], ancho: 65, alto: 83 },
  { id: "bandido", nombre: ["Bandido", "Bandit"], ancho: 70, alto: 77 },
  { id: "demonio", nombre: ["Demonio", "Demon"], ancho: 43, alto: 69 },
  { id: "lobo", nombre: ["Lobo", "Wolf"], mira: 1, ancho: 76, alto: 65 },
  { id: "arana", nombre: ["Araña", "Spider"], ancho: 66, alto: 48 },
  { id: "gusano", nombre: ["Gusano", "Worm"], mira: 1, ancho: 88, alto: 61 },
  { id: "jefe", nombre: ["Jefe", "Chief"], ancho: 92, alto: 95 },
  { id: "capitan", nombre: ["Capitán", "Captain"], ancho: 118, alto: 191 },
  { id: "rey", nombre: ["Rey", "King"], ancho: 254, alto: 265 },
];
