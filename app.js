/* ============================================
   CATALOGO DE PIEZAS, HV Y FLUJOS
   ============================================ */

const STORY_EXAMPLES = [
  'En <strong>FILBO · Corferias 2026</strong> el clip abre directo en campo con gráfica flotante para ubicar al socio en los primeros 2 segundos.',
  'En <strong>Efecto Clon / Video Doble</strong> el diálogo ágil entre dos personajes mantiene el ritmo visual sin pausas innecesarias.',
  'En <strong>BUSQO</strong> y <strong>Carrusel Gastronomía</strong> el beneficio concreto se lee en un vistazo: qué incluye, cómo redimirlo y por qué vale la pena.',
  'Cada campaña se revisa en <strong>Meta Business Suite</strong> (alcance, interacción, guardados y clics) para optimizar las siguientes entregas.'
];

const TOOLS = [
  { name: "Meta Business Suite", cat: "data" },
  { name: "Google Analytics 4", cat: "data" },
  { name: "Power BI", cat: "data" },
  { name: "Tableau", cat: "data" },
  { name: "Excel Avanzado", cat: "data" },
  { name: "SQL Intermedio", cat: "data" },
  { name: "Python Básico", cat: "data" },
  { name: "Databricks", cat: "data" },
  { name: "Google Colab", cat: "data" },
  { name: "Adobe Premiere Pro", cat: "creative" },
  { name: "Adobe Photoshop", cat: "creative" },
  { name: "Adobe Illustrator", cat: "creative" },
  { name: "Adobe Audition", cat: "creative" },
  { name: "CapCut", cat: "creative" },
  { name: "Canva", cat: "creative" },
  { name: "Figma", cat: "creative" },
  { name: "Microsoft Office", cat: "data" }
];

