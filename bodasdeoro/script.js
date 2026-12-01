/* =========================================================================
   Bodas de Oro · Celestino e Irma — interactividad
   Sin dependencias. No envía datos a ningún servidor.
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONFIGURACIÓN (edita aquí)
   ------------------------------------------------------------------------- */

/**
 * Número de WhatsApp que recibirá las confirmaciones.
 * Escríbelo con código de país y SIN "+", espacios ni guiones.
 *   Ejemplo para Guatemala: "50212345678"
 * Si lo dejas vacío (""), WhatsApp se abre para que el invitado
 * elija a quién mandar el mensaje.
 */
const WHATSAPP_NUMBER = "50257727560";

/**
 * Fecha y hora del evento: sábado 9 de enero de 2027, 3:45 p. m.
 * hora de Guatemala (UTC-6).
 */
const EVENT_DATE = new Date("2027-01-09T15:45:00-06:00");

/**
 * Fotos de la galería. Para reemplazar un espacio vacío, cambia
 * `src: null` por la ruta de la foto (p. ej. "assets/img/galeria/foto-18.jpg")
 * y escribe un `alt` que la describa. El primer elemento es la foto grande.
 * Para agregar más fotos, añade más elementos al arreglo.
 * `color` es el tono del espacio vacío mientras no haya foto.
 */
const GALERIA = [
  { src: "assets/img/galeria/foto-04.jpg", alt: "Celestino e Irma: De gala, traje azul y vestido lila" },
  { src: "assets/img/galeria/foto-boda.jpg", alt: "Celestino e Irma el día de su boda" },
  { src: "assets/img/galeria/foto-01.jpg", alt: "Celestino e Irma: En un jardín junto a una fuente" },
  { src: "assets/img/galeria/foto-02.jpg", alt: "Celestino e Irma: Tomados de la mano en un mirador" },
  { src: "assets/img/galeria/foto-03.jpg", alt: "Celestino e Irma: Paseando por el campo" },
  { src: "assets/img/galeria/foto-05.jpg", alt: "Celestino e Irma: Bajo un gran árbol en el parque" },
  { src: "assets/img/galeria/foto-06.jpg", alt: "Celestino e Irma: Retrato de gala en el pasillo" },
  { src: "assets/img/galeria/foto-08.jpg", alt: "Celestino e Irma: En una terraza de la ciudad" },
  { src: "assets/img/galeria/foto-09.jpg", alt: "Celestino e Irma: Frente a la bandera en el Zócalo" },
  { src: "assets/img/galeria/foto-10.jpg", alt: "Celestino e Irma: En una iglesia de altar dorado" },
  { src: "assets/img/galeria/foto-11.jpg", alt: "Celestino e Irma: Paseo por la ciudad" },
  { src: "assets/img/galeria/foto-12.jpg", alt: "Celestino e Irma: Qué chula es Cholula" },
  { src: "assets/img/galeria/foto-13.jpg", alt: "Celestino e Irma: En una calle del centro" },
  { src: "assets/img/galeria/foto-14.jpg", alt: "Celestino e Irma: Juntos en casa" },
  { src: "assets/img/galeria/foto-15.jpg", alt: "Celestino e Irma: Selfie en el mirador" },
  { src: "assets/img/galeria/foto-16.jpg", alt: "Celestino e Irma: Juntos en casa" },
  { src: "assets/img/galeria/foto-17.jpg", alt: "Celestino e Irma: En un columpio del jardín" },
];

/** Cuántas fotos se muestran antes del botón "Ver todas las fotos". */
const GALERIA_VISIBLES = 9;

/* ------------------------------------------------------------------------- */

document.documentElement.classList.add("js");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- Navbar: fondo al hacer scroll, menú móvil, enlace activo ---------- */
(function nav() {
  const nav = document.getElementById("nav");
  const toggle = nav.querySelector(".nav__toggle");
  const links = Array.from(nav.querySelectorAll("[data-section]"));

  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setMenu = (open) => {
    nav.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("menu-open")));
  links.forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("menu-open")) { setMenu(false); toggle.focus(); }
  });
  document.addEventListener("click", (e) => {
    if (nav.classList.contains("menu-open") && !nav.contains(e.target)) setMenu(false);
  });

  // Estado activo según la sección visible
  const ids = ["inicio", "historia", "celebracion", "detalles", "confirmar", "galeria", "cuenta"];
  const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
  const visible = new Map();
  const setActive = (id) => {
    links.forEach((a) => {
      const on = a.dataset.section === id;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => visible.set(en.target.id, en.isIntersecting ? en.intersectionRatio : 0));
    let best = null, ratio = 0;
    visible.forEach((r, id) => { if (r > ratio) { ratio = r; best = id; } });
    if (best) setActive(best === "cuenta" ? "galeria" : best);
  }, { rootMargin: "-35% 0px -45% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] });
  sections.forEach((s) => io.observe(s));
})();

