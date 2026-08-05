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
const SERVER_IP    = "naxockc.uk";
const BEDROCK_IP   = "naxockc";
const BEDROCK_PORT = "19999";
const SERVER_VERSION = "1.21.6.1.2";
const SERVER_PLATFORMS = "Java y Bedrock · Premium y No Premium";

/* ----------------------------------------------------------------
   CÓDIGOS DE DESCUENTO (calculadora)
   Solo edita este objeto: clave = código, valor = % de descuento
   ---------------------------------------------------------------- */
const DISCOUNT_CODES = {
  "WELCOME10": 10,
  "NAXO20": 20,
  "CKC15": 15,
};

/* ----------------------------------------------------------------
   REDES SOCIALES — edita solo los enlaces (href)
   ---------------------------------------------------------------- */
/* ----------------------------------------------------------------
   PIE DE PÁGINA — Comunidad (misma lista en todas las páginas)
   Edita solo href para cambiar los enlaces.
   ---------------------------------------------------------------- */
const FOOTER_COMUNIDAD = [
  { nombre: "Staff",              href: "staff.html", internal: true },
  { nombre: "Wiki",               href: "wiki/index.html", internal: true },
  { nombre: "Servidores aliados", href: "index.html#aliados", internal: true },
  { nombre: "Discord",            href: DISCORD_URL, external: true },
  { nombre: "Facebook",           href: "#", external: true },
  { nombre: "TikTok",             href: "#", external: true },
  { nombre: "WhatsApp",           href: "#", external: true },
  { nombre: "Instagram",          href: "#", external: true },
];

/* Redes (opcional / legacy — la columna Comunidad del footer usa FOOTER_COMUNIDAD) */
const SOCIALS = FOOTER_COMUNIDAD.filter((x) => !x.internal);