const VIDEOS = [
  // Club EL TIEMPO Vivamos (9)
  { id: "filbo", group: "vivamos", driveId: "1-W0G2osx6aQj6qHEpQEwtbdQakc5kpT6", extUrl: "https://drive.google.com/file/d/1-W0G2osx6aQj6qHEpQEwtbdQakc5kpT6/view", title: "FILBO · Corferias 2026", brand: "Club El Tiempo Vivamos", category: "Cobertura en vivo", poster: "assets/posters/filbo-coorferias.jpg", desc: "Cobertura dinámica en campo de la Feria Internacional del Libro de Bogotá en Corferias, con edición ágil, gráficos integrados y llamado a la acción.", tags: ["Google Drive", "Cobertura", "Premiere Pro", "Storytelling"] },
  { id: "doble", group: "vivamos", youtubeId: "45F6jgpaWuE", extUrl: "https://youtube.com/shorts/45F6jgpaWuE", title: "Video Doble · Efecto Clon", brand: "Club El Tiempo Vivamos", category: "Edición creativa", poster: "assets/posters/video-doble-para-subir.jpg", desc: "Guión humorístico con efecto de pantalla dividida (clonación en cámara) y ritmo pensado para retener desde el primer segundo.", tags: ["YouTube", "VFX / Máscaras", "Guión", "Retención"] },
  { id: "bk", group: "vivamos", driveId: "1CKRdX7zxWT96mP9tHMbHlrmR69dUbzKT", extUrl: "https://drive.google.com/file/d/1CKRdX7zxWT96mP9tHMbHlrmR69dUbzKT/view", title: "Burger King · ET Vivamos", brand: "Burger King · Club El Tiempo Vivamos", category: "Marca aliada", poster: "assets/posters/burguer-king-v1.jpg", desc: "Pieza audiovisual para alianza gastronómica con cortes enérgicos, foco en producto y comunicación clara del beneficio.", tags: ["Google Drive", "Gastronomía", "Ritmo rápido"] },
  { id: "expopet", group: "vivamos", youtubeId: "T2ZX-5FQrpM", extUrl: "https://youtube.com/shorts/T2ZX-5FQrpM", title: "Expopet Corferias · ET Vivamos", brand: "Expopet · Club El Tiempo Vivamos", category: "Evento & comunidad", poster: "assets/posters/expopet-video-v-1.jpg", desc: "Recorrido audiovisual por Expopet con estética cercana, subtítulos dinámicos y enfoque en la comunidad pet lover.", tags: ["YouTube", "Eventos", "Mascotas"] },
  { id: "jefe", group: "vivamos", driveId: "1AXr4bW3uGKOBVSC3KiOYlckima1UAXBu", extUrl: "https://drive.google.com/file/d/1AXr4bW3uGKOBVSC3KiOYlckima1UAXBu/view", title: "Regaño del Jefe · Campaña", brand: "Club El Tiempo Vivamos", category: "Humor & viralidad", poster: "assets/posters/jefe-regano-v-5.jpg", desc: "Pieza de entretenimiento interno convertida en contenido cercano para humanizar la marca en redes sociales.", tags: ["Google Drive", "Humor", "Engagement"] },
  { id: "beneficiarios", group: "vivamos", driveId: "1ZWYtxNrzR-VOvZvx_-Cbluvcn1GWgGIu", extUrl: "https://drive.google.com/file/d/1ZWYtxNrzR-VOvZvx_-Cbluvcn1GWgGIu/view", title: "Beneficiarios · Campaña", brand: "Club El Tiempo Vivamos", category: "Informativo", poster: "assets/posters/video-beneficiarios.jpg", desc: "Video explicativo estructurado para comunicar beneficios de forma clara, directa y fácil de consumir.", tags: ["Google Drive", "Educativo", "Claridad", "CTA"] },
  { id: "mistral", group: "vivamos", youtubeId: "q-t8U3SgWkg", extUrl: "https://youtube.com/shorts/q-t8U3SgWkg", title: "Mistral · ET Vivamos", brand: "Mistral · Club El Tiempo Vivamos", category: "Marca aliada", poster: "assets/posters/video-mistral-v-2.jpg", desc: "Edición de video comercial cuidando identidad visual, transiciones limpias y cadencia musical.", tags: ["YouTube", "Comercial", "Branding", "Motion"] },
  { id: "synlab1", group: "vivamos", youtubeId: "g42FuqN6PA4", extUrl: "https://youtube.com/shorts/g42FuqN6PA4", title: "Synlab · Diabetes", brand: "Synlab · Club El Tiempo Vivamos", category: "Salud & valor", poster: "assets/posters/synlab-diabetes-2.jpg", desc: "Contenido de valor en salud con tono cercano y respaldo visual para educar y generar confianza.", tags: ["YouTube", "Salud", "Contenido de valor"] },
  { id: "synlab2", group: "vivamos", youtubeId: "mW3yqFjofRo", extUrl: "https://youtube.com/shorts/mW3yqFjofRo", title: "Synlab · General", brand: "Synlab · Club El Tiempo Vivamos", category: "Marca aliada", poster: "assets/posters/video-synlab-v-2.jpg", desc: "Segunda entrega audiovisual para Synlab optimizando apertura y claridad del beneficio.", tags: ["YouTube", "Alianza", "Edición"] },
  // Proyectos Independientes (2, formato horizontal 16:9)
  { id: "tdah", group: "indie", wide: true, youtubeId: "a6iq0sFk_OY", extUrl: "https://youtu.be/a6iq0sFk_OY", title: "Tráiler: Estudiando con TDAH", brand: "Proyecto independiente · YouTube", category: "Tráiler · 16:9", poster: "https://img.youtube.com/vi/a6iq0sFk_OY/hqdefault.jpg", desc: "Tráiler en formato horizontal 16:9 producido de manera independiente para YouTube, combinando narrativa personal, ritmo de montaje y diseño sonoro.", tags: ["YouTube 16:9", "Independiente", "Tráiler", "Storytelling"] },
  { id: "dummies", group: "indie", wide: true, youtubeId: "mhIySLXh1gc", extUrl: "https://youtu.be/mhIySLXh1gc", title: "Contabilidad para Dummies (hecho por Dummies)", brand: "Proyecto independiente · YouTube", category: "Video educativo · 16:9", poster: "https://img.youtube.com/vi/mhIySLXh1gc/hqdefault.jpg", desc: "Producción independiente en formato 16:9 para YouTube que convierte un tema técnico en un contenido claro, dinámico y entretenido.", tags: ["YouTube 16:9", "Independiente", "Educativo", "Edición"] }
];

