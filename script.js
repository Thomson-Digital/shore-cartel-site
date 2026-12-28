const CONFIG = {
  HERO_VIDEO_SRC: "",
  HERO_IMAGE_SRC: ""
};

/* Verified catalog: titles, prices, colorways, specs, cutout paths, and Etsy listing URLs. */
const PIECES = [
  {
    id: "beach-path",
    slot: "top",
    group: "tops",
    index: "01",
    title: "Beach Path Hoodie",
    category: "Layers",
    colorway: "Denim",
    blank: "Comfort Colors garment-dyed pullover",
    price: "$69.99–$79.99",
    min: 69.99,
    max: 79.99,
    copy: "The off-season. The crowds disappear. The ocean stays. Beach fence path graphic across the back, with a chest print.",
    sizes: "S–3XL",
    detail: "Chest + back",
    url: "https://www.etsy.com/listing/4638951493",
    img: "assets/product-beach-path-hoodie.jpg",
    rackImg: "assets/cutouts/cutout-beach-path-hoodie.png",
    mirrorImg: "assets/cutouts/cutout-beach-path-hoodie.png",
    hangStyle: "coat-hanger",
    alt: "Beach Path Hoodie in Denim, back print of a beach fence path, worn facing the ocean"
  },
  {
    id: "standard-tee",
    slot: "top",
    group: "tops",
    index: "02",
    title: "Cartel Standard Tee",
    category: "Tees",
    colorway: "Cream",
    blank: "Shaka Wear max heavyweight tee",
    price: "$42.99–$49.99",
    min: 42.99,
    max: 49.99,
    copy: "Small Shore Cartel logo on the chest. CARTEL printed across the back.",
    sizes: "S–3XL",
    detail: "Chest + back",
    url: "https://www.etsy.com/listing/4639271706",
    img: "assets/product-cartel-standard-tee.jpg",
    rackImg: "assets/cutouts/cutout-standard-tee.png",
    mirrorImg: "assets/cutouts/cutout-standard-tee.png",
    hangStyle: "coat-hanger",
    alt: "Cartel Standard Tee in Cream, front with small Shore Cartel chest logo"
  },
  {
    id: "white-hoodie",
    slot: "top",
    group: "tops",
    index: "03",
    title: "White Signature Hoodie",
    category: "Layers",
    colorway: "White",
    blank: "Cotton Heritage hoodie",
    price: "$59.99",
    min: 59.99,
    max: 59.99,
    copy: "Navy Shore Cartel signature logo on the left chest. Back is plain.",
    sizes: "XS–4XL",
    detail: "Chest logo",
    url: "https://www.etsy.com/listing/4641254889",
    img: "assets/product-white-signature-hoodie.jpg",
    rackImg: "assets/cutouts/cutout-white-hoodie.png",
    mirrorImg: "assets/cutouts/cutout-white-hoodie.png",
    hangStyle: "coat-hanger",
    alt: "White Signature Hoodie with navy Shore Cartel chest logo"
  },
  {
    id: "script-joggers",
    slot: "bottom",
    group: "bottoms",
    index: "04",
    title: "Shore Script Joggers",
    category: "Bottoms",
    colorway: "Pigment Slate Blue",
    blank: "fleece sweatpants",
    price: "$64.99–$69.99",
    min: 64.99,
    max: 69.99,
    copy: "Clean clothes. Dirty habits. Shore Cartel logo printed high on the left leg.",
    sizes: "XS–2XL",
    detail: "High left leg",
    url: "https://www.etsy.com/listing/4639754605",
    img: "assets/product-shore-script-joggers.jpg",
    rackImg: "assets/cutouts/cutout-script-joggers.png",
    mirrorImg: "assets/cutouts/cutout-script-joggers.png",
    hangStyle: "clip-bar",
    alt: "Shore Script Joggers in pigment Slate Blue with Shore Cartel logo on the upper left leg"
  },
  {
    id: "signature-cap",
    slot: "headwear",
    group: "headwear",
    index: "05",
    title: "Signature Two-Tone Cap",
    category: "Headwear",
    colorway: "Natural & Midnight",
    blank: "embroidered hat",
    price: "$34.99",
    min: 34.99,
    max: 34.99,
    copy: "Windows down. Radio off. Cream crown, navy brim, Shore Cartel logo embroidered on the front.",
    sizes: "One size",
    detail: "Embroidery",
    url: "https://www.etsy.com/listing/4639061604",
    img: "assets/product-signature-cap.jpg",
    rackImg: "assets/cutouts/cutout-twotone-cap.png",
    mirrorImg: "assets/cutouts/cutout-twotone-cap.png",
    hangStyle: "hat-hook",
    alt: "Signature Two-Tone Cap with natural cream crown, midnight navy brim, and embroidered Shore Cartel logo"
  },
  {
    id: "sea-pine",
    slot: "bottom",
    group: "bottoms",
    index: "06",
    title: "Sea Pine Green Pocket Leggings",
    category: "Activewear",
    colorway: "Sea Pine Green",
    blank: "pocket leggings",
    price: "$64.99",
    min: 64.99,
    max: 64.99,
    copy: "Solid Sea Pine Green with black stitching and the white Shore Cartel mark on the rear waistband.",
    sizes: "2XS–6XL",
    detail: "Side pocket",
    url: "https://www.etsy.com/listing/4645159304",
    img: "assets/product-sea-pine-leggings.jpg",
    rackImg: "assets/cutouts/cutout-sea-pine-leggings.png",
    mirrorImg: "assets/cutouts/cutout-sea-pine-leggings.png",
    hangStyle: "clip-bar",
    alt: "Sea Pine Green Pocket Leggings with white Shore Cartel mark on the rear waistband"
  }
];

