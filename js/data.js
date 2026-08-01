/* ================================================================
   ARCHIVO DE CONTENIDO — NAXOCKC
   ================================================================
   Este es el ÚNICO archivo que necesitas editar para cambiar tu
   tienda: imágenes, precios, descuentos y artículos de la wiki.

   No necesitas saber programar. Solo sigue estas reglas:

   1. Cada dato va entre comillas: "así"
   2. Cada línea termina en coma ,  (menos la última de cada lista)
   3. Para AGREGAR algo nuevo: copia un bloque completo { ... },
      pégalo justo antes del corchete ] que cierra la lista, y
      cambia los textos.
   4. Para BORRAR algo: elimina su bloque { ... } completo.
   5. Si algo se rompe, revisa que no falte o sobre una coma.

   Guía completa con ejemplos: ver README.md en la carpeta principal.
   ================================================================ */


/* ----------------------------------------------------------------
   1. DATOS BÁSICOS DEL SERVIDOR
   ---------------------------------------------------------------- */
const DISCORD_URL = "https://discord.com/invite/xyCjghxMJR";
const SERVER_IP    = "play.naxockc.uk"; // la IP que ven los jugadores para conectarse


/* ----------------------------------------------------------------
   2. IMÁGENES PROMOCIONALES DEL INICIO
   ----------------------------------------------------------------
   Esto es el banner grande que rota en la portada.

   Para agregar una imagen tuya:
   a) Copia tu imagen dentro de la carpeta  images/promos/
   b) Copia un bloque { ... } de abajo y pégalo antes del ]
   c) Cambia "imagen" por el nombre exacto de tu archivo
      (ejemplo: "images/promos/mi-imagen.png")
   d) Cambia el título, subtítulo y el botón

   Puedes tener tantas imágenes como quieras, rotan solas.
   ---------------------------------------------------------------- */
const PROMOS = [
  {
    imagen: "images/promos/sakura-personaje.png",
    titulo: "Temporada Sakura",
    subtitulo: "Nuevo evento de primavera con recompensas exclusivas para toda la comunidad.",
    boton_texto: "Ver rangos",
    boton_link: "rangos.html",
  },
  {
    imagen: "images/promos/sakura-personaje.png",
    titulo: "Kits Premium disponibles",
    subtitulo: "Equípate al máximo desde tu primer día en NAXOCKC.",
    boton_texto: "Ver kits",
    boton_link: "kits.html",
  },
  // 👆 Copia este bloque y pégalo aquí arriba para agregar otra imagen
];


/* ----------------------------------------------------------------
   3. ESTADÍSTICAS (franja debajo del banner)
   ---------------------------------------------------------------- */
const STATS = [
  { n: "24/7", l: "Servidor activo" },
  { n: "+2", l: "Rangos disponibles" },
  { n: "+2", l: "Kits en catálogo" },
  { n: "5–60min", l: "Tiempo de entrega" },
];


/* ----------------------------------------------------------------
   3.5. ÍCONOS DISPONIBLES PARA RANGOS, KITS, ETC.
   ----------------------------------------------------------------
   Cada rango o kit puede mostrar un ÍCONO o una IMAGEN propia:

   OPCIÓN A — Ícono prediseñado (no necesitas ninguna imagen):
     Agrega la línea  icono: "nombre"  usando una de estas palabras:

     "corona"  "escudo"  "espada"  "cofre"  "gema"
     "estrella"  "rayo"  "fuego"  "hielo"  "luna"  "arbol"

   OPCIÓN B — Tu propia imagen (ej. captura del rango en el juego,
   ícono personalizado, etc.):
     a) Copia la imagen dentro de  images/rangos/  o  images/kits/
     b) Agrega la línea  imagen: "images/rangos/mi-icono.png"
     Si pones "imagen", esta reemplaza al ícono automáticamente.

   Si no agregas ninguna de las dos, se usa un ícono por defecto.
   ---------------------------------------------------------------- */


/* ----------------------------------------------------------------
   4. RANGOS
   ----------------------------------------------------------------
   Para poner algo EN DESCUENTO: agrega la línea "precio_anterior"
   con el precio viejo. Se mostrará tachado junto al precio nuevo
   y aparecerá automáticamente una etiqueta de descuento.

   Para que un rango NO tenga descuento: simplemente no incluyas
   la línea "precio_anterior" (o bórrala).

   CADA RANGO TIENE UN BOTÓN "Ver todos los beneficios" que abre
   una ventana emergente (modal) con el detalle completo, para no
   saturar la tarjeta. Ese detalle se define en "detalle_secciones":
   cada sección tiene un "titulo" y una lista de "items" de texto.
   Puedes tener tantas secciones como quieras, y tantos items como
   quieras dentro de cada una. Si no agregas "detalle_secciones",
   el modal simplemente muestra la lista de "beneficios" normal.
   ---------------------------------------------------------------- */