const DISCORD_NOTIFY_ROLE = "<@&1255469438254190644>";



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
  { icono: "estrella", label: "Disponible 24/7",         valor: "Siempre online" },
  { icono: "rayo",     label: "Entrega de 5–60 minutos", valor: "Tras confirmar el pago" },
  { icono: "luna",     label: "Buen ambiente",           valor: "Comunidad respetuosa" },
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
    apodo: "Noble",
    slug: "vip",
    pagina: "rangos/vip.html",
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
    /* Datos enriquecidos para la página dedicada rangos/vip.html */
    pagina_detalle: {
      titulo_hero: "RANGO VIP",
      subtitulo_hero: "Noble",
      badge: "Mensual",
      precio_label: "3.00 USD",
      descripcion_titulo: "RANGO NOBLE",
      descripcion: "El punto de partida perfecto para una experiencia de juego mejorada. Conviértete en un verdadero aventurero con el rango VIP y disfruta de increíbles ventajas exclusivas.",
      obtendras: [
        { titulo: "Prefijo [VIP] en Discord", desc: "Identificación VIP en el servidor de Discord." },
        { titulo: "Prefijo [NOBLE] en el chat", desc: "Tu nombre destaca en el chat del juego." },
        { titulo: "Prefijo [NOBLE] en el Tab", desc: "Visible en la lista de jugadores (tabulador)." },
        { titulo: "Mayor soporte en Discord", desc: "Atención prioritaria del staff en tickets." },
        { titulo: "Mayor soporte en el juego", desc: "Ayuda preferente dentro del servidor." },
        { titulo: "44 Homes (/sethome)", desc: "Guarda hasta 44 puntos de teletransporte." },
        { titulo: "Protección 70×70", desc: "Protege tu terreno con área 70×70." },
        { titulo: "Máximo 20 protecciones", desc: "Puedes colocar hasta 20 claims." },
      ],
      comandos: [
        { cmd: "/vault", nombre: "Bóvedas virtuales", desc: "10 bóvedas para guardar ítems." },
        { cmd: "/afk", nombre: "Modo AFK", desc: "Marca tu estado ausente." },
        { cmd: "/anvil", nombre: "Yunque virtual", desc: "Repara y combina sin yunque físico." },
        { cmd: "/cartographytable", nombre: "Cartografía", desc: "Mesa de cartografía virtual." },
        { cmd: "/enderchest", nombre: "EnderChest", desc: "Abre tu enderchest en cualquier lugar." },
        { cmd: "/depth", nombre: "Profundidad", desc: "Mide el nivel Y actual." },
        { cmd: "/fly", nombre: "Vuelo infinito", desc: "Vuela en zonas permitidas." },
        { cmd: "/jump", nombre: "Súper salto", desc: "Salta más alto de lo normal." },
        { cmd: "/repair", nombre: "Reparar", desc: "Repara ítems y armaduras." },
      ],
      recompensa: [
        { item: "$25,000 Denares", icon: "💰" },
        { item: "10 Escombros ancestrales", icon: "🪨" },
        { item: "6 Bloques de diamante", icon: "💎" },
        { item: "12 Bloques de oro", icon: "🟨" },
        { item: "12 Bloques de hierro", icon: "⬜" },
        { item: "6 Bloques de esmeralda", icon: "🟢" },
        { item: "256 Botellas de XP", icon: "🧪" },
        { item: "128 Manzanas doradas", icon: "🍎" },
        { item: "128 Zanahorias doradas", icon: "🥕" },
        { item: "Protección VIP 70×70", icon: "🛡️" },
      ],
      recompensa_10d: [
        { item: "x3 Llaves Comunes", icon: "🔑" },
        { item: "x3 Llaves Raras", icon: "🗝️" },
        { item: "x3 Llaves Épicas", icon: "✨" },
        { item: "x3 Llaves VIP", icon: "👑" },
        { item: "x3 Gemas Demoníacas", icon: "😈" },
        { item: "x3 Gemas Espirituales", icon: "👻" },
        { item: "126 Botellas de XP", icon: "🧪" },
        { item: "5,000 Denares", icon: "💰" },
      ],
      herramientas: [
        { nombre: "Espada", nivel: 7, icon: "⚔️", enchants: ["Reparación", "Irrompibilidad", "Aspecto de Fuego", "Filo"] },
        { nombre: "Pico", nivel: 7, icon: "⛏️", enchants: ["Eficiencia", "Irrompibilidad", "Reparación", "Fortuna / Toque Sedoso"] },
        { nombre: "Hacha", nivel: 7, icon: "🪓", enchants: ["Eficiencia", "Irrompibilidad", "Reparación"] },
        { nombre: "Azada", nivel: 7, icon: "🌾", enchants: ["Eficiencia", "Irrompibilidad", "Reparación"] },
        { nombre: "Pala", nivel: 7, icon: "🪵", enchants: ["Eficiencia", "Irrompibilidad", "Reparación"] },
        { nombre: "Escudo", nivel: 7, icon: "🛡️", enchants: ["Reparación", "Irrompibilidad"] },
        { nombre: "Arco", nivel: 7, icon: "🏹", enchants: ["Reparación", "Irrompibilidad", "Infinidad", "Fuego"] },
      ],
      armadura: [
        { nombre: "Casco", nivel: 7, icon: "🪖", enchants: ["Irrompibilidad", "Reparación", "Protección", "Respiración"] },
        { nombre: "Peto", nivel: 7, icon: "🦺", enchants: ["Irrompibilidad", "Reparación", "Protección"] },
        { nombre: "Pantalón", nivel: 7, icon: "👖", enchants: ["Irrompibilidad", "Reparación", "Protección"] },
        { nombre: "Botas", nivel: 7, icon: "👢", enchants: ["Irrompibilidad", "Reparación", "Protección", "Afinidad Acuática", "Caída de Pluma"] },
      ],
    },
  },
  {
    nombre: "VIP Básico",
    apodo: "Imperial",
    slug: "vip-basico",
    pagina: "rangos/vip-basico.html",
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
    pagina_detalle: {
      titulo_hero: "RANGO VIP BÁSICO",
      subtitulo_hero: "Imperial",
      badge: "Mensual",
      precio_label: "6.50 USD",
      descripcion_titulo: "RANGO IMPERIAL",
      descripcion: "El punto de partida perfecto para una experiencia de juego mejorada. Conviértete en un verdadero aventurero con el rango VIP y disfruta de increíbles ventajas exclusivas.",
      obtendras: [
        { titulo: "Prefijo [VIP] en Discord", desc: "Identificación VIP en el servidor de Discord." },
        { titulo: "Prefijo [IMPERIAL] en el chat", desc: "Tu nombre destaca en el chat del juego." },
        { titulo: "Prefijo [IMPERIAL] en el Tab", desc: "Visible en la lista de jugadores (tabulador)." },
        { titulo: "Mayor soporte en Discord", desc: "Atención prioritaria del staff en tickets." },
        { titulo: "Mayor soporte en el juego", desc: "Ayuda preferente dentro del servidor." },
        { titulo: "50 Homes (/sethome)", desc: "Guarda hasta 50 puntos de teletransporte." },
        { titulo: "Protección 80×80", desc: "Protege tu terreno con área 80×80." },
        { titulo: "Máximo 25 protecciones", desc: "Puedes colocar hasta 25 claims." },
      ],
      comandos: [
        { cmd: "/vault", nombre: "Bóvedas virtuales", desc: "14 bóvedas para guardar ítems." },
        { cmd: "/afk", nombre: "Modo AFK", desc: "Marca tu estado ausente." },
        { cmd: "/anvil", nombre: "Yunque virtual", desc: "Repara y combina sin yunque físico." },
        { cmd: "/cartographytable", nombre: "Cartografía", desc: "Mesa de cartografía virtual." },
        { cmd: "/enderchest /ec", nombre: "EnderChest", desc: "Abre tu enderchest en cualquier lugar." },
        { cmd: "/depth", nombre: "Profundidad", desc: "Mide el nivel Y actual." },
        { cmd: "/fly", nombre: "Vuelo infinito", desc: "Vuela en zonas permitidas." },
        { cmd: "/jump", nombre: "Súper salto", desc: "Salta más alto de lo normal." },
        { cmd: "/repair", nombre: "Reparar", desc: "Repara ítems y armaduras." },
        { cmd: "/repair all", nombre: "Reparar todo", desc: "Repara todo el inventario de una vez." },
        { cmd: "/disposal", nombre: "Basurero virtual", desc: "Elimina ítems sin bloquear el inventario." },
        { cmd: "Auto Pickup", nombre: "Auto Pickup", desc: "Recoge ítems automáticamente." },
        { cmd: "/feed", nombre: "Saciar hambre", desc: "Restaura tu barra de comida." },
        { cmd: "/workbench /craft", nombre: "Mesa de trabajo", desc: "Workbench virtual en cualquier lugar." },
        { cmd: "/grindstone", nombre: "Grindstone", desc: "Muela virtual para desencantamientos." },
        { cmd: "/home compass", nombre: "Brújula a home", desc: "Señala la dirección a tu home." },
        { cmd: "/speed walk", nombre: "Velocidad al caminar", desc: "Camina más rápido." },
        { cmd: "/top", nombre: "Teletransporte arriba", desc: "Sube a la superficie al instante." },
      ],
      recompensa: [
        { item: "40.000 Denares", icon: "💰" },
        { item: "20 Escombros ancestrales", icon: "🪨" },
        { item: "12 Bloques de diamante", icon: "💎" },
        { item: "24 Bloques de oro", icon: "🟨" },
        { item: "24 Bloques de hierro", icon: "⬜" },
        { item: "12 Bloques de esmeralda", icon: "🟢" },
        { item: "256 Botellas de XP", icon: "🧪" },
        { item: "128 Manzanas doradas", icon: "🍎" },
        { item: "128 Zanahorias doradas", icon: "🥕" },
        { item: "Protección 80×80", icon: "🛡️" },
      ],
      recompensa_10d: [
        { item: "x5 Llaves Comunes", icon: "🔑" },
        { item: "x5 Llaves Raras", icon: "🗝️" },
        { item: "x5 Llaves Épicas", icon: "✨" },
        { item: "x5 Llaves VIP", icon: "👑" },
        { item: "x4 Gemas Demoníacas", icon: "😈" },
        { item: "x4 Gemas Espirituales", icon: "👻" },
        { item: "x4 Gemas Áuricas", icon: "🌟" },
        { item: "126 Botellas de XP", icon: "🧪" },
        { item: "5.000 Denares", icon: "💰" },
      ],
      herramientas: [
        { nombre: "Espada", nivel: 8, icon: "⚔️", enchants: ["Reparación", "Irrompibilidad", "Aspecto de Fuego", "Filo"] },
        { nombre: "Pico", nivel: 8, icon: "⛏️", enchants: ["Eficiencia", "Irrompibilidad", "Reparación", "Fortuna / Toque Sedoso"] },
        { nombre: "Hacha", nivel: 8, icon: "🪓", enchants: ["Eficiencia", "Irrompibilidad", "Reparación"] },
        { nombre: "Azada", nivel: 8, icon: "🌾", enchants: ["Eficiencia", "Irrompibilidad", "Reparación"] },
        { nombre: "Pala", nivel: 8, icon: "🪵", enchants: ["Eficiencia", "Irrompibilidad", "Reparación"] },
        { nombre: "Escudo", nivel: 8, icon: "🛡️", enchants: ["Reparación", "Irrompibilidad"] },
        { nombre: "Arco", nivel: 8, icon: "🏹", enchants: ["Reparación", "Irrompibilidad", "Infinidad", "Fuego"] },
      ],
      armadura: [
        { nombre: "Casco", nivel: 8, icon: "🪖", enchants: ["Irrompibilidad", "Reparación", "Protección", "Respiración"] },
        { nombre: "Peto", nivel: 8, icon: "🦺", enchants: ["Irrompibilidad", "Reparación", "Protección"] },
        { nombre: "Pantalón", nivel: 8, icon: "👖", enchants: ["Irrompibilidad", "Reparación", "Protección"] },
        { nombre: "Botas", nivel: 8, icon: "👢", enchants: ["Irrompibilidad", "Reparación", "Protección", "Afinidad Acuática", "Caída de Pluma"] },
      ],
    },
  },
  {
    nombre: "VIP Élite",
    apodo: "Emperador",
    slug: "vip-elite",
    pagina: "rangos/vip-elite.html",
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
          "EnderChest → /enderchest → /ec",
          "Medir profundidad → /depth",
          "Vuelo infinito → /fly",
          "Súper salto → /jump",
          "Reparar ítems → /repair",
          "Reparar todo → /repair all",
          "Basurero Virtual → /disposal",
          "Auto Pickup (Full Pickup)",
          "Saciar hambre → /feed",
          "Workbench → /workbench → /craft",
          "Grindstone → /grindstone",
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
    pagina_detalle: {
      titulo_hero: "RANGO VIP ÉLITE",
      subtitulo_hero: "Emperador",
      badge: "Mensual",
      precio_label: "9.50 USD",
      descripcion_titulo: "RANGO EMPERADOR",
      descripcion: "El punto de partida perfecto para una experiencia de juego mejorada. Conviértete en un verdadero aventurero con el rango VIP y disfruta de increíbles ventajas exclusivas.",
      obtendras: [
        { titulo: "Prefijo [VIP] en Discord", desc: "Identificación VIP en el servidor de Discord." },
        { titulo: "Prefijo [EMPERADOR] en el chat", desc: "Tu nombre destaca en el chat del juego." },
        { titulo: "Prefijo [EMPERADOR] en el Tab", desc: "Visible en la lista de jugadores (tabulador)." },
        { titulo: "Mayor soporte en Discord", desc: "Atención prioritaria del staff en tickets." },
        { titulo: "Mayor soporte en el juego", desc: "Ayuda preferente dentro del servidor." },
        { titulo: "56 Homes (/sethome)", desc: "Guarda hasta 56 puntos de teletransporte." },
        { titulo: "Protección 90×90", desc: "Protege tu terreno con área 90×90." },
        { titulo: "Máximo 35 protecciones", desc: "Puedes colocar hasta 35 claims." },
      ],
      comandos: [
        { cmd: "/vault", nombre: "Bóvedas virtuales", desc: "20 bóvedas para guardar ítems." },
        { cmd: "/afk", nombre: "Modo AFK", desc: "Marca tu estado ausente." },
        { cmd: "/anvil", nombre: "Yunque virtual", desc: "Repara y combina sin yunque físico." },
        { cmd: "/cartographytable", nombre: "Cartografía", desc: "Mesa de cartografía virtual." },
        { cmd: "/enderchest /ec", nombre: "EnderChest", desc: "Abre tu enderchest en cualquier lugar." },
        { cmd: "/depth", nombre: "Profundidad", desc: "Mide el nivel Y actual." },
        { cmd: "/fly", nombre: "Vuelo infinito", desc: "Vuela en zonas permitidas." },
        { cmd: "/jump", nombre: "Súper salto", desc: "Salta más alto de lo normal." },
        { cmd: "/repair", nombre: "Reparar", desc: "Repara ítems y armaduras." },
        { cmd: "/repair all", nombre: "Reparar todo", desc: "Repara todo el inventario de una vez." },
        { cmd: "/disposal", nombre: "Basurero virtual", desc: "Elimina ítems sin bloquear el inventario." },
        { cmd: "Auto Pickup", nombre: "Auto Pickup", desc: "Recoge ítems automáticamente." },
        { cmd: "/feed", nombre: "Saciar hambre", desc: "Restaura tu barra de comida." },
        { cmd: "/workbench /craft", nombre: "Mesa de trabajo", desc: "Workbench virtual en cualquier lugar." },
        { cmd: "/grindstone", nombre: "Grindstone", desc: "Muela virtual para desencantamientos." },
        { cmd: "/home compass", nombre: "Brújula a home", desc: "Señala la dirección a tu home." },
        { cmd: "/speed walk", nombre: "Velocidad al caminar", desc: "Camina más rápido." },
        { cmd: "/top", nombre: "Teletransporte arriba", desc: "Sube a la superficie al instante." },
        { cmd: "/bigtree", nombre: "Generar BigTree", desc: "Genera un árbol grande." },
        { cmd: "/recipe", nombre: "Ver recetas", desc: "Consulta recetas de crafteo." },
        { cmd: "/book", nombre: "Crear libros", desc: "Crea libros escritos." },
        { cmd: "/book author", nombre: "Autor de libros", desc: "Cambia el autor de un libro." },
        { cmd: "/heal", nombre: "Curarse", desc: "Restaura tu vida al instante." },
        { cmd: "/condense", nombre: "Condensar ítems", desc: "Compacta minerales en bloques." },
        { cmd: "/smithingtable", nombre: "Smithing Table", desc: "Mesa de herrería virtual." },
      ],
      recompensa: [
        { item: "$55,000 Denares", icon: "💰" },
        { item: "30 Escombros ancestrales", icon: "🪨" },
        { item: "18 Bloques de diamante", icon: "💎" },
        { item: "32 Bloques de oro", icon: "🟨" },
        { item: "32 Bloques de hierro", icon: "⬜" },
        { item: "18 Bloques de esmeralda", icon: "🟢" },
        { item: "256 Botellas de XP", icon: "🧪" },
        { item: "128 Manzanas doradas", icon: "🍎" },
        { item: "128 Zanahorias doradas", icon: "🥕" },
        { item: "Protección VIP 90×90", icon: "🛡️" },
      ],
      recompensa_10d: [
        { item: "x7 Llaves Comunes", icon: "🔑" },
        { item: "x7 Llaves Raras", icon: "🗝️" },
        { item: "x7 Llaves Épicas", icon: "✨" },
        { item: "x7 Llaves VIP", icon: "👑" },
        { item: "x6 Gemas Demoníacas", icon: "😈" },
        { item: "x6 Gemas Espirituales", icon: "👻" },
        { item: "x6 Gemas Áuricas", icon: "🌟" },
        { item: "126 Botellas de XP", icon: "🧪" },
        { item: "5.000 Denares", icon: "💰" },
      ],
      herramientas: [
        { nombre: "Espada", nivel: 9, icon: "⚔️", enchants: ["Reparación", "Irrompibilidad", "Aspecto de Fuego", "Filo"] },
        { nombre: "Pico", nivel: 9, icon: "⛏️", enchants: ["Eficiencia", "Irrompibilidad", "Reparación", "Fortuna / Toque Sedoso"] },
        { nombre: "Hacha", nivel: 9, icon: "🪓", enchants: ["Eficiencia", "Irrompibilidad", "Reparación"] },
        { nombre: "Azada", nivel: 9, icon: "🌾", enchants: ["Eficiencia", "Irrompibilidad", "Reparación"] },
        { nombre: "Pala", nivel: 9, icon: "🪵", enchants: ["Eficiencia", "Irrompibilidad", "Reparación"] },
        { nombre: "Escudo", nivel: 9, icon: "🛡️", enchants: ["Reparación", "Irrompibilidad"] },
        { nombre: "Arco", nivel: 9, icon: "🏹", enchants: ["Reparación", "Irrompibilidad", "Infinidad", "Fuego"] },
      ],
      armadura: [
        { nombre: "Casco", nivel: 9, icon: "🪖", enchants: ["Irrompibilidad", "Reparación", "Protección", "Respiración"] },
        { nombre: "Peto", nivel: 9, icon: "🦺", enchants: ["Irrompibilidad", "Reparación", "Protección"] },
        { nombre: "Pantalón", nivel: 9, icon: "👖", enchants: ["Irrompibilidad", "Reparación", "Protección"] },
        { nombre: "Botas", nivel: 9, icon: "👢", enchants: ["Irrompibilidad", "Reparación", "Protección", "Afinidad Acuática", "Caída de Pluma"] },
      ],
    },
  },
  {
    nombre: "VIP Premium",
    apodo: "Divinidad",
    slug: "vip-premium",
    pagina: "rangos/vip-premium.html",
    duracion: "Mensual",
    precio: "13.50",
    icono: "corona",
    destacado: false,
    desc: "El punto de partida perfecto para una experiencia de juego mejorada. Conviértete en un verdadero aventurero con el rango VIP y disfruta de increíbles ventajas exclusivas.",
    beneficios: [
      "64 Homes disponibles /sethome",
      "Protección de terrenos 100×100 (máx. 45)",
      "30 Bóvedas Virtuales",
      "/near, /customtext y curar/feed a otros",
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
          "EnderChest → /enderchest → /ec",
          "Medir profundidad → /depth",
          "Vuelo infinito → /fly",
          "Súper salto → /jump",
          "Reparar ítems → /repair",
          "Reparar todo → /repair all",
          "Basurero Virtual → /disposal",
          "Auto Pickup (Full Pickup)",
          "Saciar hambre → /feed",
          "Workbench → /workbench → /craft",
          "Grindstone → /grindstone",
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
    pagina_detalle: {
      titulo_hero: "RANGO VIP PREMIUM",
      subtitulo_hero: "Divinidad",
      badge: "Mensual",
      precio_label: "13.50 USD",
      descripcion_titulo: "RANGO DIVINIDAD",
      descripcion: "El punto de partida perfecto para una experiencia de juego mejorada. Conviértete en un verdadero aventurero con el rango VIP y disfruta de increíbles ventajas exclusivas.",
      obtendras: [
        { titulo: "Prefijo [VIP] en Discord", desc: "Identificación VIP en el servidor de Discord." },
        { titulo: "Prefijo [DIVINIDAD] en el chat", desc: "Tu nombre destaca en el chat del juego." },
        { titulo: "Prefijo [DIVINIDAD] en el Tab", desc: "Visible en la lista de jugadores (tabulador)." },
        { titulo: "Mayor soporte en Discord", desc: "Atención prioritaria del staff en tickets." },
        { titulo: "Mayor soporte en el juego", desc: "Ayuda preferente dentro del servidor." },
        { titulo: "64 Homes (/sethome)", desc: "Guarda hasta 64 puntos de teletransporte." },
        { titulo: "Protección 100×100", desc: "Protege tu terreno con área 100×100." },
        { titulo: "Máximo 45 protecciones", desc: "Puedes colocar hasta 45 claims." },
      ],
      comandos: [
        { cmd: "/vault", nombre: "Bóvedas virtuales", desc: "30 bóvedas para guardar ítems." },
        { cmd: "/afk", nombre: "Modo AFK", desc: "Marca tu estado ausente." },
        { cmd: "/anvil", nombre: "Yunque virtual", desc: "Repara y combina sin yunque físico." },
        { cmd: "/cartographytable", nombre: "Cartografía", desc: "Mesa de cartografía virtual." },
        { cmd: "/enderchest /ec", nombre: "EnderChest", desc: "Abre tu enderchest en cualquier lugar." },
        { cmd: "/depth", nombre: "Profundidad", desc: "Mide el nivel Y actual." },
        { cmd: "/fly", nombre: "Vuelo infinito", desc: "Vuela en zonas permitidas." },
        { cmd: "/jump", nombre: "Súper salto", desc: "Salta más alto de lo normal." },
        { cmd: "/repair", nombre: "Reparar", desc: "Repara ítems y armaduras." },
        { cmd: "/repair all", nombre: "Reparar todo", desc: "Repara todo el inventario de una vez." },
        { cmd: "/disposal", nombre: "Basurero virtual", desc: "Elimina ítems sin bloquear el inventario." },
        { cmd: "Auto Pickup", nombre: "Auto Pickup", desc: "Recoge ítems automáticamente." },
        { cmd: "/feed", nombre: "Saciar hambre", desc: "Restaura tu barra de comida." },
        { cmd: "/workbench /craft", nombre: "Mesa de trabajo", desc: "Workbench virtual en cualquier lugar." },
        { cmd: "/grindstone", nombre: "Grindstone", desc: "Muela virtual para desencantamientos." },
        { cmd: "/home compass", nombre: "Brújula a home", desc: "Señala la dirección a tu home." },
        { cmd: "/speed walk", nombre: "Velocidad al caminar", desc: "Camina más rápido." },
        { cmd: "/top", nombre: "Teletransporte arriba", desc: "Sube a la superficie al instante." },
        { cmd: "/bigtree", nombre: "Generar BigTree", desc: "Genera un árbol grande." },
        { cmd: "/recipe", nombre: "Ver recetas", desc: "Consulta recetas de crafteo." },
        { cmd: "/book", nombre: "Crear libros", desc: "Crea libros escritos." },
        { cmd: "/book author", nombre: "Autor de libros", desc: "Cambia el autor de un libro." },
        { cmd: "/heal", nombre: "Curarse", desc: "Restaura tu vida al instante." },
        { cmd: "/condense", nombre: "Condensar ítems", desc: "Compacta minerales en bloques." },
        { cmd: "/smithingtable", nombre: "Smithing Table", desc: "Mesa de herrería virtual." },
        { cmd: "/near", nombre: "Jugadores cercanos", desc: "Lista jugadores cerca de ti." },
        { cmd: "/customtext", nombre: "CustomText", desc: "Texto personalizable en el chat." },
        { cmd: "/feed <jugador>", nombre: "Dar comida a otros", desc: "Sacia el hambre de otro jugador." },
        { cmd: "/heal <jugador>", nombre: "Curar a otros", desc: "Cura a otro jugador." },
      ],
      recompensa: [
        { item: "$58,000 Denares", icon: "💰" },
        { item: "40 Escombros ancestrales", icon: "🪨" },
        { item: "30 Bloques de diamante", icon: "💎" },
        { item: "42 Bloques de oro", icon: "🟨" },
        { item: "42 Bloques de hierro", icon: "⬜" },
        { item: "30 Bloques de esmeralda", icon: "🟢" },
        { item: "256 Botellas de XP", icon: "🧪" },
        { item: "128 Manzanas doradas", icon: "🍎" },
        { item: "128 Zanahorias doradas", icon: "🥕" },
        { item: "Protección VIP 100×100", icon: "🛡️" },
      ],
      recompensa_10d: [
        { item: "x10 Llaves Comunes", icon: "🔑" },
        { item: "x10 Llaves Raras", icon: "🗝️" },
        { item: "x10 Llaves Épicas", icon: "✨" },
        { item: "x10 Llaves VIP", icon: "👑" },
        { item: "x8 Gemas Demoníacas", icon: "😈" },
        { item: "x8 Gemas Espirituales", icon: "👻" },
        { item: "x8 Gemas Áuricas", icon: "🌟" },
        { item: "126 Botellas de XP", icon: "🧪" },
        { item: "5.000 Denares", icon: "💰" },
      ],
      herramientas: [
        { nombre: "Espada", nivel: 10, icon: "⚔️", enchants: ["Reparación", "Irrompibilidad", "Aspecto de Fuego", "Filo"] },
        { nombre: "Pico", nivel: 10, icon: "⛏️", enchants: ["Eficiencia", "Irrompibilidad", "Reparación", "Fortuna / Toque Sedoso"] },
        { nombre: "Hacha", nivel: 10, icon: "🪓", enchants: ["Eficiencia", "Irrompibilidad", "Reparación"] },
        { nombre: "Azada", nivel: 10, icon: "🌾", enchants: ["Eficiencia", "Irrompibilidad", "Reparación"] },
        { nombre: "Pala", nivel: 10, icon: "🪵", enchants: ["Eficiencia", "Irrompibilidad", "Reparación"] },
        { nombre: "Escudo", nivel: 10, icon: "🛡️", enchants: ["Reparación", "Irrompibilidad"] },
        { nombre: "Arco", nivel: 10, icon: "🏹", enchants: ["Reparación", "Irrompibilidad", "Infinidad", "Fuego"] },
      ],
      armadura: [
        { nombre: "Casco", nivel: 10, icon: "🪖", enchants: ["Irrompibilidad", "Reparación", "Protección", "Respiración"] },
        { nombre: "Peto", nivel: 10, icon: "🦺", enchants: ["Irrompibilidad", "Reparación", "Protección"] },
        { nombre: "Pantalón", nivel: 10, icon: "👖", enchants: ["Irrompibilidad", "Reparación", "Protección"] },
        { nombre: "Botas", nivel: 10, icon: "👢", enchants: ["Irrompibilidad", "Reparación", "Protección", "Afinidad Acuática", "Caída de Pluma"] },
      ],
    },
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
    id: "kit-basico",
    nombre: "Kit Básico",
    apodo: "Guardian",
    slug: "kit-basico",
    pagina: "kits/basico.html",
    tipo: "Kit",
    precio: "3.50",
    icono: "cofre",
    destacado: false,
    desc: "El inicio de tu leyenda. Equipo esencial para quienes juran proteger el reino con honor.",
    beneficios: [
      "Armadura Protección VIII",
      "Espada Filo VIII",
      "Herramientas Eficiencia VIII",
      "Extras y llaves incluidas",
    ],
    pagina_detalle: {
      titulo_hero: "KIT BÁSICO",
      subtitulo_hero: "Guardian",
      badge: "Kit",
      precio_label: "3.50 USD",
      descripcion_titulo: "El inicio de tu leyenda",
      descripcion: "Equipo esencial para quienes juran proteger el reino con honor.",
      obtendras: [],
      comandos: [],
      recompensa: [
        { item: "Manzana Dorada ×94", icon: "🍎" },
        { item: "Zanahoria Dorada ×94", icon: "🥕" },
        { item: "10 Escombros Ancestrales", icon: "🪨" },
        { item: "6 Bloques de Diamante", icon: "💎" },
        { item: "12 Bloques de Oro", icon: "🟨" },
        { item: "12 Bloques de Hierro", icon: "⬜" },
        { item: "6 Bloques de Esmeralda", icon: "🟢" },
        { item: "x3 Llaves Comunes", icon: "🔑" },
        { item: "x3 Llaves Raras", icon: "🗝️" },
        { item: "x3 Llaves Épicas", icon: "✨" },
      ],
      recompensa_10d: [],
      herramientas: [
        { nombre: "Espada", nivel: 8, icon: "⚔️", enchants: ["Filo VIII", "Aspecto de Fuego VIII", "Reparación VIII", "Irrompibilidad VIII"] },
        { nombre: "Pico", nivel: 8, icon: "⛏️", enchants: ["Eficiencia VIII", "Reparación VIII", "Irrompibilidad VIII"] },
        { nombre: "Hacha", nivel: 8, icon: "🪓", enchants: ["Eficiencia VIII", "Reparación VIII", "Irrompibilidad VIII"] },
        { nombre: "Pala", nivel: 8, icon: "🪵", enchants: ["Eficiencia VIII", "Reparación VIII", "Irrompibilidad VIII"] },
        { nombre: "Escudo", nivel: 8, icon: "🛡️", enchants: ["Reparación VIII", "Irrompibilidad VIII"] },
        { nombre: "Arco", nivel: 8, icon: "🏹", enchants: ["Reparación VIII", "Irrompibilidad VIII"] },
      ],
      armadura: [
        { nombre: "Casco", nivel: 8, icon: "🪖", enchants: ["Protección VIII", "Reparación VIII", "Irrompibilidad VIII"] },
        { nombre: "Peto", nivel: 8, icon: "🦺", enchants: ["Protección VIII", "Reparación VIII", "Irrompibilidad VIII"] },
        { nombre: "Pantalón", nivel: 8, icon: "👖", enchants: ["Protección VIII", "Reparación VIII", "Irrompibilidad VIII"] },
        { nombre: "Botas", nivel: 8, icon: "👢", enchants: ["Protección VIII", "Reparación VIII", "Irrompibilidad VIII"] },
      ],
    },
  },
  {
    id: "kit-elite",
    nombre: "Kit Élite",
    apodo: "Guardian",
    slug: "kit-elite",
    pagina: "kits/elite.html",
    tipo: "Kit",
    precio: "5.50",
    icono: "gema",
    destacado: true,
    desc: "Poder y maestría. Armadura reforzada para el guerrero que no conoce el miedo.",
    beneficios: [
      "Armadura Protección IX",
      "Espada Filo IX",
      "Herramientas Eficiencia IX",
      "Extras y llaves incluidas",
    ],
    pagina_detalle: {
      titulo_hero: "KIT ÉLITE",
      subtitulo_hero: "Guardian",
      badge: "Kit",
      precio_label: "5.50 USD",
      descripcion_titulo: "Poder y maestría",
      descripcion: "Armadura reforzada para el guerrero que no conoce el miedo.",
      obtendras: [],
      comandos: [],
      recompensa: [
        { item: "Manzana Dorada ×94", icon: "🍎" },
        { item: "Zanahoria Dorada ×94", icon: "🥕" },
        { item: "10 Escombros Ancestrales", icon: "🪨" },
        { item: "6 Bloques de Diamante", icon: "💎" },
        { item: "12 Bloques de Oro", icon: "🟨" },
        { item: "12 Bloques de Hierro", icon: "⬜" },
        { item: "6 Bloques de Esmeralda", icon: "🟢" },
        { item: "x3 Llaves Comunes", icon: "🔑" },
        { item: "x3 Llaves Raras", icon: "🗝️" },
        { item: "x3 Llaves Épicas", icon: "✨" },
      ],
      recompensa_10d: [],
      herramientas: [
        { nombre: "Espada", nivel: 9, icon: "⚔️", enchants: ["Filo IX", "Aspecto de Fuego IX", "Reparación IX", "Irrompibilidad IX"] },
        { nombre: "Pico", nivel: 9, icon: "⛏️", enchants: ["Eficiencia IX", "Reparación IX", "Irrompibilidad IX"] },
        { nombre: "Hacha", nivel: 9, icon: "🪓", enchants: ["Eficiencia IX", "Reparación IX", "Irrompibilidad IX"] },
        { nombre: "Pala", nivel: 9, icon: "🪵", enchants: ["Eficiencia IX", "Reparación IX", "Irrompibilidad IX"] },
        { nombre: "Escudo", nivel: 9, icon: "🛡️", enchants: ["Reparación IX", "Irrompibilidad IX"] },
        { nombre: "Arco", nivel: 9, icon: "🏹", enchants: ["Reparación IX", "Irrompibilidad IX"] },
      ],
      armadura: [
        { nombre: "Casco", nivel: 9, icon: "🪖", enchants: ["Protección IX", "Reparación IX", "Irrompibilidad IX"] },
        { nombre: "Peto", nivel: 9, icon: "🦺", enchants: ["Protección IX", "Reparación IX", "Irrompibilidad IX"] },
        { nombre: "Pantalón", nivel: 9, icon: "👖", enchants: ["Protección IX", "Reparación IX", "Irrompibilidad IX"] },
        { nombre: "Botas", nivel: 9, icon: "👢", enchants: ["Protección IX", "Reparación IX", "Irrompibilidad IX"] },
      ],
    },
  },
  {
    id: "kit-premium",
    nombre: "Kit Premium",
    apodo: "Guardian",
    slug: "kit-premium",
    pagina: "kits/premium.html",
    tipo: "Kit",
    precio: "8.50",
    icono: "corona",
    destacado: false,
    desc: "La fuerza definitiva. Desata el poder del dragón con equipo legendario y una presencia mística inigualable.",
    beneficios: [
      "Armadura Protección X",
      "Espada Filo X",
      "Herramientas Eficiencia X",
      "Extras y llaves incluidas",
    ],
    pagina_detalle: {
      titulo_hero: "KIT PREMIUM",
      subtitulo_hero: "Guardian",
      badge: "Kit",
      precio_label: "8.50 USD",
      descripcion_titulo: "La fuerza definitiva",
      descripcion: "Desata el poder del dragón con equipo legendario y una presencia mística inigualable.",
      obtendras: [],
      comandos: [],
      recompensa: [
        { item: "Manzana Dorada ×94", icon: "🍎" },
        { item: "Zanahoria Dorada ×94", icon: "🥕" },
        { item: "10 Escombros Ancestrales", icon: "🪨" },
        { item: "6 Bloques de Diamante", icon: "💎" },
        { item: "12 Bloques de Oro", icon: "🟨" },
        { item: "12 Bloques de Hierro", icon: "⬜" },
        { item: "6 Bloques de Esmeralda", icon: "🟢" },
        { item: "x3 Llaves Comunes", icon: "🔑" },
        { item: "x3 Llaves Raras", icon: "🗝️" },
        { item: "x3 Llaves Épicas", icon: "✨" },
      ],
      recompensa_10d: [],
      herramientas: [
        { nombre: "Espada", nivel: 10, icon: "⚔️", enchants: ["Filo X", "Aspecto de Fuego X", "Reparación X", "Irrompibilidad X"] },
        { nombre: "Pico", nivel: 10, icon: "⛏️", enchants: ["Eficiencia X", "Reparación X", "Irrompibilidad X"] },
        { nombre: "Hacha", nivel: 10, icon: "🪓", enchants: ["Eficiencia X", "Reparación X", "Irrompibilidad X"] },
        { nombre: "Pala", nivel: 10, icon: "🪵", enchants: ["Eficiencia X", "Reparación X", "Irrompibilidad X"] },
        { nombre: "Escudo", nivel: 10, icon: "🛡️", enchants: ["Reparación X", "Irrompibilidad X"] },
        { nombre: "Arco", nivel: 10, icon: "🏹", enchants: ["Reparación X", "Irrompibilidad X"] },
      ],
      armadura: [
        { nombre: "Casco", nivel: 10, icon: "🪖", enchants: ["Protección X", "Reparación X", "Irrompibilidad X"] },
        { nombre: "Peto", nivel: 10, icon: "🦺", enchants: ["Protección X", "Reparación X", "Irrompibilidad X"] },
        { nombre: "Pantalón", nivel: 10, icon: "👖", enchants: ["Protección X", "Reparación X", "Irrompibilidad X"] },
        { nombre: "Botas", nivel: 10, icon: "👢", enchants: ["Protección X", "Reparación X", "Irrompibilidad X"] },
      ],
    },
  },
];