/* ---------- Aparición al hacer scroll ---------- */
(function reveal() {
  const items = document.querySelectorAll(".reveal");
  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  items.forEach((el) => io.observe(el));
})();

/* ---------- Parallax ligero en las flores ---------- */
(function parallax() {
  const els = Array.from(document.querySelectorAll(".parallax"));
  if (!els.length) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    if (reduceMotion.matches) { els.forEach((el) => (el.style.transform = "")); return; }
    const vh = window.innerHeight;
    els.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const speed = parseFloat(el.dataset.speed) || 0.08;
      const offset = (r.top + r.height / 2 - vh / 2) * speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });
  };
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  reduceMotion.addEventListener?.("change", request);
  update();
})();

/* ---------- Cuenta regresiva ---------- */
(function countdown() {
  const nums = {
    dias: document.querySelector('[data-unit="dias"]'),
    horas: document.querySelector('[data-unit="horas"]'),
    minutos: document.querySelector('[data-unit="minutos"]'),
    segundos: document.querySelector('[data-unit="segundos"]'),
  };
  const boxes = document.getElementById("countdown");
  const done = document.getElementById("countdown-done");
  const sub = document.getElementById("countdown-sub");
  const pad = (n) => String(n).padStart(2, "0");
  let timer;

  const set = (el, value) => {
    if (el.textContent === value) return;
    el.textContent = value;
    if (!reduceMotion.matches) { el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick"); }
  };

  const tick = () => {
    const diff = EVENT_DATE.getTime() - Date.now();
    if (diff <= 0) {
      clearInterval(timer);
      boxes.hidden = true;
      sub.textContent = "¡Hoy celebramos juntos!";
      done.hidden = false;
      return;
    }
    const s = Math.floor(diff / 1000);
    set(nums.dias, pad(Math.floor(s / 86400)));
    set(nums.horas, pad(Math.floor((s % 86400) / 3600)));
    set(nums.minutos, pad(Math.floor((s % 3600) / 60)));
    set(nums.segundos, pad(s % 60));
    boxes.setAttribute("aria-label",
      `Faltan ${Math.floor(s / 86400)} días, ${Math.floor((s % 86400) / 3600)} horas y ${Math.floor((s % 3600) / 60)} minutos`);
  };
  tick();
  timer = setInterval(tick, 1000);
})();

/* ---------- Galería + lightbox ---------- */
(function gallery() {
  const grid = document.getElementById("gallery-grid");
  const lb = document.getElementById("lightbox");
  const stage = document.getElementById("lightbox-stage");
  const caption = document.getElementById("lightbox-caption");
  const btnPrev = lb.querySelector(".lightbox__prev");
  const btnNext = lb.querySelector(".lightbox__next");
  const btnClose = lb.querySelector(".lightbox__close");
  let current = 0;
  let lastFocus = null;

  const ICON = '<svg viewBox="0 0 100 76" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true">' +
    '<rect x="2" y="2" width="96" height="72" rx="6"/><circle cx="72" cy="22" r="7" fill="currentColor" stroke="none"/>' +
    '<path d="M6 66 L36 36 L58 58 L70 46 L94 70" stroke-linejoin="round"/></svg>';

  const placeholder = (item) => {
    const div = document.createElement("div");
    div.className = "placeholder";
    div.style.background = item.color || "var(--beige)";
    div.innerHTML = `${ICON}<span>${item.label || "Foto"}</span>`;
    return div;
  };

  // Construye la cuadrícula desde el arreglo GALERIA
  grid.innerHTML = "";
  GALERIA.forEach((item, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gallery__item" + (i === 0 ? " gallery__item--main" : "");
    btn.setAttribute("aria-label", `Ampliar: ${item.alt || item.label || "foto " + (i + 1)}`);
    if (item.src) {
      const img = document.createElement("img");
      img.src = item.src; img.alt = item.alt || ""; img.loading = "lazy"; img.decoding = "async";
      btn.appendChild(img);
    } else {
      btn.style.background = item.color || "";
      btn.appendChild(placeholder(item));
    }
    btn.addEventListener("click", () => open(i));
    if (i >= GALERIA_VISIBLES) { btn.hidden = true; btn.classList.add("gallery__item--extra"); }
    grid.appendChild(btn);
  });

  // Botón "Ver todas las fotos"
  const more = document.getElementById("gallery-more");
  if (more && GALERIA.length > GALERIA_VISIBLES) {
    more.hidden = false;
    more.textContent = `Ver todas las fotos (${GALERIA.length})`;
    more.addEventListener("click", () => {
      grid.querySelectorAll(".gallery__item--extra").forEach((el) => { el.hidden = false; });
      more.remove();
    });
  }

  const show = (i) => {
    current = (i + GALERIA.length) % GALERIA.length;
    const item = GALERIA[current];
    stage.innerHTML = "";
    if (item.src) {
      const img = document.createElement("img");
      img.src = item.src; img.alt = item.alt || "";
      stage.appendChild(img);
      caption.textContent = `${current + 1} / ${GALERIA.length}`;
    } else {
      stage.appendChild(placeholder(item));
      caption.textContent = `${current + 1} / ${GALERIA.length} · Foto próximamente`;
    }
    const multi = GALERIA.length > 1;
    btnPrev.hidden = !multi; btnNext.hidden = !multi;
  };

  const open = (i) => {
    lastFocus = document.activeElement;
    show(i);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    btnClose.focus();
  };
  const close = () => {
    lb.hidden = true;
    document.body.style.overflow = "";
    lastFocus?.focus();
  };

  btnPrev.addEventListener("click", () => show(current - 1));
  btnNext.addEventListener("click", () => show(current + 1));
  btnClose.addEventListener("click", close);
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(current - 1);
    else if (e.key === "ArrowRight") show(current + 1);
    else if (e.key === "Tab") { // mantiene el foco dentro del lightbox
      const f = Array.from(lb.querySelectorAll("button:not([hidden])"));
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  // Deslizar en móvil
  let x0 = null;
  lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    x0 = null;
  });
})();