const RANGOS = [
  {
    nombre: "VIP",
    apodo: "Rango Noble",
    duracion: "Mensual",
    precio: "3.00",
    // precio_anterior: "5.00",   👈 descomenta esta línea para poner descuento
    icono: "escudo",
    destacado: false,
    desc: "El punto de partida perfecto para una experiencia de juego mejorada. Conviértete en un verdadero aventurero con el rango VIP y disfruta de increíbles ventajas exclusivas.",
    beneficios: [
      "44 Homes disponibles /sethome",
      "Protección de terrenos 70×70 (máx. 20)",
      "10 Bóvedas Virtuales",
      "Vuelo infinito",
    ],
    detalle_secciones: [
      {
        titulo: "Obtendrás",
        items: [
          "Prefijo [VIP] en el Discord.",
          "Prefijo [NOBLE] en tu nombre del chat.",
          "Prefijo [NOBLE] en tu nombre del Tabulador.",
          "Mayor soporte dentro de nuestro Discord.",
          "Mayor soporte dentro del juego.",
          "44 Homes disponibles /sethome",
          "Protección de terrenos 70×70 (podrás colocar máx. 20)",
        ],
      },
      {
        titulo: "Beneficios incluidos",
        items: [
          "10 Bóvedas Virtuales → /vault",
          "Modo AFK → /afk",
          "Anvil Virtual → /anvil",
          "Cartography Table Virtual → /cartographytable",
          "EnderChest en cualquier lugar → /enderchest",
          "Medir profundidad (Y-level) → /depth",
          "Vuelo infinito → /fly",
          "Súper salto → /jump",
          "Reparar ítems y armaduras → /repair",
        ],
      },
      {
        titulo: "Recompensa",
        items: [
          "$25,000.00 Denares",
          "10 escombros ancestrales",
          "6 bloques de diamante",
          "12 bloques de oro",
          "12 bloques de hierro",
          "6 bloques de esmeralda",
          "256 botellas de Xp",
          "128 manzanas doradas",
          "128 zanahorias doradas",
          "Protección VIP 70×70",
        ],
      },
      {
        titulo: "Recompensa cada 10 días",
        items: [
          "x3 Llaves Común",
          "x3 Llaves Raras",
          "x3 Llaves Épicas",
          "x3 Llaves VIP",
          "x3 Gemas Demoniacas",
          "x3 Gemas Espirituales",
          "126 botellas de Xp",
          "5.000 Denares",
        ],
      },
      {
        titulo: "Herramientas (nivel 7)",
        items: [
          "Espada — Reparación, Irrompibilidad, Aspecto de fuego, Filo",
          "Pico — Eficiencia, Irrompibilidad, Reparación, Fortuna/Toque sedoso",
          "Hacha, Azada y Pala — Eficiencia, Irrompibilidad, Reparación",
          "Escudo — Reparación, Irrompibilidad",
          "Arco — Reparación, Irrompibilidad, Infinidad, Fuego",
        ],
      },
      {
        titulo: "Armadura (nivel 7)",
        items: [
          "Casco — Irrompibilidad, Reparación, Protección, Respiración",
          "Peto y Pantalón — Irrompibilidad, Reparación, Protección",
          "Botas — Irrompibilidad, Reparación, Protección, Afinidad Acuática, Caída de Pluma",
        ],
      },
    ],
  },
  {
    nombre: "VIP Básico",
    apodo: "Rango Imperial",
    duracion: "Mensual",
    precio: "6.50",
    icono: "corona",
    destacado: false,
    desc: "El punto de partida perfecto para una experiencia de juego mejorada. Conviértete en un verdadero aventurero con el rango VIP y disfruta de increíbles ventajas exclusivas.",
    beneficios: [
      "50 Homes disponibles /sethome",
      "Protección de terrenos 80×80 (máx. 25)",
      "14 Bóvedas Virtuales",
      "Auto Pickup y más comandos de conveniencia",
    ],
    detalle_secciones: [
      {
        titulo: "Obtendrás",
        items: [
          "Prefijo [VIP] en el Discord.",
          "Prefijo [IMPERIAL] en tu nombre del chat.",
          "Prefijo [IMPERIAL] en tu nombre del Tabulador.",
          "Mayor soporte dentro de nuestro Discord.",
          "Mayor soporte dentro del juego.",
          "50 Homes disponibles /sethome",
          "Protección de terrenos 80×80 (podrás colocar máx. 25)",
        ],
      },
      {
        titulo: "Beneficios incluidos",
        items: [
          "14 Bóvedas Virtuales → /vault",
          "Modo AFK → /afk",
          "Anvil Virtual → /anvil",
          "Cartography Table Virtual → /cartographytable",
          "EnderChest en cualquier lugar → /enderchest → /ec",
          "Medir profundidad (Y-level) → /depth",
          "Vuelo infinito → /fly",
          "Súper salto → /jump",
          "Reparar ítems y armaduras → /repair",
          "Reparar todo → /repair all",
          "Basurero Virtual → /disposal",
          "Auto Pickup (Full Pickup)",
          "Saciar hambre → /feed",
          "Workbench Virtual → /workbench → /craft",
          "Grindstone Virtual → /grindstone",
          "Brújula hacia tu home → /home compass",
          "Velocidad al caminar → /speed walk",
          "Teletransportarse arriba → /top",
        ],
      },
      {
        titulo: "Recompensa",
        items: [
          "$40,000.00 Denares",
          "20 escombros ancestrales",
          "12 bloques de diamante",
          "24 bloques de oro",
          "24 bloques de hierro",
          "12 bloques de esmeralda",
          "256 botellas de Xp",
          "128 manzanas doradas",
          "128 zanahorias doradas",
          "Protección VIP 80×80",
        ],
      },
      {
        titulo: "Recompensa cada 10 días",
        items: [
          "x5 Llaves Común",
          "x5 Llaves Raras",
          "x5 Llaves Épicas",
          "x5 Llaves VIP",
          "x4 Gemas Demoniacas",
          "x4 Gemas Espirituales",
          "x4 Gemas Áuricas",
          "126 botellas de Xp",
          "5.000 Denares",
        ],
      },
      {
        titulo: "Herramientas (nivel 8)",
        items: [
          "Espada — Reparación, Irrompibilidad, Aspecto de fuego, Filo",
          "Pico — Eficiencia, Irrompibilidad, Reparación, Fortuna/Toque sedoso",
          "Hacha, Azada y Pala — Eficiencia, Irrompibilidad, Reparación",
          "Escudo — Reparación, Irrompibilidad",
          "Arco — Reparación, Irrompibilidad, Infinidad, Fuego",
        ],
      },
      {
        titulo: "Armadura (nivel 8)",
        items: [
          "Casco — Irrompibilidad, Reparación, Protección, Respiración",
          "Peto y Pantalón — Irrompibilidad, Reparación, Protección",
          "Botas — Irrompibilidad, Reparación, Protección, Afinidad Acuática, Caída de Pluma",
        ],
      },
    ],
  },
  {
    nombre: "VIP Élite",
    apodo: "Rango Emperador",
    duracion: "Mensual",
    precio: "9.50",
    icono: "gema",
    destacado: true,
    desc: "El punto de partida perfecto para una experiencia de juego mejorada. Conviértete en un verdadero aventurero con el rango VIP y disfruta de increíbles ventajas exclusivas.",
    beneficios: [
      "56 Homes disponibles /sethome",
      "Protección de terrenos 90×90 (máx. 35)",
      "20 Bóvedas Virtuales",
      "BigTree, recetas y más comandos",
    ],
    detalle_secciones: [
      {
        titulo: "Obtendrás",
        items: [
          "Prefijo [VIP] en el Discord.",
          "Prefijo [EMPERADOR] en tu nombre del chat.",
          "Prefijo [EMPERADOR] en tu nombre del Tabulador.",
          "Mayor soporte dentro de nuestro Discord.",
          "Mayor soporte dentro del juego.",
          "56 Homes disponibles /sethome",
          "Protección de terrenos 90×90 (podrás colocar máx. 35)",
        ],
      },
      {
        titulo: "Beneficios incluidos",
        items: [
          "20 Bóvedas Virtuales → /vault",
          "Modo AFK → /afk",
          "Anvil Virtual → /anvil",
          "Cartography Table Virtual → /cartographytable",
          "EnderChest en cualquier lugar → /enderchest → /ec",
          "Medir profundidad (Y-level) → /depth",
          "Vuelo infinito → /fly",
          "Súper salto → /jump",
          "Reparar ítems y armaduras → /repair",
          "Reparar todo → /repair all",
          "Basurero Virtual → /disposal",
          "Auto Pickup (Full Pickup)",
          "Saciar hambre → /feed",
          "Workbench Virtual → /workbench → /craft",
          "Grindstone Virtual → /grindstone",
          "Brújula hacia tu home → /home compass",
          "Velocidad al caminar → /speed walk",
          "Teletransportarse arriba → /top",
          "Generar BigTree → /bigtree",
          "Ver recetas → /recipe",
          "Crear libros → /book",
          "Cambiar autor de libros → /book author",
          "Curarse → /heal",
          "Condensar ítems → /condense",
          "SmithingTable Virtual → /smithingtable",
        ],
      },
      {
        titulo: "Recompensa",
        items: [
          "$55,000.00 Denares",
          "30 escombros ancestrales",
          "18 bloques de diamante",
          "32 bloques de oro",
          "32 bloques de hierro",
          "18 bloques de esmeralda",
          "256 botellas de Xp",
          "128 manzanas doradas",
          "128 zanahorias doradas",
          "Protección VIP 90×90",
        ],
      },
      {
        titulo: "Recompensa cada 10 días",
        items: [
          "x7 Llaves Común",
          "x7 Llaves Raras",
          "x7 Llaves Épicas",
          "x7 Llaves VIP",
          "x6 Gemas Demoniacas",
          "x6 Gemas Espirituales",
          "x6 Gemas Áuricas",
          "126 botellas de Xp",
          "5.000 Denares",
        ],
      },
      {
        titulo: "Herramientas (nivel 9)",
        items: [
          "Espada — Reparación, Irrompibilidad, Aspecto de fuego, Filo",
          "Pico — Eficiencia, Irrompibilidad, Reparación, Fortuna/Toque sedoso",
          "Hacha, Azada y Pala — Eficiencia, Irrompibilidad, Reparación",
          "Escudo — Reparación, Irrompibilidad",
          "Arco — Reparación, Irrompibilidad, Infinidad, Fuego",
        ],
      },
      {
        titulo: "Armadura (nivel 9)",
        items: [
          "Casco — Irrompibilidad, Reparación, Protección, Respiración",
          "Peto y Pantalón — Irrompibilidad, Reparación, Protección",
          "Botas — Irrompibilidad, Reparación, Protección, Afinidad Acuática, Caída de Pluma",
        ],
      },
    ],
  },
  {
    nombre: "VIP Premium",
    apodo: "Rango Divinidad",
    duracion: "Mensual",
    precio: "13.50",
    icono: "corona",
    destacado: false,
    desc: "El punto de partida perfecto para una experiencia de juego mejorada. Conviértete en un verdadero aventurero con el rango VIP y disfruta de increíbles ventajas exclusivas.",
    beneficios: [
      "64 Homes disponibles /sethome",
      "Protección de terrenos 100×100 (máx. 45)",
      "30 Bóvedas Virtuales",
      "Curar y alimentar a otros jugadores",
    ],
    detalle_secciones: [
      {
        titulo: "Obtendrás",
        items: [
          "Prefijo [VIP] en el Discord.",
          "Prefijo [DIVINIDAD] en tu nombre del chat.",
          "Prefijo [DIVINIDAD] en tu nombre del Tabulador.",
          "Mayor soporte dentro de nuestro Discord.",
          "Mayor soporte dentro del juego.",
          "64 Homes disponibles /sethome",
          "Protección de terrenos 100×100 (podrás colocar máx. 45)",
        ],
      },
      {
        titulo: "Beneficios incluidos",
        items: [
          "30 Bóvedas Virtuales → /vault",
          "Modo AFK → /afk",
          "Anvil Virtual → /anvil",
          "Cartography Table Virtual → /cartographytable",
          "EnderChest en cualquier lugar → /enderchest → /ec",
          "Medir profundidad (Y-level) → /depth",
          "Vuelo infinito → /fly",
          "Súper salto → /jump",
          "Reparar ítems y armaduras → /repair",
          "Reparar todo → /repair all",
          "Basurero Virtual → /disposal",
          "Auto Pickup (Full Pickup)",
          "Saciar hambre → /feed",
          "Workbench Virtual → /workbench → /craft",
          "Grindstone Virtual → /grindstone",
          "Brújula hacia tu home → /home compass",
          "Velocidad al caminar → /speed walk",
          "Teletransportarse arriba → /top",
          "Generar BigTree → /bigtree",
          "Ver recetas → /recipe",
          "Crear libros → /book",
          "Cambiar autor de libros → /book author",
          "Curarse → /heal",
          "Condensar ítems → /condense",
          "SmithingTable Virtual → /smithingtable",
          "Ver jugadores cercanos → /near",
          "CustomText personalizable → /customtext",
          "Dar comida a otros → /feed <jugador>",
          "Curar a otros → /heal <jugador>",
        ],
      },
      {
        titulo: "Recompensa",
        items: [
          "$58,000.00 Denares",
          "40 escombros ancestrales",
          "30 bloques de diamante",
          "42 bloques de oro",
          "42 bloques de hierro",
          "30 bloques de esmeralda",
          "256 botellas de Xp",
          "128 manzanas doradas",
          "128 zanahorias doradas",
          "Protección VIP 100×100",
        ],
      },
      {
        titulo: "Recompensa cada 10 días",
        items: [
          "x10 Llaves Común",
          "x10 Llaves Raras",
          "x10 Llaves Épicas",
          "x10 Llaves VIP",
          "x8 Gemas Demoniacas",
          "x8 Gemas Espirituales",
          "x8 Gemas Áuricas",
          "126 botellas de Xp",
          "5.000 Denares",
        ],
      },
      {
        titulo: "Herramientas (nivel 10)",
        items: [
          "Espada — Reparación, Irrompibilidad, Aspecto de fuego, Filo",
          "Pico — Eficiencia, Irrompibilidad, Reparación, Fortuna/Toque sedoso",
          "Hacha, Azada y Pala — Eficiencia, Irrompibilidad, Reparación",
          "Escudo — Reparación, Irrompibilidad",
          "Arco — Reparación, Irrompibilidad, Infinidad, Fuego",
        ],
      },
      {
        titulo: "Armadura (nivel 10)",
        items: [
          "Casco — Irrompibilidad, Reparación, Protección, Respiración",
          "Peto y Pantalón — Irrompibilidad, Reparación, Protección",
          "Botas — Irrompibilidad, Reparación, Protección, Afinidad Acuática, Caída de Pluma",
        ],
      },
    ],
  },
  // 👆 Copia un bloque completo { ... } y pégalo aquí para agregar otro rango
];