const GALLERY_ITEMS = [
  { id: "car-pizza", type: "carrusel", title: "El amor sabe mejor con pizza", brand: "Club El Tiempo Vivamos · Gastronomía", subtitle: "Carrusel editorial · 4 slides", desc: "Secuencia diseñada para generar antojo y deslizamiento: gancho visual potente, ritmo limpio y cierre con llamado a la acción.", cover: "assets/img/car-portada.jpg", slides: ["assets/img/car-portada.jpg", "assets/img/car-slide-1.jpg", "assets/img/car-slide-2.jpg", "assets/img/car-cierre.jpg"] },
  { id: "car-sabores", type: "carrusel", title: "Los mejores sabores con beneficios", brand: "Restaurantes Aliados · Gastronomía", subtitle: "Carrusel de aliados · 5 slides", desc: "Guía de restaurantes aliados con jerarquía tipográfica editorial y consistencia visual de principio a fin.", cover: "assets/img/car-copia-de-portada.jpg", slides: ["assets/img/car-copia-de-portada.jpg", "assets/img/car-copia-de-slide-1.jpg", "assets/img/car-copia-de-slide-2.jpg", "assets/img/car-copia-de-slide-3.jpg", "assets/img/car-copia-de-slide-4.jpg"] },
  { id: "car-mascotas", type: "carrusel", title: "Tu mascota tiene su personalidad", brand: "Club El Tiempo Vivamos · Mascotas", subtitle: "Carrusel interactivo · 5 slides", desc: "Concepto cercano que conecta emocionalmente con dueños de mascotas y presenta beneficios por personalidad.", cover: "assets/img/car-copia-de-portada-slide-1.jpg", slides: ["assets/img/car-copia-de-portada-slide-1.jpg", "assets/img/car-copia-de-slide-5.jpg", "assets/img/car-copia-de-slide-6.jpg", "assets/img/car-copia-de-slide-7.jpg", "assets/img/car-copia-de-slide-8.jpg"] },
  { id: "car-mubi", type: "carrusel", title: "MUBI Fest Bogotá · Cine", brand: "MUBI Fest · Cultura", subtitle: "Serie de cultura · 3 piezas", desc: "Estética cinematográfica en blanco y negro de alto contraste para destacar proyecciones y sorteos de boletas.", cover: "assets/img/car-fatherland.jpg", slides: ["assets/img/car-fatherland.jpg", "assets/img/car-rose.jpg", "assets/img/car-cobarde.jpg"] },
  { id: "car-moda", type: "carrusel", title: "Moda & Retail · Aliados", brand: "Eddie Bauer · Zaphir · Naf Naf · Vivant", subtitle: "Carrusel de moda · 5 slides", desc: "Vitrina visual para múltiples marcas de moda y retail manteniendo unidad gráfica.", cover: "assets/img/car-carrusel-inicial.jpg", slides: ["assets/img/car-carrusel-inicial.jpg", "assets/img/car-carrusel-eddi-bauer.jpg", "assets/img/car-carrusel-zaphir.jpg", "assets/img/car-carussel-naf-naff.jpg", "assets/img/car-carrussel-vivant.jpg"] },
  { id: "p-asics", type: "post", title: "ASICS", brand: "Deporte & Calzado", subtitle: "Post", desc: "Composición energética para campaña deportiva de ASICS en redes.", cover: "assets/img/asics-post.jpg", slides: ["assets/img/asics-post.jpg"] },
  { id: "p-bk", type: "post", title: "Burger King", brand: "Gastronomía", subtitle: "Post", desc: "Pieza promocional de alto impacto visual para Burger King.", cover: "assets/img/burguer-king-post.jpg", slides: ["assets/img/burguer-king-post.jpg"] },
  { id: "p-chev", type: "post", title: "Chevignon", brand: "Moda", subtitle: "Post", desc: "Pieza editorial de moda para alianza con Chevignon.", cover: "assets/img/chevignon.jpg", slides: ["assets/img/chevignon.jpg"] },
  { id: "p-busqo", type: "post", title: "BUSQO · Seguro Todo Riesgo", brand: "Servicios & Bono Crepes & Waffles", subtitle: "Post", desc: "Storytelling visual de problema + beneficio directo para generar conversión.", cover: "assets/img/post-busq.jpg", slides: ["assets/img/post-busq.jpg"] },
  { id: "p-movich", type: "post", title: "Hotel Movich", brand: "Turismo & Hotelería", subtitle: "Post", desc: "Pieza visual premium para experiencias y alojamiento en Hotel Movich.", cover: "assets/img/hotel-movichh.jpg", slides: ["assets/img/hotel-movichh.jpg"] },
  { id: "p-archies", type: "post", title: "Archies", brand: "Gastronomía", subtitle: "Post", desc: "Pieza cálida y apetitosa orientada a redención de beneficios.", cover: "assets/img/post-archies.jpg", slides: ["assets/img/post-archies.jpg"] },
  { id: "p-chuck", type: "post", title: "Chuck E. Cheese", brand: "Entretenimiento Familiar", subtitle: "Post", desc: "Pieza divertida y colorida pensada para familias y fin de semana.", cover: "assets/img/chuck-e-cheese-post.jpg", slides: ["assets/img/chuck-e-cheese-post.jpg"] },
  { id: "p-jumbo-metro", type: "post", title: "Jumbo & Metro", brand: "Retail & Supermercados", subtitle: "Post", desc: "Comunicación clara y limpia de ahorro para compras del hogar.", cover: "assets/img/jumbo-y-metro-post.jpg", slides: ["assets/img/jumbo-y-metro-post.jpg"] },
  { id: "p-jumbo-exito", type: "post", title: "Jumbo & Éxito", brand: "Retail", subtitle: "Post", desc: "Pieza directa de alto contraste para destacar descuentos rápidos.", cover: "assets/img/jumbo-exito-post.jpg", slides: ["assets/img/jumbo-exito-post.jpg"] },
  { id: "p-casaida", type: "post", title: "Casa Ideas · Colección", brand: "Hogar & Diseño", subtitle: "Post", desc: "Pieza inspiracional para decoración y estilo de vida.", cover: "assets/img/casa-ida-post.jpg", slides: ["assets/img/casa-ida-post.jpg"] },
  { id: "p-mango", type: "post", title: "Mango", brand: "Moda", subtitle: "Post", desc: "Pieza minimalista y sofisticada alineada con la estética de Mango.", cover: "assets/img/mango-historys.jpg", slides: ["assets/img/mango-historys.jpg"] },
  { id: "s-cole", type: "story", title: "Cole Haan", brand: "Moda & Calzado", subtitle: "Story", desc: "Formato ágil pensado para lectura en segundos.", cover: "assets/img/cole-haan.jpg", slides: ["assets/img/cole-haan.jpg"] },
  { id: "s-casa", type: "story", title: "Casa Ideas", brand: "Hogar", subtitle: "Story", desc: "Story destacando producto y beneficio del Club.", cover: "assets/img/casa-ideas-post.jpg", slides: ["assets/img/casa-ideas-post.jpg"] },
  { id: "s-presto", type: "story", title: "Presto", brand: "Gastronomía", subtitle: "Story", desc: "Story de alto impacto pensada para antojar y convertir.", cover: "assets/img/presto-histori.jpg", slides: ["assets/img/presto-histori.jpg"] },
  { id: "s-bellapiel", type: "story", title: "Bella Piel", brand: "Belleza & Cuidado", subtitle: "Story", desc: "Composición limpia y luminosa para dermocosmética.", cover: "assets/img/bellapiel-2.jpg", slides: ["assets/img/bellapiel-2.jpg"] },
  { id: "s-parques", type: "story", title: "Parques de Colombia", brand: "Entretenimiento & Turismo", subtitle: "Story", desc: "Story vibrante invitando a descubrir planes al aire libre.", cover: "assets/img/parques-colombia.jpg", slides: ["assets/img/parques-colombia.jpg"] }
];

