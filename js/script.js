// ============================================================
// NAXOCKC — comportamiento del sitio
// Todo el contenido que se ve aquí viene de js/data.js
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Menú móvil ---------- */
  const toggle = document.querySelector(".menu-toggle");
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

  function buildCard(item, fallbackIcon, index) {
    const pid = slugId(item, index);
    window.NAXO_PRODUCTOS[pid] = item;

    const { nombre, duracion, tipo, precio, precio_anterior, destacado, desc, beneficios } = item;
    const card = document.createElement("article");
    card.className = "card" + (destacado ? " featured" : "");

    const tagLabel = duracion || tipo || "";
    const tieneDescuento = precio_anterior && parseFloat(precio_anterior) > parseFloat(precio);
    const descuentoPct = tieneDescuento
      ? Math.round(100 - (parseFloat(precio) / parseFloat(precio_anterior)) * 100)
      : 0;

    const etiqueta = tieneDescuento
      ? `<span class="card-tag discount">-${descuentoPct}% OFF</span>`
      : destacado
      ? `<span class="card-tag">Más popular</span>`
      : "";

    const precioHtml = tieneDescuento
      ? `<span class="price"><span class="old">$${precio_anterior}</span> $${precio} <small>USD${tagLabel ? " · " + tagLabel : ""}</small></span>`
      : `<span class="price">$${precio} <small>USD${tagLabel ? " · " + tagLabel : ""}</small></span>`;

    const beneficiosCortos = (beneficios || []).slice(0, 4);

    card.innerHTML = `
      ${etiqueta}
      <div class="card-icon">${iconOrImage(item, fallbackIcon)}</div>
      <h3>${nombre}</h3>
      <p class="desc">${desc || ""}</p>
      <ul class="perks">
        ${beneficiosCortos.map((b) => `<li>${ICONS.check}<span>${b}</span></li>`).join("")}
      </ul>
      <button type="button" class="card-more" data-product-id="${pid}">
        ${ICONS.info} Ver todos los beneficios
      </button>
      <div class="card-footer">
        ${precioHtml}
        <a class="card-cta" href="${DISCORD}" target="_blank" rel="noopener">Comprar</a>
      </div>
    `;

    // Listener directo en el botón (más fiable que solo delegación)
    const moreBtn = card.querySelector(".card-more");
    if (moreBtn) {
      moreBtn.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        openModal(item);
      });
    }
    return card;
  }

  /* ---------- Destacados ---------- */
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
  const ipBox = document.querySelector("[data-ip-box]");
  if (ipBox && typeof SERVER_IP !== "undefined") {
    const codeEl = ipBox.querySelector("code");
    const btn = ipBox.querySelector("button");
    codeEl.textContent = SERVER_IP;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(SERVER_IP);
        const original = btn.innerHTML;
        ipBox.classList.add("copied");
        btn.textContent = "¡Copiada!";
        setTimeout(() => {
          ipBox.classList.remove("copied");
          btn.innerHTML = original;
        }, 1800);
      } catch (e) {
        /* portapapeles no disponible: no bloquea la UI */
      }
    });
  }

  /* ---------- Stats ---------- */
  const statsBand = document.querySelector("[data-render='stats']");
  if (statsBand && typeof STATS !== "undefined") {
    STATS.forEach((s) => {
      const el = document.createElement("div");
      el.className = "stat";
      el.innerHTML = `<div class="n">${s.n}</div><div class="l">${s.l}</div>`;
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

  /* ---------- Header: sombra al hacer scroll ---------- */
  const header = document.querySelector(".site-header");
  if (header) {
    window.addEventListener("scroll", () => {
      header.style.boxShadow = window.scrollY > 8 ? "0 8px 30px rgba(0,0,0,.35)" : "none";
    });
  }
});