/* ----------------------------------------------------------------
   5.5. REGISTRO DE CATÁLOGOS
   ---------------------------------------------------------------- */
const LLAVES = [
  {
    nombre: "Llave Común",
    tipo: "Llave",
    precio: "1.00",
    icono: "cofre",
    desc: "Abre cofres comunes con recompensas básicas del servidor.",
    beneficios: ["1 uso", "Recompensas del pool común"],
  },
  {
    nombre: "Llave Rara",
    tipo: "Llave",
    precio: "2.00",
    icono: "gema",
    desc: "Abre cofres raros con mejores recompensas.",
    beneficios: ["1 uso", "Pool raro"],
  },
  {
    nombre: "Llave Épica",
    tipo: "Llave",
    precio: "3.50",
    icono: "estrella",
    desc: "Abre cofres épicos con recompensas de alto valor.",
    beneficios: ["1 uso", "Pool épico"],
  },
  {
    nombre: "Llave VIP",
    tipo: "Llave",
    precio: "5.00",
    icono: "corona",
    destacado: true,
    desc: "La llave exclusiva VIP con las mejores recompensas del servidor.",
    beneficios: ["1 uso", "Pool VIP"],
  },
];

const GEMAS = [
  {
    nombre: "Gema Demoníaca",
    tipo: "Gema",
    precio: "2.50",
    icono: "fuego",
    desc: "Moneda especial del servidor para intercambios y crafts.",
    beneficios: ["Uso en economía del servidor"],
  },
  {
    nombre: "Gema Espiritual",
    tipo: "Gema",
    precio: "2.50",
    icono: "luna",
    desc: "Gema espiritual para intercambios y eventos.",
    beneficios: ["Uso en economía del servidor"],
  },
  {
    nombre: "Gema Áurica",
    tipo: "Gema",
    precio: "3.00",
    icono: "estrella",
    destacado: true,
    desc: "La gema más valiosa del sistema de economía de NAXOCKC.",
    beneficios: ["Uso premium en economía"],
  },
];