/* ----------------------------------------------------------------
   5. KITS
   ----------------------------------------------------------------
   Igual que los rangos, puedes agregar "detalle_secciones" a un kit
   si quieres que su ventana emergente muestre información agrupada
   (por ejemplo: "Contenido del kit", "Encantamientos", etc). Si no
   la agregas, el modal simplemente usa la lista de "beneficios".
   ---------------------------------------------------------------- */
const KITS = [
  {
    id: "kit1",
    nombre: "Kit Básico Guardián",
    tipo: "Normal",
    precio: "3.50",
    icono: "cofre",
    destacado: false,
    desc: "Equipo esencial para sobrevivir tus primeras noches con confianza.",
    beneficios: [
      "Set de armadura de hierro",
      "Espada encantada básica",
      "16 barras de pan",
      "Herramientas de hierro",
    ],
  },
  {
    id: "kit3",
    nombre: "Kit Premium Guardián",
    tipo: "Normal",
    precio: "8.50",
    precio_anterior: "10.00",
    icono: "gema",
    destacado: true,
    desc: "Equipo avanzado para quienes buscan dominar el servidor desde el día uno.",
    beneficios: [
      "Set de armadura de diamante encantada",
      "Espada legendaria + arco élfico",
      "Bloques de recursos iniciales",
      "Pociones de combate y regeneración",
    ],
  },
  // 👆 Copia un bloque completo { ... } y pégalo aquí para agregar otro kit
];