/* ---------- Modal de confirmación + WhatsApp ---------- */
(function rsvp() {
  const modal = document.getElementById("rsvp-modal");
  const form = document.getElementById("rsvp-form");
  const formView = document.getElementById("rsvp-form-view");
  const thanks = document.getElementById("rsvp-thanks");
  const thanksTitle = document.getElementById("rsvp-thanks-title");
  const thanksText = document.getElementById("rsvp-thanks-text");
  const waLink = document.getElementById("rsvp-wa-link");
  const name = form.elements.nombre;
  const count = form.elements.asistentes;
  const countWrap = document.getElementById("f-asistentes-wrap");

  const openModal = () => {
    formView.hidden = false; thanks.hidden = true;
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
    document.body.style.overflow = "hidden";
    setTimeout(() => name.focus(), 50);
  };
  const closeModal = () => {
    if (typeof modal.close === "function") modal.close(); else { modal.removeAttribute("open"); onClose(); }
  };
  const onClose = () => { document.body.style.overflow = ""; };

  document.querySelectorAll("[data-open-rsvp]").forEach((b) => b.addEventListener("click", openModal));
  modal.querySelectorAll("[data-close-modal]").forEach((b) => b.addEventListener("click", closeModal));
  modal.addEventListener("close", onClose);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); }); // clic en el fondo

  // Si no asistirá, el número de asistentes no aplica
  form.addEventListener("change", (e) => {
    if (e.target.name !== "asistira") return;
    const no = form.elements.asistira.value === "no";
    count.disabled = no;
    countWrap.classList.toggle("is-disabled", no);
  });

  const showError = (input, id, show) => {
    document.getElementById(id).hidden = !show;
    input.setAttribute("aria-invalid", String(show));
    if (show) input.setAttribute("aria-describedby", id); else input.removeAttribute("aria-describedby");
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = name.value.trim();
    const asiste = form.elements.asistira.value === "si";
    const n = parseInt(count.value, 10);
    const mensaje = form.elements.mensaje.value.trim();

    const nameBad = nombre.length < 2;
    const countBad = asiste && (!Number.isInteger(n) || n < 1 || n > 20);
    showError(name, "f-nombre-error", nameBad);
    showError(count, "f-asistentes-error", countBad);
    if (nameBad) { name.focus(); return; }
    if (countBad) { count.focus(); return; }

    const lineas = [
      "*Confirmación · Bodas de Oro de Celestino e Irma*",
      "Sábado 09 de enero de 2027 · Santo Domingo Xenacoj",
      "",
      `Nombre: ${nombre}`,
      asiste ? "¿Asistirá?: Sí, ahí estaré 🎉" : "¿Asistirá?: No podré asistir",
    ];
    if (asiste) lineas.push(`Número de asistentes: ${n}`);
    if (mensaje) lineas.push("", `Mensaje: ${mensaje}`);
    const texto = lineas.join("\n");

    const numero = WHATSAPP_NUMBER.replace(/\D/g, "");
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
    waLink.href = url;
    window.open(url, "_blank", "noopener");

    thanksTitle.textContent = asiste ? `¡Gracias, ${nombre.split(" ")[0]}!` : `Gracias, ${nombre.split(" ")[0]}`;
    thanksText.textContent = asiste
      ? "Nos hace muy felices celebrar contigo. Se abrió WhatsApp con tu mensaje: solo falta que lo envíes."
      : "Te extrañaremos. Se abrió WhatsApp con tu mensaje: solo falta que lo envíes.";
    formView.hidden = true;
    thanks.hidden = false;
    thanksTitle.focus();
    form.reset();
    count.disabled = false;
    countWrap.classList.remove("is-disabled");
  });
})();