const COSMETICOS = [
  {
    nombre: "Partículas",
    tipo: "Próximamente",
    precio: "—",
    icono: "estrella",
    destacado: false,
    desc: "Efectos de partículas exclusivos para personalizar tu presencia.",
    beneficios: ["Disponible pronto", "Consulta al staff en Discord"],
  },
  {
    nombre: "Alas",
    tipo: "Próximamente",
    precio: "—",
    icono: "luna",
    destacado: false,
    desc: "Alas cosméticas con animaciones únicas.",
    beneficios: ["Disponible pronto", "Consulta al staff en Discord"],
  },
  {
    nombre: "Sombreros",
    tipo: "Próximamente",
    precio: "—",
    icono: "corona",
    destacado: false,
    desc: "Sombreros y accesorios de cabeza personalizados.",
    beneficios: ["Disponible pronto", "Consulta al staff en Discord"],
  },
  {
    nombre: "Mascotas",
    tipo: "Próximamente",
    precio: "—",
    icono: "gema",
    destacado: false,
    desc: "Compañeros cosméticos que te siguen en el mundo.",
    beneficios: ["Disponible pronto", "Consulta al staff en Discord"],
  },
];

const OTROS = [
  {
    nombre: "Servicios",
    tipo: "Próximamente",
    precio: "—",
    icono: "rayo",
    destacado: false,
    desc: "Servicios personalizados y soporte prioritario.",
    beneficios: ["Disponible pronto", "Abre un ticket en Discord"],
  },
  {
    nombre: "Restauraciones",
    tipo: "Próximamente",
    precio: "—",
    icono: "escudo",
    destacado: false,
    desc: "Restauración de inventario y recuperaciones asistidas.",
    beneficios: ["Disponible pronto", "Abre un ticket en Discord"],
  },
  {
    nombre: "Paquetes especiales",
    tipo: "Próximamente",
    precio: "—",
    icono: "cofre",
    destacado: false,
    desc: "Combos y paquetes únicos del servidor.",
    beneficios: ["Disponible pronto", "Abre un ticket en Discord"],
  },
  {
    nombre: "Productos personalizados",
    tipo: "Próximamente",
    precio: "—",
    icono: "estrella",
    destacado: false,
    desc: "Encargos a medida: nombres, transferencias y más.",
    beneficios: ["Disponible pronto", "Abre un ticket en Discord"],
  },
];