const LAB_PHASES = [
  {
    badge: "FASE 01 · ESCUCHA & BENCHMARKING",
    title: "Investigación & Competencia",
    desc: "Reviso tendencias, contenidos de competencia y comportamiento de la audiencia antes de producir cada pieza.",
    items: ["Análisis de competencia y formatos ganadores", "Lectura de comentarios y preguntas frecuentes", "Insights para planes de contenido semanales"],
    bars: [
      { label: "Comunicación Social", value: 96, color: "#1d4ed8" },
      { label: "Análisis de Competencia", value: 92, color: "#0f766e" },
      { label: "Estrategia de Contenido", value: 84, color: "#d94e3b" },
      { label: "Analítica Digital", value: 88, color: "#141824" }
    ]
  },
  {
    badge: "FASE 02 · ARQUITECTURA DE CONTENIDO",
    title: "Estrategia & Guión",
    desc: "Cada pieza nace alineada a un KPI claro: alcance, interacción, fidelización o redención de beneficio.",
    items: ["Parrillas balanceadas por pilares de contenido", "Guiones claros con gancho desde el primer segundo", "Copywriting directo con llamado a la acción"],
    bars: [
      { label: "Estrategia & Hooks", value: 95, color: "#1d4ed8" },
      { label: "Copywriting", value: 92, color: "#0f766e" },
      { label: "Guión Audiovisual", value: 88, color: "#d94e3b" },
      { label: "Alineación a KPIs", value: 94, color: "#141824" }
    ]
  },
  {
    badge: "FASE 03 · EJECUCIÓN AUDIOVISUAL",
    title: "Producción & Posproducción",
    desc: "Respaldado por el Diplomado en Posproducción Avanzada de Imagen Digital y experiencia diaria editando video en múltiples formatos.",
    items: ["Adobe Premiere Pro, Audition y CapCut en cualquier formato", "Photoshop, Illustrator, Canva y Figma para contenido de marca", "Cobertura en sitio de eventos y ferias (FILBO, Expopet)"],
    bars: [
      { label: "Edición de Video", value: 96, color: "#d94e3b" },
      { label: "Contenido para Redes", value: 94, color: "#1d4ed8" },
      { label: "Posproducción", value: 92, color: "#0f766e" },
      { label: "Consistencia de Marca", value: 95, color: "#141824" }
    ]
  },
  {
    badge: "FASE 04 · ANALISTA DE DATOS",
    title: "KPIs, Dashboards & Optimización",
    desc: "Mido el desempeño real para convertir datos en decisiones claras de comunicación, marketing y fidelización.",
    items: ["Meta Business Suite & Google Analytics 4", "Dashboards en Power BI, Tableau y Excel avanzado", "Consultas SQL intermedio, Python básico, Databricks y Colab"],
    bars: [
      { label: "Visualización (BI)", value: 96, color: "#0f766e" },
      { label: "Meta / GA4 Analytics", value: 95, color: "#1d4ed8" },
      { label: "Excel / SQL / Python", value: 88, color: "#d94e3b" },
      { label: "Informes Ejecutivos", value: 94, color: "#141824" }
    ]
  }
];