/* ----------------------------------------------------------------
   5.5. REGISTRO DE CATÁLOGOS
   ----------------------------------------------------------------
   Aquí es donde le "presentas" al sitio cada lista de productos.
   Ahora mismo hay dos: rangos y kits. Si en el futuro quieres una
   categoría totalmente nueva (ej. "Cosméticos", "Monedas",
   "Mascotas"...) sigue estos 3 pasos:

   PASO 1 — Crea tu nueva lista de productos, copiando el estilo de
   RANGOS o KITS de más arriba. Por ejemplo:

     const COSMETICOS = [
       {
         nombre: "Capa Fénix de Hielo",
         tipo: "Cosmético",
         precio: "4.00",
         icono: "hielo",
         destacado: false,
         desc: "Una capa exclusiva con el diseño del fénix del servidor.",
         beneficios: ["Aplica en toda la cuenta", "Efecto de partículas al caminar"],
       },
     ];

   PASO 2 — Regístrala aquí abajo, dentro de CATALOGOS, con un
   nombre corto en minúsculas (sin espacios) como clave:

     cosmeticos: COSMETICOS,

   PASO 3 — Crea la página: duplica el archivo kits.html, renómbralo
   (ej. cosmeticos.html), y dentro de ese archivo busca:

     <div class="grid" data-render="catalogo:kits"></div>

   y cámbialo por:

     <div class="grid" data-render="catalogo:cosmeticos"></div>

   ¡Listo! Con eso ya tienes una categoría nueva funcionando, con la
   misma tarjeta, mismo botón de compra y mismo estilo que rangos y
   kits. No necesitas tocar css ni js para esto.
   ---------------------------------------------------------------- */