const CATALOGOS = {
  rangos: RANGOS,
  kits: KITS,
  llaves: LLAVES,
  gemas: GEMAS,
  cosmeticos: COSMETICOS,
  otros: OTROS,
};

/* Categorías del menú Tienda — una sola fuente para la navegación */
const TIENDA_CATEGORIAS = [
  { id: "rangos", nombre: "Rangos", href: "rangos.html" },
  { id: "kits", nombre: "Kits", href: "kits.html" },
  { id: "llaves", nombre: "Llaves", href: "llaves.html" },
  { id: "gemas", nombre: "Gemas", href: "gemas.html" },
  { id: "cosmeticos", nombre: "Cosméticos", href: "cosmeticos.html" },
  { id: "otros", nombre: "Otros", href: "otros.html" },
];


/* ----------------------------------------------------------------
   5.6. ALIADOS
   ---------------------------------------------------------------- */
const ALIADOS = [
  {
    nombre: "Cool Kids Club",
    imagen: "images/aliados/ckc.png",
    descripcion: "CKC es una comunidad multijuegos creada para personas que buscan más que solo jugar. Aquí podrás conocer gente nueva, compartir momentos, unirte a partidas y disfrutar de un ambiente chill y libre de toxicidad.",
    link: "https://discord.com/invite/xyCjghxMJR",
  },
];