const SLOT_ORDER = ["top", "bottom", "headwear"]; // #fit=top,bottom,cap
const SLOT_LABELS = { headwear: "Headwear", top: "Top / Hoodie", bottom: "Bottom" };
const MOOD_LABELS = { daylight: "Daylight", golden: "Golden Hour", midnight: "Midnight" };

const PRESETS = {
  "dawn-walk": { name: "Dawn Walk", fit: { top: "standard-tee", bottom: "sea-pine", headwear: "signature-cap" } },
  "salt-air": { name: "Salt Air Standard", fit: { top: "white-hoodie", bottom: "script-joggers", headwear: "signature-cap" } },
  "dusk-layers": { name: "Dusk Layers", fit: { top: "beach-path", bottom: "script-joggers", headwear: "signature-cap" } },
  "low-tide": { name: "Low Tide", fit: { top: "beach-path", bottom: "sea-pine", headwear: "signature-cap" } }
};
const DEFAULT_PRESET = "salt-air";

const byId = (id) => PIECES.find((p) => p.id === id);
const slotPieces = (slot) => PIECES.filter((p) => p.slot === slot);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- HERO MEDIA DROP-IN ---------- */
(function heroMedia() {
  const media = document.getElementById("hero-media");
  if (!media) return;
  if (CONFIG.HERO_VIDEO_SRC) {
    const video = document.createElement("video");
    video.className = "hero-video";
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    if (CONFIG.HERO_IMAGE_SRC) video.poster = CONFIG.HERO_IMAGE_SRC;
    const source = document.createElement("source");
    source.src = CONFIG.HERO_VIDEO_SRC;
    source.type = "video/mp4";
    video.appendChild(source);
    media.appendChild(video);
  } else if (CONFIG.HERO_IMAGE_SRC) {
    const img = document.createElement("img");
    img.className = "hero-photo";
    img.alt = "";
    img.src = CONFIG.HERO_IMAGE_SRC;
    media.appendChild(img);
  }
})();

/* ---------- NAVIGATION ---------- */
(function nav() {
  const toggle = document.getElementById("menu-toggle");
  const mobile = document.getElementById("mobile-nav");
  if (!toggle || !mobile) return;
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobile.hidden = !open;
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  mobile.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") setOpen(false);
  });
})();

/* ---------- TOAST ---------- */
let toastTimer;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2200);
}