const CATALOGOS = {
  rangos: RANGOS,
  kits: KITS,
  // 👆 agrega aquí tus catálogos nuevos, ej:  cosmeticos: COSMETICOS,
};


/* ----------------------------------------------------------------
   5.6. ALIADOS (servidores o comunidades asociadas)
   ----------------------------------------------------------------
   Se muestran en una sección de la portada. Para agregar uno:
   copia un bloque, pégalo antes del ], y cambia los datos.
   El campo "imagen" es opcional — si no lo pones, se muestra un
   círculo con las iniciales del nombre.
   ---------------------------------------------------------------- */
const ALIADOS = [
  {
    nombre: "SkyWars Élite",
    // imagen: "images/aliados/skywars-elite.png",  👈 opcional
    descripcion: "Servidor aliado especializado en minijuegos PvP.",
    link: "#",
  },
  {
    nombre: "CraftUnion",
    // imagen: "images/aliados/craftunion.png",
    descripcion: "Comunidad hermana de supervivencia y economía.",
    link: "#",
  },
  // 👆 Copia un bloque completo { ... } y pégalo aquí para agregar otro aliado
];


/* ----------------------------------------------------------------
   5.7. STAFF (equipo del servidor)
   ----------------------------------------------------------------
   Aparecen en la página staff.html. El campo "imagen" es opcional:
   si no la agregas, se muestra un ícono o las iniciales del nombre.
   El campo "discord" es opcional, es solo para mostrar su usuario.
   ---------------------------------------------------------------- */