/* ----------------------------------------------------------------
   5.7. STAFF
   ---------------------------------------------------------------- */
const STAFF = [
  {
    nombre: "The_Whally",
    rol: "CEO & Owner",
    icono: "corona",
    descripcion: "Responsable de la administración y el desarrollo del servidor. Supervisa configuraciones, sistemas, soporte y la atención de tickets, asegurando el correcto funcionamiento de NAXOCKC.",
    discord: "the_whally",
  },
  {
    nombre: "Amethystmel",
    rol: "Owner",
    icono: "gema",
    descripcion: "Encargada del diseño del spawn, publicidad y promociones. Creadora de contenido y streamer, apoya en la administración general y la resolución de tareas básicas del servidor.",
    discord: "amethystmel",
  },
  {
    nombre: "Ling",
    rol: "Owner",
    icono: "luna",
    descripcion: "Apoya en la administración del servidor y la atención a los jugadores. Colabora en la gestión general y, ocasionalmente, en configuraciones y tareas técnicas.",
    discord: "ling",
  },
  {
    nombre: "w_Oz",
    rol: "Manager Admin",
    icono: "escudo",
    descripcion: "Responsable de la administración diaria y la atención a los jugadores. Miembro amigo del server.",
    discord: "w_oz",
  },
  {
    nombre: "xTFelix",
    rol: "Admin Dev",
    icono: "rayo",
    descripcion: "Especializado en configuraciones y desarrollo del servidor. Colabora en tareas técnicas y de mantenimiento, apoyando al equipo de administración.",
    discord: "xtfelix",
  },
  {
    nombre: "SoyJaimico",
    rol: "Admin",
    icono: "escudo",
    descripcion: "Responsable de la administración diaria y la atención a los jugadores. Gestiona consultas, soporte y mantiene el orden dentro de la comunidad.",
    discord: "soyjaimico",
  },
];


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