/* ============================================
   UI INTERACTIONS
   ============================================ */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

const toastEl = $("#toast");
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("is-show"), 2600);
}

// Cursor glow (safe when element is absent on mobile/minimal themes)
const cursorGlow = $("#cursorGlow");
if (cursorGlow) {
  if (window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener("pointermove", (e) => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });
  } else {
    cursorGlow.style.display = "none";
  }
}

// Mobile menu
const menuToggle = $("#menuToggle");
const mobileNav = $("#mobileNav");
menuToggle.addEventListener("click", () => {
  const open = mobileNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
$$("#mobileNav a").forEach((a) => a.addEventListener("click", () => {
  mobileNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Receipt quick scroll links
$$(".receipt__items li").forEach((li) => {
  li.addEventListener("click", () => {
    const target = $(li.dataset.scroll);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
});

// Role cycler (sin Diseñador Gráfico, con Analista de Datos y Editor de Video sin 9:16)
const roles = ["Community Manager", "Analista de Datos", "Editor de Video", "Comunicador Social"];
let roleIdx = 0;
const roleWord = $("#roleWord");
setInterval(() => {
  roleWord.classList.add("is-switching");
  setTimeout(() => {
    roleIdx = (roleIdx + 1) % roles.length;
    roleWord.textContent = roles[roleIdx];
    roleWord.classList.remove("is-switching");
  }, 240);
}, 2400);

// Copy buttons
$$("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const val = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(val);
      showToast(btn.dataset.copyLabel || `Copiado: ${val}`);
    } catch {
      showToast(val);
    }
  });
});

// Reveal + KPI counters
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.02, rootMargin: "0px 0px 80px 0px" });
$$(".reveal").forEach((el) => revealObs.observe(el));

const counterObs = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.target);
    const suffix = el.dataset.suffix || "";
    const duration = 1000;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    counterObs.unobserve(el);
  });
}, { threshold: 0.35 });
$$(".kpi-num").forEach((el) => counterObs.observe(el));