const STAFF = [
  {
    nombre: "TuNombre",
    rol: "Fundador",
    icono: "corona",
    // imagen: "images/staff/tunombre.png",  👈 opcional, reemplaza al ícono
    descripcion: "Creador y administrador general de NAXOCKC.",
    discord: "tunombre",
  },
  {
    nombre: "Ejemplo_Mod",
    rol: "Moderador",
    icono: "escudo",
    descripcion: "Encargado de mantener el orden y ayudar a la comunidad.",
    discord: "ejemplo_mod",
  },
  {
    nombre: "Ejemplo_Builder",
    rol: "Constructor",
    icono: "arbol",
    descripcion: "Diseña las construcciones y eventos del mundo de NAXOCKC.",
    discord: "ejemplo_builder",
  },
  // 👆 Copia un bloque completo { ... } y pégalo aquí para agregar a alguien más del staff
];


/* ----------------------------------------------------------------
   6. TESTIMONIOS
   ---------------------------------------------------------------- */
const TESTIMONIOS = [
  {
    texto: "Compré el rango VIP Élite y me lo entregaron en menos de 20 minutos. Todo clarísimo por Discord.",
    nombre: "Aventurero_07",
    detalle: "Comprador verificado",
  },
  {
    texto: "El kit premium vale totalmente la pena para empezar con fuerza. Staff muy atento en el ticket.",
    nombre: "Lunaxx",
    detalle: "Comprador verificado",
  },
  {
    texto: "Proceso de compra simple y seguro. Se nota que cuidan la economía del servidor.",
    nombre: "ForjaDeAcero",
    detalle: "Comprador verificado",
  },
  // 👆 Copia un bloque completo { ... } y pégalo aquí para agregar otro testimonio
];


/* ----------------------------------------------------------------
   7. PREGUNTAS FRECUENTES (FAQ)
   ---------------------------------------------------------------- */