/* ---------- HANGER SVGs ---------- */
function hangerSvg(style) {
  if (style === "coat-hanger") {
    return `
      <svg class="hanger-svg hanger-coat" viewBox="0 0 220 82" aria-hidden="true">
        <defs>
          <linearGradient id="chromeHook" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f3f6f9"/>
            <stop offset="50%" stop-color="#9aa7b4"/>
            <stop offset="100%" stop-color="#4e5a66"/>
          </linearGradient>
          <linearGradient id="walnutShoulder" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#5c4636"/>
            <stop offset="55%" stop-color="#3a2a1f"/>
            <stop offset="100%" stop-color="#221811"/>
          </linearGradient>
        </defs>
        <path d="M110 3 C110 3 121 3 121 13 C121 21 110 23 110 31 L110 41" fill="none" stroke="url(#chromeHook)" stroke-width="3.6" stroke-linecap="round"/>
        <circle cx="110" cy="42" r="4" fill="#c7d1da"/>
        <path d="M110 42 C82 44 46 57 18 71 C14 73 15 79 21 79 L44 79 C64 68 88 57 110 55 C132 57 156 68 176 79 L199 79 C205 79 206 73 202 71 C174 57 138 44 110 42 Z" fill="url(#walnutShoulder)" stroke="rgba(255,255,255,0.14)" stroke-width="0.9"/>
      </svg>`;
  }
  if (style === "clip-bar") {
    return `
      <svg class="hanger-svg hanger-bar" viewBox="0 0 200 76" aria-hidden="true">
        <path d="M100 3 C100 3 111 3 111 13 C111 21 100 23 100 31 L100 45" fill="none" stroke="#c9d3dc" stroke-width="3.4" stroke-linecap="round"/>
        <rect x="28" y="45" width="144" height="7" rx="3.5" fill="#3b2b20" stroke="rgba(255,255,255,0.16)" stroke-width="0.8"/>
        <rect x="48" y="43" width="13" height="27" rx="2.5" fill="#b7c3ce" stroke="#47535f" stroke-width="1"/>
        <rect x="139" y="43" width="13" height="27" rx="2.5" fill="#b7c3ce" stroke="#47535f" stroke-width="1"/>
        <rect x="50" y="64" width="9" height="6" rx="1" fill="#232c36"/>
        <rect x="141" y="64" width="9" height="6" rx="1" fill="#232c36"/>
      </svg>`;
  }
  /* minimalist brushed-steel hat hook / peg */
  return `
    <svg class="hanger-svg hanger-hook" viewBox="0 0 200 76" aria-hidden="true">
      <defs>
        <linearGradient id="steelPeg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#eef2f6"/>
          <stop offset="42%" stop-color="#b9c4ce"/>
          <stop offset="100%" stop-color="#5a6773"/>
        </linearGradient>
        <linearGradient id="steelCollar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f5f8fb"/>
          <stop offset="50%" stop-color="#aeb9c4"/>
          <stop offset="100%" stop-color="#4e5b67"/>
        </linearGradient>
      </defs>
      <rect x="91" y="0" width="18" height="16" rx="3" fill="url(#steelCollar)"/>
      <rect x="96.5" y="14" width="7" height="58" rx="3.5" fill="url(#steelPeg)"/>
      <path d="M100 68 C100 78 104 82 112 82 C119 82 122 78 121 73" fill="none" stroke="url(#steelPeg)" stroke-width="7" stroke-linecap="round"/>
      <circle cx="121" cy="71" r="4.4" fill="#dbe3ea" stroke="#5b6874" stroke-width="0.8"/>
    </svg>`;
}

/* ---------- STATE ---------- */
const state = {
  filter: "all",
  activeIdx: 1, // start centered on Cartel Standard Tee (clean studio cutout)
  fit: { ...PRESETS[DEFAULT_PRESET].fit },
  mood: "daylight",
  drawerId: null
};

function filteredPieces() {
  if (state.filter === "all") return PIECES;
  return PIECES.filter((p) => p.group === state.filter);
}

/* ---------- 3D BOUTIQUE CLOTHES RACK ---------- */
const rackTrack = document.getElementById("rack-track");
const rackStage = document.getElementById("rack-stage");
const rackCounter = document.getElementById("rack-counter");
const rackDots = document.getElementById("rack-dots");

