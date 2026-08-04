# 🌙 NAXOCKC — Guía para editar tu tienda (sin saber programar)

Todo lo que ves en tu sitio (imágenes promocionales, precios, descuentos,
testimonios, preguntas frecuentes y artículos de la wiki) sale de **un solo
archivo**:

```
js/data.js
```

Ábrelo con el Bloc de notas, Notepad++, o cualquier editor de texto simple.
No necesitas instalar nada especial. Cuando termines de editar, guarda el
archivo y actualiza la página en el navegador para ver los cambios.

No necesitas tocar ningún otro archivo (`.html` o `.css`) para las tareas
de este documento.

---

## 🖼️ 1. Agregar una imagen promocional al inicio

Es el banner grande que rota en la portada (donde pusimos la imagen de tu
personaje).

**Pasos:**

1. Copia tu imagen dentro de la carpeta `images/promos/`
   (formatos recomendados: `.jpg`, `.png`, `.webp` — que no pesen más de 2-3 MB)
2. Abre `js/data.js` y busca la sección `2. IMÁGENES PROMOCIONALES DEL INICIO`
3. Copia un bloque completo, desde `{` hasta `},`, y pégalo justo antes del
   corchete `]` que cierra la lista `PROMOS`
4. Cambia estos datos:

```js
{
  imagen: "images/promos/mi-imagen-nueva.png",
  titulo: "Título llamativo",
  subtitulo: "Una frase corta explicando la promo.",
  boton_texto: "Ver rangos",
  boton_link: "rangos.html",
},
```

Puedes tener tantas imágenes como quieras — el banner rota solo cada pocos
segundos, y las personas también pueden pasar las flechas o los puntos.

> 💡 Usa imágenes en formato horizontal (panorámicas), como la que
> subiste — se ven mejor en el banner.

---

## 🏷️ 2. Poner un rango o kit EN DESCUENTO

Ve a la sección `4. RANGOS` o `5. KITS` en `js/data.js`.

Cada rango o kit tiene una línea `precio`. Para activar el descuento, agrega
(o descomenta) la línea `precio_anterior` con el precio viejo:

```js
{
  nombre: "VIP Élite",
  duracion: "Mensual",
  precio: "9.00",
  precio_anterior: "12.00",   // 👈 esta línea activa el descuento
  ...
}
```

Automáticamente aparecerá:
- Una etiqueta roja tipo **"-25% OFF"** en la tarjeta
- El precio anterior tachado junto al nuevo precio

**Para quitar el descuento:** borra la línea `precio_anterior` (o ponle `//`
delante para desactivarla sin borrarla).

---

## 📖 3. Agregar un artículo nuevo a la Wiki

Aquí está la parte más poderosa: **no necesitas crear ningún archivo HTML**.
Todo se genera automáticamente.

1. Abre `js/data.js` y busca la sección `8. ARTÍCULOS DE LA WIKI`
2. Copia un bloque de artículo completo (desde `{ slug: ...` hasta la `},`
   que lo cierra) y pégalo justo antes del `]` final de `WIKI_ARTICLES`
3. Cambia los datos:

```js
{
  slug: "eventos-de-temporada",          // sin espacios ni tildes
  categoria: "Eventos",
  titulo: "Eventos de temporada",
  resumen: "Descripción corta que aparece en la lista de la wiki.",
  secciones: [
    {
      id: "que-son",
      titulo: "¿Qué son los eventos de temporada?",
      bloques: [
        { tipo: "parrafo", texto: "Escribe aquí tu texto normal." },
      ],
    },
  ],
},
```

Guarda el archivo y el artículo aparecerá solo en `wiki/index.html`, en el
buscador, y en el pie de página — sin tocar nada más.

### Tipos de contenido que puedes usar dentro de "bloques"

**Texto normal:**
```js
{ tipo: "parrafo", texto: "Un párrafo normal de texto." }
```

**Lista con viñetas:**
```js
{ tipo: "lista", items: ["Primer punto", "Segundo punto", "Tercer punto"] }
```

**Cuadro de aviso destacado** (para tips o advertencias):
```js
{ tipo: "aviso", texto: "⚠️ Un mensaje importante que resalta del resto." }
```

**Tabla** (ideal para listas de comandos):
```js
{ tipo: "tabla", filas: [
    ["Encabezado 1", "Encabezado 2"],
    ["Dato de la fila 1", "Otro dato"],
    ["Dato de la fila 2", "Otro dato"],
] }
```
(la primera fila siempre se muestra como encabezado)

