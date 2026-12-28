const CONFIG = {
  FORM_ENDPOINT: "",
  HERO_VIDEO_SRC: "",
  HERO_IMAGE_SRC: ""
};

(function () {
  const media = document.getElementById("hero-media");
  if (media && CONFIG.HERO_VIDEO_SRC) {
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
  } else if (media && CONFIG.HERO_IMAGE_SRC) {
    const img = document.createElement("img");
    img.className = "hero-bg-image";
    img.alt = "";
    img.src = CONFIG.HERO_IMAGE_SRC;
    media.appendChild(img);
  }

  const toggle = document.getElementById("menu-toggle");
  const mobile = document.getElementById("mobile-nav");
  if (toggle && mobile) {
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      mobile.hidden = !open;
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    mobile.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  }

  const pills = Array.from(document.querySelectorAll(".pill"));
  const cards = Array.from(document.querySelectorAll(".card"));
  const grid = document.getElementById("product-grid");
  const count = document.getElementById("filter-count");
  const apply = (category) => {
    let visible = 0;
    cards.forEach((card) => {
      const match = category === "all" || card.dataset.category === category;
      card.classList.toggle("is-hidden", !match);
      if (match) visible += 1;
    });
    if (grid) grid.classList.toggle("is-filtered", category !== "all");
    pills.forEach((pill) => {
      const active = pill.dataset.filter === category;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-pressed", String(active));
    });
    if (count) count.textContent = visible === 1 ? "1 piece" : visible + " pieces";
  };
  pills.forEach((pill) => pill.addEventListener("click", () => apply(pill.dataset.filter || "all")));

  const form = document.getElementById("droplist-form");
  const email = document.getElementById("droplist-email");
  const status = document.getElementById("droplist-status");
  if (form && email && status) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const value = email.value.trim();
      status.className = "drop-status";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        status.textContent = "Please enter a valid email address.";
        status.classList.add("is-error");
        email.focus();
        return;
      }
      if (CONFIG.FORM_ENDPOINT) {
        try {
          const response = await fetch(CONFIG.FORM_ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ email: value, source: "ShoreCartel.com" })
          });
          if (!response.ok) throw new Error("failed");
          status.textContent = "You are on the drop list.";
          form.reset();
        } catch (_err) {
          status.textContent = "Could not submit right now. Follow @shorecartel for new drops.";
          status.classList.add("is-error");
        }
        return;
      }
      status.textContent = "Email looks valid. Drop-list signup is not connected yet, so this address was not saved. Follow @shorecartel for new drops.";
      form.reset();
    });
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  }
})();