function renderRackItems() {
  const list = filteredPieces();
  if (state.activeIdx >= list.length) state.activeIdx = 0;

  rackTrack.innerHTML = list.map((p, i) => {
    const isEquipped = Object.values(state.fit).includes(p.id);
    const bodyMarkup = `<div class="cutout-wrap cutout-${p.id}">
           <img src="${p.rackImg}" alt="${p.alt}" loading="eager" draggable="false" />
         </div>`;

    return `
      <article class="rack-item hang-${p.hangStyle}" data-idx="${i}" data-id="${p.id}">
        <div class="hanger-assembly">
          ${hangerSvg(p.hangStyle)}
          <span class="hanger-badge mono" ${isEquipped ? "" : "hidden"}>In Mirror</span>
        </div>
        <button type="button" class="garment-trigger" data-idx="${i}" data-id="${p.id}" aria-label="${p.title}, ${p.colorway}, ${p.price}">
          ${bodyMarkup}
        </button>
      </article>`;
  }).join("");

  rackDots.innerHTML = list.map((p, i) => `
    <button type="button" class="rack-dot" data-dot="${i}" aria-label="Focus ${p.title}"></button>
  `).join("");

  rackTrack.querySelectorAll(".garment-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.idx);
      if (idx !== state.activeIdx) {
        state.activeIdx = idx;
        updateRackPositions(true);
      } else {
        openDrawer(btn.dataset.id);
      }
    });
  });

  rackDots.querySelectorAll(".rack-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      state.activeIdx = Number(dot.dataset.dot);
      updateRackPositions(true);
    });
  });

  updateRackPositions(false);
}

function updateRackPositions(swayCenter) {
  const list = filteredPieces();
  const items = rackTrack.querySelectorAll(".rack-item");
  const isMobile = window.innerWidth < 720;
  const step1 = isMobile ? 195 : 272;
  const step2 = isMobile ? 340 : 490;
  const step3 = isMobile ? 460 : 660;

  items.forEach((el, i) => {
    const offset = i - state.activeIdx;
    const abs = Math.abs(offset);
    const sign = offset < 0 ? -1 : 1;

    let tx = 0, ry = 0, sc = 1, op = 1, br = 1, zi = 20, pe = "auto";
    if (abs === 0) {
      tx = 0; ry = 0; sc = 1; op = 1; br = 1; zi = 20;
    } else if (abs === 1) {
      tx = sign * step1; ry = -sign * 28; sc = isMobile ? 0.78 : 0.82; op = 0.76; br = 0.74; zi = 12;
    } else if (abs === 2) {
      tx = sign * step2; ry = -sign * 36; sc = isMobile ? 0.62 : 0.68; op = isMobile ? 0.25 : 0.4; br = 0.56; zi = 6;
    } else {
      tx = sign * step3; ry = -sign * 42; sc = 0.54; op = 0; br = 0.4; zi = 1; pe = "none";
    }

    el.style.transform = `translateX(${tx}px) perspective(1200px) rotateY(${ry}deg) scale(${sc})`;
    el.style.opacity = String(op);
    el.style.filter = abs === 0 ? "none" : `brightness(${br})`;
    el.style.zIndex = String(zi);
    el.style.pointerEvents = pe;
    el.classList.toggle("is-center", abs === 0);

    if (abs === 0 && swayCenter && !reduceMotion) {
      el.classList.remove("is-swaying");
      void el.offsetWidth;
      el.classList.add("is-swaying");
    }
  });

  rackDots.querySelectorAll(".rack-dot").forEach((dot, i) => {
    dot.classList.toggle("is-active", i === state.activeIdx);
    dot.setAttribute("aria-current", i === state.activeIdx ? "true" : "false");
  });

  const active = list[state.activeIdx];
  if (active) {
    rackCounter.textContent = `0${state.activeIdx + 1} / 0${list.length}`;
    updatePlaque(active);
  }
}

function updatePlaque(piece) {
  document.getElementById("plaque-index").textContent = piece.index;
  document.getElementById("plaque-cat").textContent = piece.category;
  document.getElementById("plaque-blank").textContent = piece.blank;
  document.getElementById("plaque-title").textContent = piece.title;
  document.getElementById("plaque-colorway").textContent = piece.colorway;
  document.getElementById("plaque-price").textContent = piece.price;
  document.getElementById("plaque-etsy").href = piece.url;

  const equipped = state.fit[piece.slot] === piece.id;
  const tryBtn = document.getElementById("plaque-tryon");
  tryBtn.innerHTML = equipped
    ? `In Mirror <span aria-hidden="true">&#10003;</span>`
    : `Try On <span aria-hidden="true">&#8599;</span>`;
  tryBtn.setAttribute("aria-pressed", String(equipped));
}