// Case study story steps
$$("#storySteps .story-step").forEach((btn) => {
  btn.addEventListener("click", () => {
    $$("#storySteps .story-step").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    $("#storyExample").innerHTML = STORY_EXAMPLES[Number(btn.dataset.step)];
  });
});

// Tools filter
function renderTools(filter = "all") {
  const list = filter === "all" ? TOOLS : TOOLS.filter((t) => t.cat === filter);
  $("#toolsCloud").innerHTML = list.map((t) => `<span class="tool-chip tool-chip--${t.cat}">${t.name}</span>`).join("");
}
renderTools("all");
$$("#toolFilters .tool-filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    $$("#toolFilters .tool-filter").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderTools(btn.dataset.tool);
  });
});

// Video Grids + YouTube Modal (Club Vivamos + Proyectos Independientes 16:9)
const reelsGrid = $("#reelsGrid");
const wideVideosGrid = $("#wideVideosGrid");

reelsGrid.innerHTML = VIDEOS.map((v, i) => v.group !== "vivamos" ? "" : `
  <article class="reel-card" data-video-idx="${i}" tabindex="0" role="button" aria-label="Reproducir ${v.title}">
    <img src="${v.poster}" alt="${v.title}" loading="lazy" />
    <div class="reel-card__top"><span class="pill-tag">${v.category}</span><span class="pill-tag">${v.driveId ? "DRIVE" : "YOUTUBE"}</span></div>
    <div class="reel-play-btn" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></div>
    <div class="reel-card__bottom"><h3>${v.title}</h3><p>${v.brand}</p></div>
  </article>
`).join("");

wideVideosGrid.innerHTML = VIDEOS.map((v, i) => v.group !== "indie" ? "" : `
  <article class="wide-video-card" data-video-idx="${i}" tabindex="0" role="button" aria-label="Reproducir ${v.title}">
    <img src="${v.poster}" alt="${v.title}" loading="lazy" />
    <div class="reel-card__top"><span class="pill-tag">${v.category}</span><span class="pill-tag">YOUTUBE</span></div>
    <div class="reel-play-btn" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></div>
    <div class="reel-card__bottom"><h3>${v.title}</h3><p>${v.brand}</p></div>
  </article>
`).join("");

const videoModal = $("#videoModal");
const videoDialog = $(".modal__dialog--video", videoModal);
const modalIframe = $("#modalIframe");
const youtubeExternal = $("#youtubeExternal");
let currentVideoIdx = 0;