Puedes usar varios bloques y varias secciones dentro del mismo artículo, en
el orden que quieras. Cada sección con su propio `titulo` aparece también en
el menú lateral del artículo.

---

## 💬 4. Otras cosas que puedes editar igual de fácil

Todas están en `js/data.js`, mismo sistema de "copia el bloque, pégalo,
cambia el texto":

| Qué quieres cambiar          | Sección en data.js                  |
|-------------------------------|--------------------------------------|
| El Discord al que apunta todo | `1. DATOS BÁSICOS DEL SERVIDOR`      |
| La IP del servidor            | `1. DATOS BÁSICOS DEL SERVIDOR`      |
| Números de la franja de stats | `3. ESTADÍSTICAS`                    |
| Testimonios de jugadores      | `6. TESTIMONIOS`                     |
| Preguntas frecuentes          | `7. PREGUNTAS FRECUENTES (FAQ)`      |

---

## 🖼️ 5. Sobre las imágenes en general

- Imágenes del banner del inicio → carpeta `images/promos/`
- Logo del servidor → `images/logo.png` (reemplázalo por otro con el mismo
  nombre si quieres cambiarlo)
- Si vas a usar imágenes para artículos de la wiki en el futuro, puedes
  guardarlas en `images/wiki/`

**Consejo:** entre más liviana sea la imagen (menos MB), más rápido carga
tu sitio. Herramientas gratuitas como [squoosh.app](https://squoosh.app)
sirven para comprimir imágenes sin perder calidad visible.

---

## 🎨 6. Poner un ícono o imagen a cada rango/kit

Cada rango o kit puede mostrar un ícono prediseñado o una imagen tuya.

**Opción A — Ícono prediseñado** (rápido, no necesitas imágenes):
```js
icono: "corona",
```
Palabras disponibles: `corona`, `escudo`, `espada`, `cofre`, `gema`,
`estrella`, `rayo`, `fuego`, `hielo`, `luna`, `arbol`.

**Opción B — Tu propia imagen:**
1. Copia tu imagen en `images/rangos/` o `images/kits/`
2. Agrega la línea:
```js
imagen: "images/rangos/mi-icono.png",
```
Si usas `imagen`, esta reemplaza automáticamente al ícono.

---

## 🪟 7. La ventana de beneficios completos (modal)

Cada tarjeta de rango o kit tiene un botón **"Ver todos los beneficios"**.
Al hacer clic, se abre una ventana con el detalle completo organizado por
secciones, y un botón grande para comprar por Discord — así la tarjeta no
queda saturada de texto.

Para que un rango tenga ese detalle agrupado, usa `detalle_secciones` en
`js/data.js`:

```js
detalle_secciones: [
  {
    titulo: "Obtendrás",
    items: [
      "Prefijo [VIP] en el Discord.",
      "50 Homes disponibles /sethome",
    ],
  },
  {
    titulo: "Recompensa",
    items: [
      "$40,000.00 Denares",
      "20 escombros ancestrales",
    ],
  },
],
```

Puedes tener tantas secciones como quieras (Obtendrás, Beneficios,
Recompensa, Herramientas, lo que necesites), cada una con su propia lista.

**Si no agregas `detalle_secciones`:** el modal muestra automáticamente la
lista normal de `beneficios` — no es obligatorio usarlo, solo es útil
cuando un producto tiene MUCHO contenido, como los rangos.

---

## 🤝 8. Agregar un servidor aliado

En `js/data.js`, sección `ALIADOS`:

```js
{
  nombre: "Nombre del servidor aliado",
  // imagen: "images/aliados/su-logo.png",  👈 opcional
  descripcion: "Una frase corta sobre esa comunidad.",
  link: "https://discord.gg/su-invitación",
},
```

Si no pones `imagen`, se muestra un círculo con las iniciales del nombre.
Aparece automáticamente en la sección "Servidores aliados" del inicio.

---

## 👥 9. Agregar alguien al Staff

En `js/data.js`, sección `STAFF`:

```js
{
  nombre: "SuNombreDeUsuario",
  rol: "Moderador",
  icono: "escudo",             // o usa: imagen: "images/staff/foto.png"
  descripcion: "Una frase corta sobre su rol en el equipo.",
  discord: "usuario_discord",  // opcional, se muestra como @usuario_discord
},
```

Aparece automáticamente en `staff.html`.

---

## 🗂️ 10. Agregar una categoría de catálogo nueva (ej. "Cosméticos")

Ahora mismo tienes dos catálogos: **rangos** y **kits**. Si quieres una
categoría totalmente nueva (Cosméticos, Monedas, Mascotas, lo que sea),
sigue estos 3 pasos — no necesitas tocar CSS ni JS:

**Paso 1.** En `js/data.js`, crea tu lista copiando el estilo de `KITS`:
```js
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
```

**Paso 2.** Regístrala en `CATALOGOS` (está justo después de `KITS`):
```js
const CATALOGOS = {
  rangos: RANGOS,
  kits: KITS,
  cosmeticos: COSMETICOS,   // 👈 la agregas aquí
};
```

**Paso 3.** Crea la página: duplica `kits.html`, renómbrala (ej.
`cosmeticos.html`), y dentro cambia:
```html
<div class="grid" data-render="catalogo:kits"></div>
```
por:
```html
<div class="grid" data-render="catalogo:cosmeticos"></div>
```

¡Listo! Tu categoría nueva ya funciona con la misma tarjeta, mismo botón
de "Ver beneficios" y mismo botón de compra por Discord que rangos y kits.
Si quieres, agrega un enlace a esa página en la barra de navegación
(copiando cómo está hecho el enlace de "Kits" en cualquier archivo `.html`).

---

## 💬 11. Otras cosas que puedes editar igual de fácil

Todas están en `js/data.js`, mismo sistema de "copia el bloque, pégalo,
cambia el texto":

| Qué quieres cambiar          | Sección en data.js                  |
|-------------------------------|--------------------------------------|
| El Discord al que apunta todo | `1. DATOS BÁSICOS DEL SERVIDOR`      |
| La IP del servidor            | `1. DATOS BÁSICOS DEL SERVIDOR`      |
| Números de la franja de stats | `3. ESTADÍSTICAS`                    |
| Testimonios de jugadores      | `6. TESTIMONIOS`                     |
| Preguntas frecuentes          | `7. PREGUNTAS FRECUENTES (FAQ)`      |
| Servidores aliados            | `5.6. ALIADOS`                       |
| Equipo del servidor           | `5.7. STAFF`                         |

---

## 🖼️ 12. Sobre las imágenes en general

- Imágenes del banner del inicio → carpeta `images/promos/`
- Íconos/fotos de rangos → `images/rangos/`
- Íconos/fotos de kits → `images/kits/`
- Fotos del staff → `images/staff/`
- Logos de aliados → `images/aliados/`
- Logo del servidor → `images/logo.png` (reemplázalo por otro con el mismo
  nombre si quieres cambiarlo)

**Consejo:** entre más liviana sea la imagen (menos MB), más rápido carga
tu sitio. Herramientas gratuitas como [squoosh.app](https://squoosh.app)
sirven para comprimir imágenes sin perder calidad visible.

---

## ⚠️ Si algo se rompe

Casi siempre es por una coma de más, una coma de menos, o una comilla que
falta. Revisa el bloque que acabas de editar/agregar y compáralo con los
que ya funcionaban — la estructura `{ ... },` debe respetarse siempre.

Si quieres, puedes copiar el contenido completo de `js/data.js` y pedirle
ayuda a Claude para revisar qué está mal.

---

## 📂 Dónde subir tu sitio

Esta carpeta funciona en cualquier hosting de archivos estáticos:
GitHub Pages, Netlify, Vercel, o tu propio hosting con FTP. Solo sube la
carpeta completa tal cual — no necesita "instalación" ni base de datos.

---

## 📄 Página dedicada de un rango (ej. VIP Noble)

Algunos rangos tienen una **página completa** (no solo el modal).

- Archivo: `rangos/vip.html` (ruta `/rangos/vip.html`)
- **No aparece en el menú** de navegación
- Se abre al pulsar **Ver todos los beneficios** (o la tarjeta) del rango VIP en `rangos.html`

### Cómo crear otra página de rango (Élite, Premium…)

1. En `js/data.js`, en ese rango agrega:
```js
slug: "elite",
pagina: "rangos/elite.html",
pagina_detalle: { /* mismo formato que el VIP */ },
```
2. Copia `rangos/vip.html` → `rangos/elite.html`
3. Cambia `data-rango-page="vip"` por `data-rango-page="elite"`
4. Listo: la tarjeta del catálogo enlazará sola a esa página.