function stepRack(dir) {
  const list = filteredPieces();
  if (list.length <= 1) return;
  state.activeIdx = (state.activeIdx + dir + list.length) % list.length;
  updateRackPositions(true);
}

document.getElementById("rail-prev").addEventListener("click", () => stepRack(-1));
document.getElementById("rail-next").addEventListener("click", () => stepRack(1));

/* Filter pills */
document.querySelectorAll(".filter-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".filter-pill").forEach((p) => {
      const on = p === pill;
      p.classList.toggle("is-active", on);
      p.setAttribute("aria-selected", String(on));
    });
    state.filter = pill.dataset.filter;
    state.activeIdx = 0;
    renderRackItems();
  });
});

/* Plaque actions */
document.getElementById("plaque-tryon").addEventListener("click", () => {
  const active = filteredPieces()[state.activeIdx];
  if (!active) return;
  equipPiece(active.id, { scrollToMirror: true });
});

document.getElementById("plaque-inspect").addEventListener("click", () => {
  const active = filteredPieces()[state.activeIdx];
  if (active) openDrawer(active.id);
});

/* Drag / swipe on rack stage */
(function rackDrag() {
  let startX = null;
  let pointerId = null;

  rackStage.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button.rail-nav")) return;
    startX = e.clientX;
    pointerId = e.pointerId;
  });

  rackStage.addEventListener("pointerup", (e) => {
    if (startX === null || e.pointerId !== pointerId) return;
    const dx = e.clientX - startX;
    startX = null;
    pointerId = null;
    if (Math.abs(dx) > 42) {
      stepRack(dx < 0 ? 1 : -1);
    }
  });

  rackStage.addEventListener("pointercancel", () => {
    startX = null;
    pointerId = null;
  });

  window.addEventListener("keydown", (e) => {
    if (state.drawerId) return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const rect = rackStage.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.85 && rect.bottom > window.innerHeight * 0.15;
    if (!inView && document.activeElement !== rackStage) return;
    e.preventDefault();
    stepRack(e.key === "ArrowRight" ? 1 : -1);
  });
})();

window.addEventListener("resize", () => updateRackPositions(false));

/* ---------- VIRTUAL FITTING ROOM ---------- */
function formatMoney(n) {
  return "$" + n.toFixed(2);
}

function activePresetKey() {
  for (const [key, preset] of Object.entries(PRESETS)) {
    if (SLOT_ORDER.every((s) => state.fit[s] === preset.fit[s])) return key;
  }
  return null;
}

function renderMirrorZone(slot, animate) {
  const stage = document.getElementById(`zone-stage-${slot}`);
  const piece = byId(state.fit[slot]);
  if (!stage || !piece) return;

  const markup = `<img class="mirror-cutout mirror-cutout-${piece.id}" src="${piece.mirrorImg}" alt="${piece.alt}" />`;

  stage.innerHTML = markup;
  stage.setAttribute("aria-label", `Inspect ${piece.title}`);

  if (animate && !reduceMotion) {
    stage.classList.remove("is-swapping");
    void stage.offsetWidth;
    stage.classList.add("is-swapping");
  }
}