function openVideoModal(idx) {
  currentVideoIdx = (idx + VIDEOS.length) % VIDEOS.length;
  const v = VIDEOS[currentVideoIdx];
  videoDialog.classList.toggle("is-wide", Boolean(v.wide));
  if (v.driveId) {
    modalIframe.src = `https://drive.google.com/file/d/${v.driveId}/preview`;
    youtubeExternal.textContent = "Abrir en Google Drive ↗";
  } else {
    modalIframe.src = `https://www.youtube.com/embed/${v.youtubeId}?autoplay=1&rel=0&modestbranding=1`;
    youtubeExternal.textContent = "Abrir en YouTube ↗";
  }
  youtubeExternal.href = v.extUrl;
  $("#videoTag").textContent = `${v.category.toUpperCase()} · ${v.brand.toUpperCase()}`;
  $("#videoTitle").textContent = v.title;
  $("#videoDesc").textContent = v.desc;
  $("#videoTags").innerHTML = v.tags.map((t) => `<span>${t}</span>`).join("");
  $("#videoCounter").textContent = `${currentVideoIdx + 1} / ${VIDEOS.length}`;
  videoModal.classList.add("is-open");
  videoModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeVideoModal() {
  modalIframe.src = "";
  videoModal.classList.remove("is-open");
  videoModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

[reelsGrid, wideVideosGrid].forEach((grid) => {
  grid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-video-idx]");
    if (card) openVideoModal(Number(card.dataset.videoIdx));
  });
  grid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest("[data-video-idx]");
      if (card) { e.preventDefault(); openVideoModal(Number(card.dataset.videoIdx)); }
    }
  });
});
$("#prevVideo").addEventListener("click", () => openVideoModal(currentVideoIdx - 1));
$("#nextVideo").addEventListener("click", () => openVideoModal(currentVideoIdx + 1));

// Gallery + Lightbox
const galleryGrid = $("#galleryGrid");
const galleryEmpty = $("#galleryEmpty");
const gallerySearch = $("#gallerySearch");
let activeFilter = "all";

function renderGallery() {
  const q = gallerySearch.value.trim().toLowerCase();
  const filtered = GALLERY_ITEMS.filter((it) => {
    const matchType = activeFilter === "all" || it.type === activeFilter;
    const matchQ = !q || `${it.title} ${it.brand} ${it.subtitle}`.toLowerCase().includes(q);
    return matchType && matchQ;
  });
  if (!filtered.length) { galleryGrid.innerHTML = ""; galleryEmpty.hidden = false; return; }
  galleryEmpty.hidden = true;
  const label = { carrusel: "CARRUSEL", post: "POST", story: "STORY" };
  galleryGrid.innerHTML = filtered.map((it) => `
    <article class="work-card" data-type="${it.type}" data-item-id="${it.id}" tabindex="0" role="button">
      <div class="work-card__media">
        <img src="${it.cover}" alt="${it.title}" loading="lazy" />
        <span class="work-card__badge work-card__badge--${it.type}">${label[it.type]}${it.slides.length > 1 ? ` · ${it.slides.length}` : ""}</span>
      </div>
      <div class="work-card__body"><h3>${it.title}</h3><p>${it.brand}</p></div>
    </article>
  `).join("");
}
renderGallery();

$$("#filterPills .filter-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    $$("#filterPills .filter-pill").forEach((p) => { p.classList.remove("is-active"); p.setAttribute("aria-selected", "false"); });
    pill.classList.add("is-active");
    pill.setAttribute("aria-selected", "true");
    activeFilter = pill.dataset.filter;
    renderGallery();
  });
});
gallerySearch.addEventListener("input", renderGallery);

const galleryModal = $("#galleryModal");
const lightboxImg = $("#lightboxImg");
const lightboxThumbs = $("#lightboxThumbs");
const prevSlideBtn = $("#prevSlide");
const nextSlideBtn = $("#nextSlide");
let activeItem = null;
let slideIdx = 0;

