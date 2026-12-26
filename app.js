// ============================================================
// YJSTUDIO — INTERACTIVIDAD DEL PORTAFOLIO 2026 (ABIERTO)
// ============================================================

(function () {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const CORNERS = `<i class="ps-corner tl"></i><i class="ps-corner tr"></i><i class="ps-corner bl"></i><i class="ps-corner br"></i>`;

  // ---------- Toast ----------
  let toastTimer;
  function showToast(msg) {
    const toast = $("#toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  // ---------- Navbar ----------
  const navbar = $("#navbar");
  const navToggle = $("#navToggle");
  const navLinks = $("#navLinks");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });

  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  $$("#navLinks a").forEach(a => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  // ---------- Services & Tools ----------
  $("#servicePills").innerHTML = SERVICES.map(s => `<span class="service-pill">${s}</span>`).join("");
  $("#toolsShowcase").innerHTML = TOOLS.map(t =>
    `<div class="tool-chip"><span class="tool-monogram">${t.badge}</span><span>${t.name}</span></div>`
  ).join("");

  // ---------- Lightbox ----------
  let currentLightboxList = [];
  let currentLightboxIdx = 0;

  const lightbox = $("#lightbox");
  const lbImg = $("#lightboxImg");
  const lbBrand = $("#lightboxBrand");
  const lbTitle = $("#lightboxTitle");
  const lbDesc = $("#lightboxDesc");
  const lbLogoWrap = $("#lightboxLogoWrap");
  const lbLogoImg = $("#lightboxLogoImg");

  function renderLightboxItem(item) {
    lbImg.src = item.file;
    lbImg.alt = item.title;
    lbBrand.textContent = item.brand || "";
    lbTitle.textContent = item.title || "";
    lbDesc.textContent = item.sub || item.format || "";
    if (item.logo) {
      lbLogoImg.src = item.logo;
      lbLogoImg.style.background = item.logoBg === "dark" ? "#0c0d12" : "#ffffff";
      lbLogoWrap.hidden = false;
    } else {
      lbLogoWrap.hidden = true;
    }
  }

  function openLightbox(list, index, triggerEl) {
    if (triggerEl) {
      $$(".work-card.is-selected").forEach(c => c.classList.remove("is-selected"));
      triggerEl.classList.add("is-selected");
    }
    currentLightboxList = list;
    currentLightboxIdx = index;
    renderLightboxItem(list[index]);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    $$(".work-card.is-selected").forEach(c => c.classList.remove("is-selected"));
  }

  function stepLightbox(dir) {
    if (!currentLightboxList.length) return;
    currentLightboxIdx = (currentLightboxIdx + dir + currentLightboxList.length) % currentLightboxList.length;
    renderLightboxItem(currentLightboxList[currentLightboxIdx]);
  }

  $("#lightboxClose").addEventListener("click", closeLightbox);
  $("#lightboxBackdrop").addEventListener("click", closeLightbox);
  $("#lightboxPrev").addEventListener("click", () => stepLightbox(-1));
  $("#lightboxNext").addEventListener("click", () => stepLightbox(1));

  document.addEventListener("keydown", e => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  // Helper to render any grid of work cards
  function mountWorksGrid(container, items) {
    container.innerHTML = items.map((w, i) => `
      <article class="work-card ${w.wide ? "work-card--wide" : ""}" data-idx="${i}">
        ${CORNERS}
        <div class="work-img-box">
          <img src="${w.file}" alt="${w.title}" loading="lazy" />
          <span class="work-badge">${w.format || w.brand}</span>
          ${w.logo ? `<div class="work-mini-logo ${w.logoBg === "dark" ? "work-mini-logo--dark" : ""}" title="Logo creado por YJstudio"><img src="${w.logo}" alt="Logo ${w.brand}" /></div>` : ""}
          <div class="work-meta">
            <span class="work-title">${w.title}</span>
            <span class="work-sub">${w.sub}</span>
          </div>
        </div>
      </article>
    `).join("");

    $$(".work-card", container).forEach(card => {
      card.addEventListener("click", () => {
        openLightbox(items, Number(card.dataset.idx), card);
      });
    });
  }

  // ---------- Marcas Destacadas: TODAS ABIERTAS ----------
  const brandJumpBar = $("#brandJumpBar");
  brandJumpBar.innerHTML = BRANDS.map(b => `
    <a href="#brand-${b.id}" class="brand-jump-pill">
      ${b.priority ? '<span class="priority-star">★</span>' : ""}
      <span>${b.name}</span>
    </a>
  `).join("");

  const brandsOpenStack = $("#brandsOpenStack");
  brandsOpenStack.innerHTML = BRANDS.map(brand => {
    const extObj = brand.extId ? EXTERNAL_LINKS.find(l => l.id === brand.extId) : null;
    const extButton = extObj && extObj.url
      ? `<a href="${extObj.url}" target="_blank" rel="noopener" class="brand-ext-link">${brand.extLabel} ↗</a>`
      : "";
    const logoHtml = brand.logo
      ? `<div class="brand-logo-badge ${brand.logoBg === "dark" ? "brand-logo-badge--dark" : ""}"><img src="${brand.logo}" alt="Logo ${brand.name}" /></div>`
      : "";

    return `
      <div class="brand-block ${brand.priority ? "brand-block--priority" : ""}" id="brand-${brand.id}">
        <div class="brand-panel-head">
          <div class="brand-head-left">
            ${logoHtml}
            <div>
              <h3 class="brand-panel-title">${brand.priority ? '<span style="color:#ffd166;font-size:0.75em;margin-right:6px;">★</span>' : ""}${brand.name}</h3>
              <p class="brand-handle">${brand.handle}</p>
              <p class="brand-panel-desc">${brand.desc}</p>
            </div>
          </div>
          ${extButton}
        </div>
        <div class="works-grid" id="grid-${brand.id}"></div>
      </div>
    `;
  }).join("");

  BRANDS.forEach(brand => {
    const list = brand.works.map(w => ({
      ...w,
      brand: brand.name,
      logo: brand.logo || null,
      logoBg: brand.logoBg || "light"
    }));
    mountWorksGrid($(`#grid-${brand.id}`), list);
  });

  // ---------- Secciones separadas y abiertas ----------
  mountWorksGrid($("#menusGrid"), MENUS_ITEMS);
  mountWorksGrid($("#ropaGrid"), ROPA_ITEMS);
  mountWorksGrid($("#avisosGrid"), AVISOS_ITEMS);
  mountWorksGrid($("#flyersGrid"), FLYERS_ITEMS);

  // ---------- Logotipos rediseñados ----------
  const logosGrid = $("#logosGrid");
  const bgSwitcher = $("#logoBgSwitcher");
  let currentLogoBgMode = "auto";

  function stageClass(logo) {
    if (currentLogoBgMode === "auto") return `logo-stage--${logo.autoBg || "light"}`;
    return `logo-stage--${currentLogoBgMode}`;
  }

  function renderLogos() {
    const lbLogos = LOGOS.map(l => ({
      file: l.file,
      brand: "LOGOTIPO ORIGINAL · YJSTUDIO",
      title: l.name,
      sub: l.matched ? `${l.category} · ${l.matchedNote}` : l.category
    }));

    logosGrid.innerHTML = LOGOS.map((l, i) => `
      <article class="logo-showcase-card" data-idx="${i}">
        ${CORNERS}
        <div class="logo-top-meta">
          <span class="logo-num">${String(i + 1).padStart(2, "0")} / LOGO</span>
          ${l.matched ? `<span class="logo-matched-pill">En piezas</span>` : ""}
        </div>
        <div class="logo-stage ${stageClass(l)}">
          <img src="${l.file}" alt="Logo ${l.name}" loading="lazy" />
        </div>
        <div class="logo-card-foot">
          <span class="logo-name">${l.name}</span>
          <span class="logo-cat">${l.category}</span>
        </div>
      </article>
    `).join("");

    $$(".logo-showcase-card", logosGrid).forEach(card => {
      card.addEventListener("click", () => openLightbox(lbLogos, Number(card.dataset.idx)));
    });
  }

  $$("button", bgSwitcher).forEach(btn => {
    btn.addEventListener("click", () => {
      $$("button", bgSwitcher).forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentLogoBgMode = btn.dataset.bg;
      renderLogos();
    });
  });
  renderLogos();

  // ---------- Proyectos Web & IA ----------
  $("#externalLinksList").innerHTML = EXTERNAL_LINKS.map(link => `
    <a href="${link.url}" target="_blank" rel="noopener" class="ext-link-card">
      <div>
        <div class="ext-link-title">${link.brand} · <span style="color:#3da0ff">${link.type}</span></div>
        <div class="ext-link-sub">${link.note}</div>
      </div>
      <span class="ext-link-status">Abrir ↗</span>
    </a>
  `).join("");

  // ---------- Copiar ----------
  $$("[data-copy]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copiado: ${value}`);
      } catch {
        showToast(`Copia manual: ${value}`);
      }
    });
  });
})();