function renderFittingRoom(changedSlots = []) {
  const slots = changedSlots.length ? changedSlots : ["headwear", "top", "bottom"];
  slots.forEach((s) => renderMirrorZone(s, changedSlots.length > 0));

  /* Preset buttons + mirror etch name */
  const presetKey = activePresetKey();
  document.getElementById("mirror-look-name").textContent = presetKey ? PRESETS[presetKey].name : "Custom Look";
  document.querySelectorAll(".preset-btn").forEach((btn) => {
    const on = btn.dataset.preset === presetKey;
    btn.classList.toggle("is-active", on);
    btn.setAttribute("aria-pressed", String(on));
  });

  /* Outfit Receipt */
  const listEl = document.getElementById("fit-list");
  let minTotal = 0;
  let maxTotal = 0;
  const orderForReceipt = ["headwear", "top", "bottom"];

  listEl.innerHTML = orderForReceipt.map((slot) => {
    const p = byId(state.fit[slot]);
    minTotal += p.min;
    maxTotal += p.max;
    return `
      <li class="receipt-item">
        <button type="button" class="receipt-thumb" data-inspect="${p.id}" aria-label="Inspect ${p.title}">
          <img src="${p.rackImg}" alt="" />
        </button>
        <div class="receipt-info">
          <span class="mono receipt-slot">${SLOT_LABELS[slot]}</span>
          <button type="button" class="receipt-name" data-inspect="${p.id}">${p.title}</button>
          <span class="receipt-color">${p.colorway}</span>
        </div>
        <div class="receipt-right">
          <span class="mono receipt-price">${p.price}</span>
          <a class="mono receipt-link" href="${p.url}" target="_blank" rel="noopener noreferrer">Shop on Etsy &#8599;</a>
        </div>
      </li>`;
  }).join("");

  listEl.querySelectorAll("[data-inspect]").forEach((el) => {
    el.addEventListener("click", () => openDrawer(el.dataset.inspect));
  });

  const totalText = Math.abs(maxTotal - minTotal) < 0.005
    ? formatMoney(minTotal)
    : `${formatMoney(minTotal)}–${formatMoney(maxTotal)}`;
  document.getElementById("look-total").textContent = totalText;

  /* Sync rack badges + plaque */
  rackTrack.querySelectorAll(".rack-item").forEach((el) => {
    const badge = el.querySelector(".hanger-badge");
    if (badge) badge.hidden = !Object.values(state.fit).includes(el.dataset.id);
  });
  const active = filteredPieces()[state.activeIdx];
  if (active) updatePlaque(active);

  /* Sync drawer button if open */
  if (state.drawerId) syncDrawerEquip(state.drawerId);

  /* Sync URL hash without jumping scroll */
  const hashVal = `#fit=${SLOT_ORDER.map((s) => state.fit[s]).join(",")}`;
  if (window.location.hash !== hashVal) {
    history.replaceState(null, "", hashVal);
  }
}

function equipPiece(id, opts = {}) {
  const piece = byId(id);
  if (!piece) return;
  state.fit[piece.slot] = piece.id;
  renderFittingRoom([piece.slot]);
  showToast(`${piece.title} equipped in mirror`);

  if (opts.scrollToMirror) {
    const mirror = document.getElementById("fitting-room");
    if (mirror) {
      mirror.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      const arch = document.getElementById("arch-mirror");
      if (arch && !reduceMotion) {
        arch.classList.remove("is-highlighted");
        void arch.offsetWidth;
        arch.classList.add("is-highlighted");
      }
    }
  }
}

/* Mirror quick-swap arrows */
document.querySelectorAll(".zone-arrow").forEach((btn) => {
  btn.addEventListener("click", () => {
    const slot = btn.dataset.swap;
    const dir = Number(btn.dataset.dir);
    const pool = slotPieces(slot);
    if (pool.length <= 1) {
      renderMirrorZone(slot, true);
      showToast(`${pool[0].title} — only headwear in featured edit`);
      return;
    }
    const cur = pool.findIndex((p) => p.id === state.fit[slot]);
    const next = pool[(cur + dir + pool.length) % pool.length];
    state.fit[slot] = next.id;
    renderFittingRoom([slot]);
  });
});

/* Click garment in mirror -> inspect */
document.querySelectorAll("[data-slot-inspect]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const slot = btn.dataset.slotInspect;
    if (state.fit[slot]) openDrawer(state.fit[slot]);
  });
});

/* Lighting mood switcher */
document.querySelectorAll(".mood-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    const mood = pill.dataset.mood;
    state.mood = mood;
    const section = document.getElementById("fitting-room");
    section.dataset.mood = mood;
    document.getElementById("mirror-mood-name").textContent = MOOD_LABELS[mood];
    document.querySelectorAll(".mood-pill").forEach((p) => {
      const on = p === pill;
      p.classList.toggle("is-active", on);
      p.setAttribute("aria-pressed", String(on));
    });
  });
});

/* Curated presets */
document.querySelectorAll(".preset-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const preset = PRESETS[btn.dataset.preset];
    if (!preset) return;
    state.fit = { ...preset.fit };
    renderFittingRoom(["headwear", "top", "bottom"]);
    showToast(`Loaded ${preset.name}`);
  });
});