const FAQ = [
  {
    q: "¿Cómo se entregan los rangos o kits?",
    a: "Todo se gestiona manualmente por Discord: abres un ticket, confirmas tu compra con el staff y recibes tu ítem directamente en el servidor.",
  },
  {
    q: "¿Qué métodos de pago aceptan?",
    a: "Actualmente aceptamos PayPal. El staff te guía con los detalles exactos dentro del ticket.",
  },
  {
    q: "¿Puedo pedir un reembolso?",
    a: "No. Todas las compras son finales y no reembolsables, así que te recomendamos revisar bien tu pedido antes de pagar.",
  },
  {
    q: "¿Cuánto tarda en llegar mi compra?",
    a: "Entre 5 y 60 minutos tras confirmar el pago. En momentos de alta demanda puede tardar un poco más.",
  },
  {
    q: "¿NAXOCKC está afiliado con Mojang o Microsoft?",
    a: "No. NAXOCKC es un servidor independiente y no está afiliado con Mojang AB, Microsoft ni Minecraft.",
  },
  // 👆 Copia un bloque completo { ... } y pégalo aquí para agregar otra pregunta
];


/* ----------------------------------------------------------------
   8. ARTÍCULOS DE LA WIKI
   ----------------------------------------------------------------
   Para AGREGAR UN ARTÍCULO NUEVO no necesitas crear ningún archivo.
   Solo copia un bloque completo de artículo (desde { hasta la },
   que lo cierra) y pégalo antes del ] final.

   Cada artículo tiene:
     - slug          → identificador único, sin espacios ni tildes
                        (ejemplo: "eventos-de-verano")
     - categoria      → etiqueta pequeña que aparece arriba del título
     - titulo         → título del artículo
     - resumen        → texto corto que aparece en la tarjeta del listado
     - secciones      → el contenido, dividido en partes con su propio
                         título. Cada sección tiene "bloques" con el
                         contenido real.

   TIPOS DE BLOQUE que puedes usar dentro de "bloques":

     { tipo: "parrafo", texto: "Un texto normal." }

     { tipo: "lista", items: ["Primer punto", "Segundo punto"] }

     { tipo: "aviso", texto: "Un cuadro destacado, para avisos importantes." }

     { tipo: "tabla", filas: [
         ["Encabezado 1", "Encabezado 2"],
         ["Dato 1", "Dato 2"],
     ] }
     (la primera fila siempre es el encabezado)

   Puedes mezclar los que quieras, en el orden que quieras.
   ---------------------------------------------------------------- */
