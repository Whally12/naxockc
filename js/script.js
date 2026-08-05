// ============================================================
// NAXOCKC — comportamiento del sitio
// Todo el contenido que se ve aquí viene de js/data.js
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Menú móvil ---------- */
  const toggle = document.querySelector(".menu-toggle");

  /* ============================================================
     NAVEGACIÓN GLOBAL (Tienda dropdown + links)
     ============================================================ */
  function getBasePrefix() {
    let path = location.pathname || "";
    while (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
    if (path.indexOf("/rangos/") >= 0) return "../";
    if (path.indexOf("/kits/") >= 0) return "../";
    if (path.indexOf("/wiki/") >= 0) return "../";
    return "";
  }

  function renderGlobalNav() {
    const nav = document.querySelector(".nav-links");
    if (!nav) return;
    const base = getBasePrefix();
    const path = location.pathname.replace(/\\/g, "/");
    let file = path.split("/").filter(Boolean).pop() || "";
    file = file.replace(/\.html$/i, "");
    if (file === "index" || file === "") file = "inicio";

    const cats = (typeof TIENDA_CATEGORIAS !== "undefined" ? TIENDA_CATEGORIAS : [
      { id: "rangos", nombre: "Rangos", href: "rangos.html" },
      { id: "kits", nombre: "Kits", href: "kits.html" },
      { id: "llaves", nombre: "Llaves", href: "llaves.html" },
      { id: "gemas", nombre: "Gemas", href: "gemas.html" },
      { id: "cosmeticos", nombre: "Cosméticos", href: "cosmeticos.html" },
      { id: "otros", nombre: "Otros", href: "otros.html" },
    ]);

    const isStore = cats.some((c) => file === String(c.href).replace(/\.html$/i, ""));
    const dropItems = cats.map((c) => {
      const active = file === String(c.href).replace(/\.html$/i, "") ? ' class="active"' : "";
      return `<a href="${base}${c.href}"${active}>${c.nombre}</a>`;
    }).join("");

    const disc = (typeof DISCORD_URL !== "undefined" ? DISCORD_URL : "https://discord.com/invite/xyCjghxMJR");

    const isInfo = ["calculadora", "como-comprar", "aliados"].some((h) => location.hash.replace("#","") === h);

    nav.innerHTML = `
      <a href="${base}inicio"${file === "inicio" || file === "" ? ' class="active"' : ""}>Inicio</a>
      <div class="nav-dropdown${isStore ? " is-active" : ""}" data-drop="tienda">
        <button type="button" class="nav-drop-btn" aria-expanded="false" aria-haspopup="true">Tienda</button>
        <div class="nav-drop-menu" role="menu">${dropItems}</div>
      </div>
      <div class="nav-dropdown${isInfo ? " is-active" : ""}" data-drop="info">
        <button type="button" class="nav-drop-btn" aria-expanded="false" aria-haspopup="true">Información</button>
        <div class="nav-drop-menu" role="menu">
          <a href="${base}inicio#calculadora">Calculadora de compra</a>
          <a href="${base}inicio#como-comprar">Cómo comprar</a>
          <a href="${base}inicio#aliados">Servidores aliados</a>
        </div>
      </div>
      <a href="${base}wiki"${path.includes("/wiki") ? ' class="active"' : ""}>Wiki</a>
      <a href="${base}staff"${file === "staff" ? ' class="active"' : ""}>Staff</a>
      <a class="btn-discord" data-discord-link href="${disc}" target="_blank" rel="noopener">Únete al Discord</a>
    `;

    nav.querySelectorAll(".nav-dropdown").forEach((dd) => {
      const btn = dd.querySelector(".nav-drop-btn");
      btn?.addEventListener("click", (e) => {
        e.stopPropagation();
        nav.querySelectorAll(".nav-dropdown").forEach((other) => {
          if (other !== dd) {
            other.classList.remove("open");
            other.querySelector(".nav-drop-btn")?.setAttribute("aria-expanded", "false");
          }
        });
        const open = dd.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
    document.addEventListener("click", () => {
      nav.querySelectorAll(".nav-dropdown").forEach((dd) => {
        dd.classList.remove("open");
        dd.querySelector(".nav-drop-btn")?.setAttribute("aria-expanded", "false");
      });
    });
  }
  renderGlobalNav();

  function renderGlobalFooter() {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const base = getBasePrefix();
    const disc = typeof DISCORD_URL !== "undefined" ? DISCORD_URL : "https://discord.com/invite/xyCjghxMJR";
    const cats = typeof TIENDA_CATEGORIAS !== "undefined" ? TIENDA_CATEGORIAS : [
      { nombre: "Rangos", href: "rangos.html" },
      { nombre: "Kits", href: "kits.html" },
      { nombre: "Cosméticos", href: "cosmeticos.html" },
      { nombre: "Otros", href: "otros.html" },
    ];
    const tiendaLinks = cats.map((c) =>
      `<li><a href="${base}${c.href}">${c.nombre}</a></li>`
    ).join("") + `<li><a href="${base}inicio#como-comprar">Cómo comprar</a></li>`;

    const com = (typeof FOOTER_COMUNIDAD !== "undefined" ? FOOTER_COMUNIDAD : []);
    const comLinks = com.map((item) => {
      let href = item.href || "#";
      if (item.internal) {
        href = base + href;
      }
      const ext = item.external && href && href !== "#"
        ? ' target="_blank" rel="noopener"'
        : "";
      const discAttr = (item.nombre || "").toLowerCase() === "discord" ? ' data-discord-link' : "";
      return `<li><a href="${href}"${ext}${discAttr}>${item.nombre}</a></li>`;
    }).join("");

    footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand">
            <img src="${base}images/logo.png" alt="Logo NAXOCKC">
            <span>NAXOCKC</span>
          </div>
          <p>Servidor independiente de Minecraft. No afiliado con Mojang AB, Microsoft ni Minecraft.</p>
        </div>
        <div>
          <h4>Tienda</h4>
          <ul class="links">${tiendaLinks}</ul>
        </div>
        <div>
          <h4>Comunidad</h4>
          <ul class="links">${comLinks}</ul>
        </div>
      </div>
      <div class="legal">
        <span>© 2025 NAXOCKC. Todos los derechos reservados.</span>
        <span>Las compras solo se realizan a través de nuestro Discord oficial.</span>
      </div>
    </div>`;
  }
  renderGlobalFooter();



  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(nav.classList.contains("open")));
    });
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => nav.classList.remove("open"))
    );
  }

  /* ---------- Discord ---------- */
  const DISCORD = (typeof DISCORD_URL !== "undefined" && DISCORD_URL)
    ? DISCORD_URL
    : "https://discord.com/invite/xyCjghxMJR";

  function wireDiscordLinks(root) {
    (root || document).querySelectorAll("[data-discord-link]").forEach((el) => {
      el.href = DISCORD;
      el.target = "_blank";
      el.rel = "noopener";
    });
  }
  wireDiscordLinks();

  /* ============================================================
     ÍCONOS
     ============================================================ */
  const ICONS = {
    corona: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 8l4 3 5-6 5 6 4-3-2 10H5L3 8z" stroke-linejoin="round"/></svg>`,
    escudo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3z" stroke-linejoin="round"/></svg>`,
    espada: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M14 3l7 7-8.5 8.5-7-7L14 3z" stroke-linejoin="round"/><path d="M5 19l2-2M3 21l2.5-2.5" stroke-linecap="round"/></svg>`,
    cofre: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="9" width="17" height="11" rx="1.4"/><path d="M3.5 13h17M12 9V6a3 3 0 0 1 6 0v3" stroke-linecap="round"/></svg>`,
    gema: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 3h12l4 6-10 12L2 9l4-6z" stroke-linejoin="round"/><path d="M2 9h20M9 3l3 6 3-6" stroke-linejoin="round"/></svg>`,
    estrella: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2l2.4 5.8L20 9l-4.6 3.8L16.8 19 12 15.6 7.2 19l1.4-6.2L4 9l5.6-1.2L12 2z" stroke-linejoin="round"/></svg>`,
    rayo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M13 2L4 14h7l-1 8 10-14h-7l1-6z" stroke-linejoin="round"/></svg>`,
    fuego: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3c2 4-2 5-1 9 3-1 5-4 5-7 3 3 4 6 4 9a8 8 0 1 1-16 0c0-4 3-7 8-11z" stroke-linejoin="round"/></svg>`,
    hielo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11" stroke-linecap="round"/><circle cx="12" cy="12" r="2.5"/></svg>`,
    luna: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M18 14.5A7.5 7.5 0 1 1 10.5 4 6 6 0 0 0 18 14.5z" stroke-linejoin="round"/></svg>`,
    arbol: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 22V12M8 22h8M12 12L6 8l6-6 6 6-6 4z" stroke-linejoin="round"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1" stroke-linecap="round"/></svg>`,
  };
  const DEFAULT_ICON = "estrella";

  function iconOrImage(item, fallback) {
    if (item && item.imagen) {
      return `<img src="${item.imagen}" alt="${item.nombre || ""}" style="width:100%;height:100%;object-fit:cover;border-radius:10px;">`;
    }
    return ICONS[(item && item.icono) || fallback] || ICONS[DEFAULT_ICON];
  }

  /* ============================================================
     MODAL — funciones globales para que funcionen también con onclick
     ============================================================ */
  let modalOverlay = document.querySelector(".modal-overlay");
  if (!modalOverlay) {
    modalOverlay = document.createElement("div");
    modalOverlay.className = "modal-overlay";
    modalOverlay.id = "naxo-modal";
    modalOverlay.innerHTML = `
      <div class="modal-box" role="dialog" aria-modal="true">
        <button type="button" class="modal-close" id="naxo-modal-close" aria-label="Cerrar">✕</button>
        <div class="modal-content" id="naxo-modal-content"></div>
      </div>
    `;
    document.body.appendChild(modalOverlay);
  }

  function closeModal() {
    modalOverlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  function openModal(item) {
    if (!item) {
      console.warn("[NAXOCKC] openModal sin producto");
      return;
    }
    const secciones = (item.detalle_secciones && item.detalle_secciones.length)
      ? item.detalle_secciones
      : [{ titulo: "Beneficios incluidos", items: item.beneficios || [] }];

    const precioHtml = item.precio
      ? `<div class="modal-price">$${item.precio} <span style="font-size:.7rem;color:var(--ink-dim);font-family:var(--f-body);">USD${item.duracion ? " · " + item.duracion : (item.tipo ? " · " + item.tipo : "")}</span></div>`
      : "";

    const seccionesHtml = secciones.map((s) => `
      <div class="modal-section">
        <h4>${s.titulo || "Beneficios"}</h4>
        <ul>${(s.items || []).map((i) => `<li>${ICONS.check}<span>${i}</span></li>`).join("")}</ul>
      </div>`).join("");

    const content = modalOverlay.querySelector(".modal-content") || document.getElementById("naxo-modal-content");
    content.innerHTML = `
      <div class="modal-head">
        ${item.apodo ? `<span class="apodo">${item.apodo}</span>` : ""}
        <h3>${item.nombre || ""}</h3>
        <p>${item.desc || ""}</p>
        ${precioHtml}
      </div>
      ${seccionesHtml}
      <div class="modal-footer">
        <span style="font-size:.8rem; color:var(--ink-dim);">Compra y soporte por Discord</span>
        <a class="btn-primary" href="${DISCORD}" target="_blank" rel="noopener">Comprar en Discord</a>
      </div>
    `;
    modalOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  // Exponer globalmente
  window.NAXO_PRODUCTOS = {};
  window.naxoOpenProduct = function (id) {
    const item = window.NAXO_PRODUCTOS[id];
    if (item) openModal(item);
    else console.warn("[NAXOCKC] producto no encontrado:", id);
  };
  window.naxoCloseModal = closeModal;
  window.naxoDiscord = function () {
    window.open(DISCORD, "_blank", "noopener");
  };

  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  const closeBtn = modalOverlay.querySelector(".modal-close");
  if (closeBtn) closeBtn.addEventListener("click", (e) => { e.preventDefault(); closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  /* ============================================================
     TARJETAS
     ============================================================ */
  function slugId(item, index) {
    if (item.id) return String(item.id);
    const base = (item.nombre || ("item-" + index)).toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    return base || ("item-" + index);
  }

  function resolveHref(pagina) {
    if (!pagina) return "";
    let href = String(pagina).replace(/\.html$/i, "");
    let path = location.pathname || "";
    while (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
    if (path.indexOf("/wiki/") >= 0) href = "../" + href;
    else if (path.indexOf("/rangos/") >= 0) {
      if (href.indexOf("rangos/") === 0) href = href.slice(7);
      else if (href.indexOf("kits/") === 0) href = "../kits/" + href.slice(5);
    } else if (path.indexOf("/kits/") >= 0) {
      if (href.indexOf("kits/") === 0) href = href.slice(5);
      else if (href.indexOf("rangos/") === 0) href = "../rangos/" + href.slice(7);
    }
    return href;
  }

  function assetPath(src) {
    if (!src) return src;
    let path = location.pathname || "";
    while (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
    const inSub = path.indexOf("/wiki/") >= 0 || path.indexOf("/rangos/") >= 0 || path.indexOf("/kits/") >= 0;
    if (inSub && src.indexOf("../") !== 0 && src.indexOf("http") !== 0 && src.indexOf("/") !== 0)
      return "../" + src;
    return src;
  }

  function buildCard(item, fallbackIcon, index) {
    const pid = slugId(item, index);
    window.NAXO_PRODUCTOS[pid] = item;

    const { nombre, duracion, tipo, precio, precio_anterior, destacado, desc } = item;
    const card = document.createElement("article");
    card.className = "product-card" + (destacado ? " featured" : "");

    const tagLabel = duracion || tipo || "";
    const tieneDescuento = precio_anterior && parseFloat(precio_anterior) > parseFloat(precio);
    const descuentoPct = tieneDescuento
      ? Math.round(100 - (parseFloat(precio) / parseFloat(precio_anterior)) * 100)
      : 0;

    const etiqueta = tieneDescuento
      ? `<span class="card-tag discount">-${descuentoPct}%</span>`
      : destacado
      ? `<span class="card-tag">Más popular</span>`
      : "";

    const precioNum = parseFloat(precio);
    const precioBlock = Number.isFinite(precioNum)
      ? `<div class="product-price">
           <span class="from">Desde</span>
           <div class="amount">
             ${tieneDescuento ? `<span class="old">$${precio_anterior}</span>` : ""}
             <strong>$${Number(precio).toFixed(2)}</strong>
             <small>USD</small>
           </div>
         </div>`
      : `<div class="product-price"><span class="from">${precio || "Próximamente"}</span></div>`;

    const tienePagina = item.pagina && String(item.pagina).trim();
    const paginaHref = resolveHref(tienePagina ? item.pagina : "");

    const shortDesc = (desc || "").trim();
    const imgSrc = item.imagen ? assetPath(item.imagen) : "";
    const media = imgSrc
      ? `<img src="${imgSrc}" alt="${nombre || ""}" loading="lazy" decoding="async">`
      : `<div class="product-icon-fallback">${iconOrImage(item, fallbackIcon)}</div>`;

    const cta = tienePagina
      ? `<a class="card-cta" href="${paginaHref}">Ver detalles</a>`
      : (Number.isFinite(precioNum)
          ? `<button type="button" class="card-cta" data-product-id="${pid}">Ver detalles</button>`
          : `<span class="card-cta is-disabled">Próximamente</span>`);

    card.innerHTML = `
      ${etiqueta}
      <div class="product-media">${media}</div>
      <div class="product-body">
        ${tagLabel ? `<span class="product-type">${tagLabel}</span>` : ""}
        <h3>${nombre || ""}</h3>
        <p class="desc">${shortDesc}</p>
        ${precioBlock}
        <div class="product-actions">${cta}</div>
      </div>
    `;

    const detailBtn = card.querySelector("button.card-cta[data-product-id]");
    if (detailBtn) {
      detailBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openModal(item);
      });
    }

    if (tienePagina) {
      card.style.cursor = "pointer";
      card.addEventListener("click", (e) => {
        if (e.target.closest("a,button")) return;
        location.href = paginaHref;
      });
    } else if (Number.isFinite(precioNum)) {
      card.style.cursor = "pointer";
      card.addEventListener("click", (e) => {
        if (e.target.closest("a,button")) return;
        openModal(item);
      });
    }

    return card;
  }

  const featuredGrid = document.querySelector("[data-render='destacados']");
  if (featuredGrid && typeof RANGOS !== "undefined" && typeof KITS !== "undefined") {
    const items = [
      [RANGOS[0], "escudo"],
      [KITS[KITS.length - 1], "cofre"],
      [RANGOS[RANGOS.length - 1], "corona"],
      [KITS[0], "cofre"],
    ];
    items.forEach(([item, icon], i) => item && featuredGrid.appendChild(buildCard(item, icon, i)));
  }

  /* ---------- Catálogos ---------- */
  if (typeof CATALOGOS !== "undefined") {
    document.querySelectorAll("[data-render^='catalogo:']").forEach((el) => {
      const key = el.getAttribute("data-render").split(":")[1];
      const items = CATALOGOS[key];
      if (!items) return;
      const fallback = key === "rangos" ? "corona" : key === "kits" ? "cofre" : DEFAULT_ICON;
      items.forEach((item, i) => el.appendChild(buildCard(item, fallback, i)));
    });
  } else {
    // Fallback si no existe CATALOGOS
    const rangosEl = document.querySelector("[data-render='rangos'], [data-render='catalogo:rangos']");
    if (rangosEl && typeof RANGOS !== "undefined") {
      RANGOS.forEach((item, i) => rangosEl.appendChild(buildCard(item, "corona", i)));
    }
    const kitsEl = document.querySelector("[data-render='kits'], [data-render='catalogo:kits']");
    if (kitsEl && typeof KITS !== "undefined") {
      KITS.forEach((item, i) => kitsEl.appendChild(buildCard(item, "cofre", i)));
    }
  }

  wireDiscordLinks();

  /* ============================================================
     BANNER DE IMÁGENES PROMOCIONALES (carrusel)
     ============================================================ */
  const promoRoot = document.querySelector("[data-render='promos']");
  if (promoRoot && typeof PROMOS !== "undefined" && PROMOS.length) {
    let current = 0;
    let timer = null;

    promoRoot.innerHTML = `
      <div class="promo-track"></div>
      ${PROMOS.length > 1 ? `<button class="promo-arrow prev" aria-label="Anterior">‹</button><button class="promo-arrow next" aria-label="Siguiente">›</button><div class="promo-dots"></div>` : ""}
    `;
    const track = promoRoot.querySelector(".promo-track");
    const dotsWrap = promoRoot.querySelector(".promo-dots");

    PROMOS.forEach((p, i) => {
      const slide = document.createElement("div");
      slide.className = "promo-slide";
      slide.innerHTML = `
        <img src="${p.imagen}" alt="${p.titulo}" loading="${i === 0 ? "eager" : "lazy"}">
        <div class="promo-overlay">
          <span class="eyebrow" style="justify-content:flex-start;">Promoción</span>
          <h2>${p.titulo}</h2>
          <p>${p.subtitulo || ""}</p>
          ${p.boton_texto ? `<a class="btn-primary" href="${p.boton_link || "#"}">${p.boton_texto}</a>` : ""}
        </div>
      `;
      track.appendChild(slide);

      if (dotsWrap) {
        const dot = document.createElement("button");
        dot.setAttribute("aria-label", "Ir a la imagen " + (i + 1));
        dot.addEventListener("click", () => goTo(i));
        dotsWrap.appendChild(dot);
      }
    });

    function goTo(i) {
      current = (i + PROMOS.length) % PROMOS.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      if (dotsWrap) [...dotsWrap.children].forEach((d, idx) => d.classList.toggle("active", idx === current));
      resetTimer();
    }
    function resetTimer() {
      clearInterval(timer);
      timer = setInterval(() => goTo(current + 1), 6000);
    }

    const prevBtn = promoRoot.querySelector(".prev");
    const nextBtn = promoRoot.querySelector(".next");
    if (prevBtn) prevBtn.addEventListener("click", () => goTo(current - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => goTo(current + 1));
    promoRoot.addEventListener("mouseenter", () => clearInterval(timer));
    promoRoot.addEventListener("mouseleave", resetTimer);

    goTo(0);
    if (PROMOS.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      resetTimer();
    }
  }

  /* ---------- IP del servidor copiable ---------- */
  /* IP boxes (Java + Bedrock) */
  document.querySelectorAll("[data-ip-box]").forEach((ipBox) => {
    const type = ipBox.getAttribute("data-ip-type") || "java";
    const codeEl = ipBox.querySelector("code");
    const btn = ipBox.querySelector("button");
    let value = typeof SERVER_IP !== "undefined" ? SERVER_IP : "naxockc.uk";
    if (type === "bedrock") {
      const host = (typeof BEDROCK_IP !== "undefined" ? BEDROCK_IP : "naxockc").toLowerCase();
      const port = typeof BEDROCK_PORT !== "undefined" ? BEDROCK_PORT : "19999";
      value = (host + ":" + port).toLowerCase();
      if (codeEl) codeEl.textContent = value;
    } else {
      value = String(value).toLowerCase();
      if (codeEl) codeEl.textContent = value;
    }
    btn?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(value);
        const original = btn.innerHTML;
        ipBox.classList.add("copied");
        btn.textContent = "¡Copiada!";
        setTimeout(() => {
          ipBox.classList.remove("copied");
          btn.innerHTML = original;
        }, 1800);
      } catch (e) {}
    });
  });

  /* Meta pills */
  const meta = document.querySelector("[data-server-meta]");
  if (meta) {
    const ver = typeof SERVER_VERSION !== "undefined" ? SERVER_VERSION : "1.21.6";
    const plats = typeof SERVER_PLATFORMS !== "undefined" ? SERVER_PLATFORMS : "Java y Bedrock · Premium y No Premium";
    meta.innerHTML = `
      <span class="pill">Versión ${ver}</span>
      <span class="pill">Java &amp; Bedrock</span>
      <span class="pill">Premium y No Premium</span>
    `;
  }

  /* ---------- Stats ---------- */
  const statsBand = document.querySelector("[data-render='stats']");
  if (statsBand && typeof STATS !== "undefined") {
    statsBand.classList.add("stats-band", "stats-band--info");
    STATS.forEach((s) => {
      const el = document.createElement("div");
      el.className = "stat info-stat";
      const title = s.label || s.l || "";
      const value = s.valor || s.n || "";
      const ico = (typeof ICONS !== "undefined" && s.icono && ICONS[s.icono]) ? ICONS[s.icono] : "";
      el.innerHTML = `
        <div class="stat-ico">${ico}</div>
        <div class="n">${title}</div>
        <div class="l">${value}</div>
      `;
      statsBand.appendChild(el);
    });
  }

  /* ---------- Testimonios ---------- */
  const testiGrid = document.querySelector("[data-render='testimonios']");
  if (testiGrid && typeof TESTIMONIOS !== "undefined") {
    TESTIMONIOS.forEach((t) => {
      const initials = t.nombre.slice(0, 2).toUpperCase();
      const el = document.createElement("div");
      el.className = "testimonial";
      el.innerHTML = `
        <div class="stars">★★★★★</div>
        <p class="quote">"${t.texto}"</p>
        <div class="who">
          <div class="avatar">${initials}</div>
          <div><span>${t.nombre}</span><small>${t.detalle}</small></div>
        </div>
      `;
      testiGrid.appendChild(el);
    });
  }

  /* ---------- FAQ acordeón ---------- */
  const faqList = document.querySelector("[data-render='faq']");
  if (faqList && typeof FAQ !== "undefined") {
    FAQ.forEach((item) => {
      const el = document.createElement("div");
      el.className = "faq-item";
      el.innerHTML = `
        <button class="faq-q" aria-expanded="false">
          <span>${item.q}</span>
          <span class="plus">+</span>
        </button>
        <div class="faq-a"><p>${item.a}</p></div>
      `;
      faqList.appendChild(el);
    });
    faqList.addEventListener("click", (e) => {
      const q = e.target.closest(".faq-q");
      if (!q) return;
      const item = q.closest(".faq-item");
      const isOpen = item.classList.contains("open");
      faqList.querySelectorAll(".faq-item").forEach((i) => {
        i.classList.remove("open");
        i.querySelector(".faq-q").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        q.setAttribute("aria-expanded", "true");
      }
    });
  }

  /* ============================================================
     ALIADOS
     ============================================================ */
  const aliadosGrid = document.querySelector("[data-render='aliados']");
  if (aliadosGrid && typeof ALIADOS !== "undefined") {
    ALIADOS.forEach((a) => {
      const initials = a.nombre.slice(0, 2).toUpperCase();
      const el = document.createElement("div");
      el.className = "aliado-card";
      el.innerHTML = `
        <div class="aliado-logo">${a.imagen ? `<img src="${a.imagen}" alt="${a.nombre}">` : initials}</div>
        <h3>${a.nombre}</h3>
        <p>${a.descripcion || ""}</p>
        ${a.link ? `<a href="${a.link}" target="_blank" rel="noopener">Visitar →</a>` : ""}
      `;
      aliadosGrid.appendChild(el);
    });
  }

  /* ============================================================
     STAFF
     ============================================================ */
  const staffGrid = document.querySelector("[data-render='staff']");
  if (staffGrid && typeof STAFF !== "undefined") {
    STAFF.forEach((s) => {
      const initials = s.nombre.slice(0, 2).toUpperCase();
      const avatarInner = s.imagen
        ? `<img src="${s.imagen}" alt="${s.nombre}">`
        : s.icono
        ? ICONS[s.icono] || ICONS[DEFAULT_ICON]
        : initials;
      const el = document.createElement("div");
      el.className = "staff-card";
      el.innerHTML = `
        <div class="staff-avatar">${avatarInner}</div>
        <h3>${s.nombre}</h3>
        <span class="staff-role">${s.rol}</span>
        <p class="bio">${s.descripcion || ""}</p>
        ${s.discord ? `<span class="staff-discord">💬 @${s.discord}</span>` : ""}
      `;
      staffGrid.appendChild(el);
    });
  }

  /* ============================================================
     WIKI — hub con buscador
     ============================================================ */
  const wikiGrid = document.querySelector("[data-render='wiki-hub']");
  if (wikiGrid && typeof WIKI_ARTICLES !== "undefined") {
    function renderWiki(list) {
      wikiGrid.innerHTML = "";
      if (!list.length) {
        wikiGrid.innerHTML = `<p style="color:var(--ink-dim); grid-column:1/-1; text-align:center;">No se encontraron artículos.</p>`;
        return;
      }
      list.forEach((a) => {
        const el = document.createElement("a");
        el.className = "wiki-card";
        el.href = `articulo.html?a=${encodeURIComponent(a.slug)}`;
        el.innerHTML = `
          <span class="cat">${a.categoria}</span>
          <h3>${a.titulo}</h3>
          <p>${a.resumen}</p>
          <span class="read">Leer artículo →</span>
        `;
        wikiGrid.appendChild(el);
      });
    }
    renderWiki(WIKI_ARTICLES);

    const searchInput = document.querySelector("[data-wiki-search]");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        const q = searchInput.value.trim().toLowerCase();
        const filtered = WIKI_ARTICLES.filter(
          (a) =>
            a.titulo.toLowerCase().includes(q) ||
            a.resumen.toLowerCase().includes(q) ||
            a.categoria.toLowerCase().includes(q)
        );
        renderWiki(filtered);
      });
    }
  }

  /* ---------- Footer: lista de artículos de wiki (auto) ---------- */
  const footerWikiLinks = document.querySelector("[data-footer-wiki-links]");
  if (footerWikiLinks && typeof WIKI_ARTICLES !== "undefined") {
    const isInWikiFolder = location.pathname.includes("/wiki/");
    const base = isInWikiFolder ? "articulo.html?a=" : "wiki/articulo.html?a=";
    WIKI_ARTICLES.forEach((a) => {
      const li = document.createElement("li");
      li.innerHTML = `<a href="${base}${encodeURIComponent(a.slug)}">${a.titulo}</a>`;
      footerWikiLinks.appendChild(li);
    });
  }

  /* ============================================================
     WIKI — renderizado de un artículo individual (articulo.html)
     ============================================================ */
  const articleRoot = document.querySelector("[data-wiki-article-root]");
  if (articleRoot && typeof WIKI_ARTICLES !== "undefined") {
    const params = new URLSearchParams(location.search);
    const slug = params.get("a");
    const article = WIKI_ARTICLES.find((a) => a.slug === slug) || WIKI_ARTICLES[0];

    if (!article) {
      articleRoot.innerHTML = `<p style="color:var(--ink-dim);">No se encontró este artículo. <a href="index.html" style="color:var(--ice-300);">Volver a la wiki</a>.</p>`;
    } else {
      document.title = article.titulo + " — Wiki NAXOCKC";
      const titleTag = document.querySelector("[data-page-title]");
      if (titleTag) titleTag.textContent = article.titulo + " — Wiki NAXOCKC";

      function renderBloque(b) {
        if (b.tipo === "parrafo") return `<p>${b.texto}</p>`;
        if (b.tipo === "lista") return `<ul>${b.items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
        if (b.tipo === "aviso") return `<div class="callout">${b.texto}</div>`;
        if (b.tipo === "tabla") {
          const [head, ...rows] = b.filas;
          return `
            <table class="cmd-table">
              <tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr>
              ${rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<td><code>${c}</code></td>` : `<td>${c}</td>`)).join("")}</tr>`).join("")}
            </table>
          `;
        }
        return "";
      }

      const tocHtml = article.secciones
        .map((s, i) => `<a href="#${s.id}"${i === 0 ? ' class="active"' : ""}>${s.titulo}</a>`)
        .join("");

      const bodyHtml = article.secciones
        .map((s) => `<h2 id="${s.id}">${s.titulo}</h2>${s.bloques.map(renderBloque).join("")}`)
        .join("");

      const otherArticles = WIKI_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

      articleRoot.innerHTML = `
        <div class="breadcrumb">
          <a href="index.html">Wiki</a><span class="sep">/</span><span>${article.titulo}</span>
        </div>
        <div class="wiki-layout">
          <aside class="wiki-toc">${tocHtml}</aside>
          <article class="wiki-article">
            <span class="eyebrow">${article.categoria}</span>
            <h1 style="margin-top:.7rem;">${article.titulo}</h1>
            <p style="margin-top:1rem; color:var(--ink-dim);">${article.resumen}</p>
            ${bodyHtml}
            ${
              otherArticles.length
                ? `<div class="hero-cta" style="margin-top:1.5rem;">
                    ${otherArticles.map((a) => `<a class="btn-ghost" href="articulo.html?a=${encodeURIComponent(a.slug)}">${a.titulo}</a>`).join("")}
                   </div>`
                : ""
            }
          </article>
        </div>
      `;

      wireDiscordLinks();

      const tocLinks = document.querySelectorAll(".wiki-toc a");
      const sections = [...tocLinks].map((l) => document.querySelector(l.getAttribute("href")));
      const onScroll = () => {
        let curr = sections[0];
        sections.forEach((s) => {
          if (s && window.scrollY >= s.offsetTop - 130) curr = s;
        });
        tocLinks.forEach((l) => l.classList.remove("active"));
        const match = [...tocLinks].find((l) => l.getAttribute("href") === "#" + curr?.id);
        if (match) match.classList.add("active");
      };
      window.addEventListener("scroll", onScroll);
      onScroll();
    }
  }



  /* ============================================================
     REDES SOCIALES + ROL NOTIFICACIONES
     ============================================================ */
  document.querySelectorAll("[data-render='socials']").forEach((socialsGrid) => {
    if (typeof SOCIALS === "undefined") return;
    socialsGrid.innerHTML = "";
    SOCIALS.forEach((s) => {
      const a = document.createElement("a");
      a.className = "social-link";
      a.href = s.href || "#";
      a.textContent = s.nombre;
      if (s.href && s.href !== "#") {
        a.target = "_blank";
        a.rel = "noopener";
      }
      socialsGrid.appendChild(a);
    });
  });

  const notifyBox = document.querySelector("[data-notify-role]");
  if (notifyBox && typeof DISCORD_NOTIFY_ROLE !== "undefined") {
    const code = notifyBox.querySelector("[data-notify-code]");
    const btn = notifyBox.querySelector("[data-notify-copy]");
    const display = "||" + DISCORD_NOTIFY_ROLE + "||";
    if (code) code.textContent = display;
    btn?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(display);
        const prev = btn.textContent;
        btn.textContent = "¡Copiado!";
        setTimeout(() => { btn.textContent = prev; }, 1600);
      } catch (_) {}
    });
  }

  /* ============================================================
     CALCULADORA DE COMPRA
     ============================================================ */
  const calcRoot = document.querySelector("[data-calc]");
  if (calcRoot) {
    const nickIn = calcRoot.querySelector("[data-calc-nick]");
    const productSel = calcRoot.querySelector("[data-calc-product]");
    const qtyIn = calcRoot.querySelector("[data-calc-qty]");
    const cartEl = calcRoot.querySelector("[data-calc-cart]");
    const codeIn = calcRoot.querySelector("[data-calc-code]");
    const codeMsg = calcRoot.querySelector("[data-calc-code-msg]");
    const addBtn = calcRoot.querySelector("[data-calc-add]");
    const applyBtn = calcRoot.querySelector("[data-calc-apply]");
    const submitBtn = calcRoot.querySelector("[data-calc-submit]");

    const sumNick = calcRoot.querySelector("[data-sum-nick]");
    const sumItems = calcRoot.querySelector("[data-sum-items]");
    const sumSub = calcRoot.querySelector("[data-sum-sub]");
    const sumDisc = calcRoot.querySelector("[data-sum-disc]");
    const sumTotal = calcRoot.querySelector("[data-sum-total]");

    const catalog = [];
    const pushItems = (arr, cat) => {
      if (!arr) return;
      arr.forEach((it) => {
        const price = parseFloat(it.precio);
        if (!Number.isFinite(price)) return;
        catalog.push({
          id: (it.slug || it.id || it.nombre) + "::" + cat,
          nombre: it.nombre + (it.apodo ? " · " + it.apodo : ""),
          precio: price,
          categoria: cat,
        });
      });
    };
    if (typeof RANGOS !== "undefined") pushItems(RANGOS, "Rangos");
    if (typeof KITS !== "undefined") pushItems(KITS, "Kits");
    if (typeof LLAVES !== "undefined") pushItems(LLAVES, "Llaves");
    if (typeof GEMAS !== "undefined") pushItems(GEMAS, "Gemas");
    if (typeof COSMETICOS !== "undefined") pushItems(COSMETICOS, "Cosméticos");
    if (typeof OTROS !== "undefined") pushItems(OTROS, "Otros");

    // fill select
    const groups = {};
    catalog.forEach((p) => {
      if (!groups[p.categoria]) groups[p.categoria] = [];
      groups[p.categoria].push(p);
    });
    Object.keys(groups).forEach((cat) => {
      const og = document.createElement("optgroup");
      og.label = cat;
      groups[cat].forEach((p) => {
        const opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = `${p.nombre} — $${p.precio.toFixed(2)}`;
        og.appendChild(opt);
      });
      productSel.appendChild(og);
    });

    const state = { items: [], code: null, percent: 0 };

    const money = (n) => "$" + n.toFixed(2) + " USD";

    const renderCart = () => {
      if (!state.items.length) {
        cartEl.innerHTML = '<p class="calc-empty">Aún no hay productos en el carrito.</p>';
        return;
      }
      cartEl.innerHTML = state.items.map((it, idx) => `
        <div class="calc-line">
          <div class="calc-line-info">
            <strong>${it.nombre}</strong>
            <span>${it.categoria} · $${it.precio.toFixed(2)} × ${it.qty}</span>
          </div>
          <div class="calc-line-right">
            <span>$${(it.precio * it.qty).toFixed(2)}</span>
            <button type="button" data-calc-remove="${idx}" aria-label="Quitar">×</button>
          </div>
        </div>
      `).join("");
    };

    const compute = () => {
      const sub = state.items.reduce((a, it) => a + it.precio * it.qty, 0);
      const disc = sub * (state.percent / 100);
      const total = Math.max(0, sub - disc);
      return { sub, disc, total };
    };

    const renderSummary = () => {
      const nick = (nickIn.value || "").trim() || "—";
      const { sub, disc, total } = compute();
      sumNick.textContent = nick;
      if (!state.items.length) {
        sumItems.textContent = "Ninguno";
      } else {
        sumItems.innerHTML = state.items.map((it) =>
          `${it.nombre} ×${it.qty}`
        ).join("<br>");
      }
      sumSub.textContent = money(sub);
      if (state.percent > 0) {
        sumDisc.textContent = `−${money(disc)} (${state.percent}% · ${state.code})`;
      } else {
        sumDisc.textContent = "—";
      }
      sumTotal.textContent = money(total);
    };

    const refresh = () => { renderCart(); renderSummary(); };

    addBtn?.addEventListener("click", () => {
      const id = productSel.value;
      if (!id) return;
      const prod = catalog.find((p) => p.id === id);
      if (!prod) return;
      const qty = Math.max(1, Math.min(99, parseInt(qtyIn.value, 10) || 1));
      const existing = state.items.find((i) => i.id === id);
      if (existing) existing.qty += qty;
      else state.items.push({ ...prod, qty });
      qtyIn.value = 1;
      productSel.value = "";
      refresh();
    });

    cartEl?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-calc-remove]");
      if (!btn) return;
      const idx = parseInt(btn.getAttribute("data-calc-remove"), 10);
      state.items.splice(idx, 1);
      refresh();
    });

    const applyCode = () => {
      const raw = (codeIn.value || "").trim().toUpperCase();
      const map = typeof DISCOUNT_CODES !== "undefined" ? DISCOUNT_CODES : {};
      if (!raw) {
        state.code = null; state.percent = 0;
        codeMsg.hidden = true;
        refresh();
        return;
      }
      if (map[raw] != null) {
        state.code = raw;
        state.percent = Number(map[raw]) || 0;
        codeMsg.hidden = false;
        codeMsg.className = "calc-code-msg ok";
        codeMsg.textContent = "Código aplicado correctamente.";
      } else {
        state.code = null; state.percent = 0;
        codeMsg.hidden = false;
        codeMsg.className = "calc-code-msg err";
        codeMsg.textContent = "Código inválido.";
      }
      refresh();
    };
    applyBtn?.addEventListener("click", applyCode);
    codeIn?.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); applyCode(); } });
    nickIn?.addEventListener("input", renderSummary);
    submitBtn?.addEventListener("click", () => { applyCode(); refresh(); calcRoot.classList.add("calc-pulse"); setTimeout(() => calcRoot.classList.remove("calc-pulse"), 600); });
    refresh();
  }


  /* ============================================================
     PÁGINA DE DETALLE DE RANGO (data-rango-page="vip")
     ============================================================ */
  const rangoPageSlug = document.querySelector("[data-rango-page]")?.getAttribute("data-rango-page");
  const rangoRoot = document.querySelector("[data-rango-root]");
  if (rangoPageSlug && rangoRoot) {
    const pool = []
      .concat(typeof RANGOS !== "undefined" ? RANGOS : [])
      .concat(typeof KITS !== "undefined" ? KITS : []);
    const rank = pool.find((r) => r.slug === rangoPageSlug)
      || pool.find((r) => (r.nombre || "").toLowerCase() === rangoPageSlug);
    const d = rank && (rank.pagina_detalle || null);

    if (!rank || !d) {
      rangoRoot.innerHTML = `<div class="container"><p style="color:var(--ink-dim);padding:2rem 0;">No se encontró este rango. <a href="../rangos.html" style="color:var(--ice-300);">Volver a rangos</a></p></div>`;
    } else {
      document.title = (d.titulo_hero || rank.nombre) + " — NAXOCKC";

      const obtendras = (d.obtendras || []).map((o) => `
        <div class="rank-tile">
          <div class="tile-icon">✦</div>
          <h3>${o.titulo}</h3>
          <p>${o.desc || ""}</p>
        </div>`).join("");

      const comandos = (d.comandos || []).map((c) => `
        <div class="rank-tile">
          <div class="cmd">${c.cmd}</div>
          <h3>${c.nombre}</h3>
          <p>${c.desc || ""}</p>
        </div>`).join("");

      const recompensas = (d.recompensa || []).map((r) => `
        <div class="rank-reward">
          <div class="ri">${r.icon || "🎁"}</div>
          <span>${r.item}</span>
        </div>`).join("");

      const recompensas10 = (d.recompensa_10d || []).map((r) => `
        <div class="rank-reward">
          <div class="ri">${r.icon || "🔁"}</div>
          <span>${r.item}</span>
        </div>`).join("");

      const herramientas = (d.herramientas || []).map((h) => `
        <div class="tool-card">
          <div class="tool-head">
            <div class="tool-emoji">${h.icon || "⚒️"}</div>
            <div>
              <h3>${h.nombre}</h3>
              <div class="lvl">Nivel ${h.nivel || ""}</div>
            </div>
          </div>
          <ul>${(h.enchants || []).map((e) => `<li>${e}</li>`).join("")}</ul>
        </div>`).join("");

      const armadura = (d.armadura || []).map((h) => `
        <div class="tool-card">
          <div class="tool-head">
            <div class="tool-emoji">${h.icon || "🛡️"}</div>
            <div>
              <h3>${h.nombre}</h3>
              <div class="lvl">Nivel ${h.nivel || ""}</div>
            </div>
          </div>
          <ul>${(h.enchants || []).map((e) => `<li>${e}</li>`).join("")}</ul>
        </div>`).join("");

      rangoRoot.innerHTML = `
        <section class="rank-hero">
          <div class="container rank-hero-inner">
            <div>
              <a class="rank-back" href="${(rank.pagina || '').startsWith('kits/') ? '../kits.html' : '../rangos.html'}">← Volver al catálogo</a>
              <h1>${d.titulo_hero || rank.nombre}</h1>
              <div class="rank-sub">${d.subtitulo_hero || rank.apodo || ""}</div>
              ${d.badge ? `<span class="rank-badge">${d.badge}</span>` : ""}
            </div>
            <div class="rank-price-card">
              <div class="coin">🪙</div>
              <div class="amount">${d.precio_label || (rank.precio + " USD")}</div>
              <a class="btn-primary" href="${DISCORD}" target="_blank" rel="noopener">Comprar ahora</a>
            </div>
          </div>
        </section>

        <section class="rank-section" style="padding-top:0;">
          <div class="container">
            <div class="rank-desc-card">
              <h2>${d.descripcion_titulo || rank.nombre}</h2>
              <p>${d.descripcion || rank.desc || ""}</p>
            </div>
          </div>
        </section>

        ${obtendras ? `
        <section class="rank-section">
          <div class="container">
            <div class="section-head">
              <span class="eyebrow">Incluido</span>
              <h2>Obtendrás</h2>
            </div>
            <div class="rank-grid">${obtendras}</div>
          </div>
        </section>` : ""}

        ${comandos ? `
        <section class="rank-section">
          <div class="container">
            <div class="section-head">
              <span class="eyebrow">Comandos</span>
              <h2>Beneficios incluidos</h2>
            </div>
            <div class="rank-grid">${comandos}</div>
          </div>
        </section>` : ""}

        ${recompensas ? `
        <section class="rank-section">
          <div class="container">
            <div class="section-head">
              <span class="eyebrow">Al comprar</span>
              <h2>Recompensa inicial</h2>
            </div>
            <div class="rank-reward-grid">${recompensas}</div>
          </div>
        </section>` : ""}

        ${recompensas10 ? `
        <section class="rank-section">
          <div class="container">
            <div class="section-head">
              <span class="eyebrow">Recurrente</span>
              <h2>Recompensa cada 10 días</h2>
              <div class="rank-timer" style="margin-top:1rem;">⏱ Disponible cada 10 días</div>
            </div>
            <div class="rank-reward-grid">${recompensas10}</div>
          </div>
        </section>` : ""}

        ${herramientas ? `
        <section class="rank-section">
          <div class="container">
            <div class="section-head">
              <span class="eyebrow">Equipo</span>
              <h2>Herramientas nivel ${(d.herramientas[0] && d.herramientas[0].nivel) || ""}</h2>
            </div>
            <div class="tool-grid">${herramientas}</div>
          </div>
        </section>` : ""}

        ${armadura ? `
        <section class="rank-section">
          <div class="container">
            <div class="section-head">
              <span class="eyebrow">Equipo</span>
              <h2>Armadura nivel ${(d.armadura[0] && d.armadura[0].nivel) || (d.herramientas[0] && d.herramientas[0].nivel) || ""}</h2>
            </div>
            <div class="tool-grid">${armadura}</div>
          </div>
        </section>` : ""}

        <section class="rank-section">
          <div class="container">
            <div class="cta-final">
              <span class="eyebrow">¿Listo?</span>
              <h2>Consigue ${d.titulo_hero || rank.nombre}</h2>
              <p>Abre un ticket en Discord y el staff te entrega tu compra en minutos.</p>
              <div class="hero-cta">
                <a class="btn-primary" href="${DISCORD}" target="_blank" rel="noopener">Comprar en Discord</a>
                <a class="btn-ghost" href="${(rank.pagina || '').startsWith('kits/') ? '../kits.html' : '../rangos.html'}">Ver catálogo</a>
              </div>
            </div>
          </div>
        </section>
      `;
      wireDiscordLinks(rangoRoot);
    }
  }

  /* ---------- Header: sombra al hacer scroll ---------- */
  const header = document.querySelector(".site-header");
  if (header) {
    window.addEventListener("scroll", () => {
      header.style.boxShadow = window.scrollY > 8 ? "0 8px 30px rgba(0,0,0,.35)" : "none";
    });
  }
});