/* Shuffle look */
document.getElementById("shuffle-fit").addEventListener("click", () => {
  const tops = slotPieces("top");
  const bottoms = slotPieces("bottom");
  let nextTop = state.fit.top;
  let nextBottom = state.fit.bottom;
  for (let tries = 0; tries < 8; tries++) {
    nextTop = tops[Math.floor(Math.random() * tops.length)].id;
    nextBottom = bottoms[Math.floor(Math.random() * bottoms.length)].id;
    if (nextTop !== state.fit.top || nextBottom !== state.fit.bottom) break;
  }
  state.fit.top = nextTop;
  state.fit.bottom = nextBottom;
  renderFittingRoom(["top", "bottom"]);
  showToast("Shuffled look in mirror");
});

/* Copy fit link */
document.getElementById("copy-fit").addEventListener("click", async () => {
  const url = `${window.location.origin}${window.location.pathname}#fit=${SLOT_ORDER.map((s) => state.fit[s]).join(",")}`;
  const statusEl = document.getElementById("copy-status");
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(url);
    }
    statusEl.textContent = "Fit link copied to clipboard";
    showToast("Fit link copied");
  } catch {
    statusEl.textContent = url;
    showToast("Link ready in URL bar");
  }
  setTimeout(() => { statusEl.textContent = ""; }, 3000);
});

/* Restore #fit= hash on load */
function restoreFromHash() {
  const m = window.location.hash.match(/^#fit=([a-z0-9,-]+)$/i);
  if (!m) return;
  const parts = m[1].split(",");
  if (parts.length !== 3) return;
  SLOT_ORDER.forEach((slot, i) => {
    const candidate = byId(parts[i]);
    if (candidate && candidate.slot === slot) state.fit[slot] = candidate.id;
  });
}

/* ---------- GARMENT SPEC DRAWER ---------- */
const drawer = document.getElementById("drawer");
const backdrop = document.getElementById("drawer-backdrop");
let lastFocused = null;

function syncDrawerEquip(id) {
  const p = byId(id);
  const btn = document.getElementById("drawer-equip");
  if (!p || !btn) return;
  const equipped = state.fit[p.slot] === p.id;
  btn.textContent = equipped ? "Equipped in Fitting Room ✓" : "Try On in Fitting Room";
  btn.setAttribute("aria-pressed", String(equipped));
}

function openDrawer(id) {
  const p = byId(id);
  if (!p) return;
  lastFocused = document.activeElement;
  state.drawerId = p.id;

  document.getElementById("drawer-index").textContent = `Garment Spec · ${p.index}`;
  const img = document.getElementById("drawer-img");
  img.src = p.img;
  img.alt = p.alt;
  document.getElementById("drawer-cat").textContent = p.category;
  document.getElementById("drawer-price").textContent = p.price;
  document.getElementById("drawer-title").textContent = p.title;
  document.getElementById("drawer-color").textContent = `${p.colorway} · ${p.blank}`;
  document.getElementById("drawer-copy").textContent = p.copy;
  document.getElementById("drawer-sizes").textContent = p.sizes;
  document.getElementById("drawer-detail").textContent = p.detail;
  document.getElementById("drawer-colorway").textContent = p.colorway;
  document.getElementById("drawer-shop").href = p.url;
  syncDrawerEquip(p.id);

  backdrop.hidden = false;
  drawer.hidden = false;
  drawer.setAttribute("aria-hidden", "false");
  requestAnimationFrame(() => {
    backdrop.classList.add("is-open");
    drawer.classList.add("is-open");
  });
  document.body.style.overflow = "hidden";
  document.getElementById("drawer-close").focus();
}

function closeDrawer() {
  if (!state.drawerId) return;
  state.drawerId = null;
  backdrop.classList.remove("is-open");
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  setTimeout(() => {
    if (!state.drawerId) {
      backdrop.hidden = true;
      drawer.hidden = true;
    }
  }, 260);
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
}

document.getElementById("drawer-close").addEventListener("click", closeDrawer);
backdrop.addEventListener("click", closeDrawer);
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && state.drawerId) closeDrawer();
});
document.getElementById("drawer-equip").addEventListener("click", () => {
  if (!state.drawerId) return;
  const id = state.drawerId;
  closeDrawer();
  equipPiece(id, { scrollToMirror: true });
});

/* ---------- INIT ---------- */
restoreFromHash();
renderRackItems();
renderFittingRoom();