/* -------------------------------------------------------------------------
   Música de fondo
   Los navegadores no dejan sonar audio hasta que la persona toca la página,
   así que la canción empieza con la primera interacción (clic, toque o tecla).
   Si la persona la pausa, ya no vuelve a empezar sola.
   ------------------------------------------------------------------------- */
(function music() {
  const wrap = document.getElementById("music");
  const audio = document.getElementById("music-audio");
  const btn = document.getElementById("music-toggle");
  const vol = document.getElementById("music-volume");
  if (!wrap || !audio || !btn) return;

  let userPaused = false;
  let wasPlayingBeforeHide = false;
  let target = vol ? vol.value / 100 : 0.45;

  const setUI = (playing) => {
    wrap.classList.toggle("is-playing", playing);
    btn.setAttribute("aria-pressed", String(playing));
    btn.setAttribute("aria-label", playing ? "Pausar música" : "Reproducir música");
  };
  audio.addEventListener("play", () => setUI(true));
  audio.addEventListener("pause", () => setUI(false));

  const fadeIn = () => {
    audio.volume = 0;
    const step = () => {
      if (audio.paused) return;
      audio.volume = Math.min(target, audio.volume + target / 30);
      if (audio.volume < target) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const play = (fade) => audio.play().then(() => { if (fade) fadeIn(); else audio.volume = target; }).catch(() => {});

  // Arranque con la primera interacción
  const events = ["pointerdown", "keydown", "touchstart"];
  const start = (e) => {
    events.forEach((ev) => document.removeEventListener(ev, start, true));
    if (userPaused || (e && wrap.contains(e.target))) return;
    play(true);
  };
  events.forEach((ev) => document.addEventListener(ev, start, { capture: true, passive: true }));
  // Por si el navegador sí permite reproducción automática
  audio.play().then(fadeIn).catch(() => {});

  btn.addEventListener("click", () => {
    if (audio.paused) { userPaused = false; play(false); }
    else { userPaused = true; audio.pause(); }
  });

  if (vol) {
    const paint = () => vol.style.setProperty("--vol", vol.value + "%");
    paint();
    vol.addEventListener("input", () => {
      target = vol.value / 100;
      audio.volume = target;
      paint();
      if (audio.paused && !userPaused && target > 0) play(false);
    });
  }

  // Pausa si se cambia de pestaña o se bloquea el teléfono
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { wasPlayingBeforeHide = !audio.paused; audio.pause(); }
    else if (wasPlayingBeforeHide && !userPaused) play(false);
  });
})();