function updateSlide() {
  if (!activeItem) return;
  const total = activeItem.slides.length;
  lightboxImg.src = activeItem.slides[slideIdx];
  $("#lightboxCounter").textContent = total > 1 ? `Slide ${slideIdx + 1} / ${total}` : "Pieza individual";
  prevSlideBtn.hidden = total <= 1;
  nextSlideBtn.hidden = total <= 1;
  $$(".lightbox-thumb", lightboxThumbs).forEach((t, i) => t.classList.toggle("is-active", i === slideIdx));
}
function openGalleryModal(id) {
  activeItem = GALLERY_ITEMS.find((x) => x.id === id);
  if (!activeItem) return;
  slideIdx = 0;
  $("#lightboxTag").textContent = `${activeItem.type.toUpperCase()} · ${activeItem.subtitle.toUpperCase()}`;
  $("#lightboxTitle").textContent = activeItem.title;
  $("#lightboxDesc").textContent = activeItem.desc;
  lightboxThumbs.innerHTML = activeItem.slides.length > 1
    ? activeItem.slides.map((s, i) => `<button class="lightbox-thumb ${i === 0 ? "is-active" : ""}" data-slide="${i}"><img src="${s}" alt="" /></button>`).join("")
    : "";
  updateSlide();
  galleryModal.classList.add("is-open");
  galleryModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeGalleryModal() {
  galleryModal.classList.remove("is-open");
  galleryModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

galleryGrid.addEventListener("click", (e) => {
  const card = e.target.closest("[data-item-id]");
  if (card) openGalleryModal(card.dataset.itemId);
});
prevSlideBtn.addEventListener("click", () => { slideIdx = (slideIdx - 1 + activeItem.slides.length) % activeItem.slides.length; updateSlide(); });
nextSlideBtn.addEventListener("click", () => { slideIdx = (slideIdx + 1) % activeItem.slides.length; updateSlide(); });
lightboxThumbs.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-slide]");
  if (btn) { slideIdx = Number(btn.dataset.slide); updateSlide(); }
});

$$("[data-close-modal]").forEach((el) => el.addEventListener("click", () => {
  if (el.dataset.closeModal === "videoModal") closeVideoModal();
  if (el.dataset.closeModal === "galleryModal") closeGalleryModal();
}));

document.addEventListener("keydown", (e) => {
  if (videoModal.classList.contains("is-open")) {
    if (e.key === "Escape") closeVideoModal();
    if (e.key === "ArrowLeft") openVideoModal(currentVideoIdx - 1);
    if (e.key === "ArrowRight") openVideoModal(currentVideoIdx + 1);
  } else if (galleryModal.classList.contains("is-open")) {
    if (e.key === "Escape") closeGalleryModal();
    if (e.key === "ArrowLeft" && activeItem?.slides.length > 1) { slideIdx = (slideIdx - 1 + activeItem.slides.length) % activeItem.slides.length; updateSlide(); }
    if (e.key === "ArrowRight" && activeItem?.slides.length > 1) { slideIdx = (slideIdx + 1) % activeItem.slides.length; updateSlide(); }
  }
});

// Data Lab
function renderLabPhase(idx) {
  const p = LAB_PHASES[idx];
  $("#labBadge").textContent = p.badge;
  $("#labTitle").textContent = p.title;
  $("#labDesc").textContent = p.desc;
  $("#labList").innerHTML = p.items.map((it) => `<li>${it}</li>`).join("");
  $("#barsViz").innerHTML = p.bars.map((b) => `
    <div class="bar-row">
      <div class="bar-row__head"><span>${b.label}</span><strong>${b.value}%</strong></div>
      <div class="bar-row__track"><div class="bar-row__fill" style="width:0%; background:${b.color}" data-w="${b.value}%"></div></div>
    </div>
  `).join("");
  requestAnimationFrame(() => $$(".bar-row__fill").forEach((bar) => { bar.style.width = bar.dataset.w; }));
}
renderLabPhase(0);
$$("#labTabs .lab-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    $$("#labTabs .lab-tab").forEach((t) => t.classList.remove("is-active"));
    tab.classList.add("is-active");
    renderLabPhase(Number(tab.dataset.phase));
  });
});

// Service picker -> WhatsApp
const whatsappCta = $("#whatsappCta");
$$("#servicePicker .service-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    $$("#servicePicker .service-chip").forEach((c) => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    const msg = encodeURIComponent(`Hola Antonio, vi tu portafolio y me interesa conversar sobre ${chip.dataset.service}.`);
    whatsappCta.href = `https://wa.me/573197802621?text=${msg}`;
  });
});