const WIKI_ARTICLES = [
  {
    slug: "primeros-pasos",
    categoria: "Empezando",
    titulo: "Primeros pasos en NAXOCKC",
    resumen: "Todo lo que necesitas saber antes de tu primera noche: spawn, kit inicial, homes y cómo pedir ayuda.",
    secciones: [
      {
        id: "llegada",
        titulo: "Tu llegada al mundo",
        bloques: [
          { tipo: "parrafo", texto: "Al entrar por primera vez apareces en el spawn protegido de NAXOCKC. Desde ahí puedes acceder a la tienda, al panel de reglas y a los portales hacia el mundo principal, el Nether y el End." },
          { tipo: "aviso", texto: "💡 Consejo: usa /spawn en cualquier momento para volver a la zona segura si te pierdes." },
          { tipo: "lista", items: [
            "Explora el mundo principal para conseguir tus primeros recursos.",
            "Evita construir muy cerca del spawn; hay una zona protegida compartida.",
            "Si compraste un kit, ábrelo apenas tengas un cofre para guardar el equipo.",
          ] },
        ],
      },
      {
        id: "homes",
        titulo: "Homes y teletransporte",
        bloques: [
          { tipo: "parrafo", texto: "Cada jugador cuenta con un número de \"homes\" (puntos de teletransporte propios) que aumenta según el rango que tengas." },
          { tipo: "tabla", filas: [
            ["Comando", "Función"],
            ["/sethome [nombre]", "Guarda tu ubicación actual como home."],
            ["/home [nombre]", "Te teletransporta a ese home."],
            ["/delhome [nombre]", "Elimina un home guardado."],
          ] },
        ],
      },
      {
        id: "economia",
        titulo: "Economía del servidor",
        bloques: [
          { tipo: "parrafo", texto: "NAXOCKC cuenta con una economía interna basada en trabajo, comercio entre jugadores y recompensas de eventos. Los rangos y kits de la tienda no afectan el balance del juego en supervivencia; están pensados como apoyo cosmético y de conveniencia." },
        ],
      },
      {
        id: "ayuda",
        titulo: "Cómo pedir ayuda",
        bloques: [
          { tipo: "parrafo", texto: "Si tienes dudas dentro del juego, usa /helpop [mensaje] para notificar al staff conectado. Para temas de compras o soporte más detallado, lo mejor es abrir un ticket en nuestro Discord oficial." },
        ],
      },
    ],
  },
  {
    slug: "comandos",
    categoria: "Referencia",
    titulo: "Comandos del servidor",
    resumen: "Lista completa de comandos disponibles para todos los jugadores y para rangos VIP.",
    secciones: [
      {
        id: "generales",
        titulo: "Comandos generales",
        bloques: [
          { tipo: "tabla", filas: [
            ["Comando", "Función"],
            ["/spawn", "Te lleva al punto de aparición seguro."],
            ["/rules", "Muestra las reglas del servidor."],
            ["/helpop [mensaje]", "Envía un mensaje de ayuda al staff conectado."],
            ["/rank", "Muestra tu rango actual y su vigencia."],
          ] },
        ],
      },
      {
        id: "homes-mov",
        titulo: "Homes y movimiento",
        bloques: [
          { tipo: "tabla", filas: [
            ["Comando", "Función"],
            ["/sethome [nombre]", "Guarda tu ubicación actual."],
            ["/home [nombre]", "Viaja a un home guardado."],
            ["/tpa [jugador]", "Solicita teletransportarte a otro jugador."],
            ["/tpaccept", "Acepta una solicitud de teletransporte."],
          ] },
        ],
      },
      {
        id: "social",
        titulo: "Comunicación",
        bloques: [
          { tipo: "tabla", filas: [
            ["Comando", "Función"],
            ["/msg [jugador] [mensaje]", "Envía un mensaje privado."],
            ["/discord", "Muestra el enlace a nuestro Discord oficial."],
          ] },
        ],
      },
      {
        id: "vip",
        titulo: "Exclusivos de rango",
        bloques: [
          { tipo: "aviso", texto: "🔒 Estos comandos solo funcionan si tienes un rango VIP o VIP Élite activo." },
          { tipo: "tabla", filas: [
            ["Comando", "Función"],
            ["/kit vip", "Reclama tu kit exclusivo VIP cada 24 horas."],
            ["/fly", "Activa el vuelo en zonas permitidas (VIP Élite)."],
            ["/color", "Personaliza el color de tu nombre en el chat."],
          ] },
        ],
      },
    ],
  },
  {
    slug: "reglas",
    categoria: "Comunidad",
    titulo: "Reglas del servidor",
    resumen: "Normas de convivencia, sanciones y buenas prácticas para mantener NAXOCKC un lugar sano para jugar.",
    secciones: [
      {
        id: "convivencia",
        titulo: "Convivencia general",
        bloques: [
          { tipo: "lista", items: [
            "Respeta a todos los jugadores y al staff; no se toleran insultos, acoso ni discriminación.",
            "Prohibido el spam, la publicidad de otros servidores y el contenido inapropiado en el chat.",
            "No se permite el uso de hacks, clientes modificados con ventaja injusta ni exploits de bugs.",
            "Habla en español en los canales generales para mantener la comunicación clara.",
          ] },
        ],
      },
      {
        id: "construccion",
        titulo: "Construcción y terreno",
        bloques: [
          { tipo: "lista", items: [
            "Protege tu terreno con los comandos de claim disponibles apenas te asientes.",
            "No construyas ni farmees dentro del terreno de otro jugador sin permiso.",
            "Evita estructuras ofensivas o que afecten el rendimiento del servidor (lag machines).",
          ] },
        ],
      },
      {
        id: "economia-reglas",
        titulo: "Comercio y economía",
        bloques: [
          { tipo: "lista", items: [
            "Las estafas entre jugadores están prohibidas y se sancionan con baneo.",
            "Los rangos y kits comprados en la tienda son personales e intransferibles.",
            "Recuerda: todas las compras oficiales se gestionan solo por nuestro Discord.",
          ] },
          { tipo: "aviso", texto: "⚠️ NAXOCKC nunca pedirá tu contraseña ni datos de pago fuera de un ticket oficial de Discord. Reporta cualquier intento de estafa." },
        ],
      },
      {
        id: "sanciones",
        titulo: "Sistema de sanciones",
        bloques: [
          { tipo: "parrafo", texto: "El staff aplica advertencias, muteos, kicks o baneos según la gravedad de la falta. Las decisiones se pueden apelar abriendo un ticket de apelación en Discord." },
        ],
      },
    ],
  },
  // 👆 Copia un bloque completo de artículo (desde { slug: ... hasta la } que lo
  // cierra) y pégalo aquí para agregar un artículo nuevo a la wiki.
];
