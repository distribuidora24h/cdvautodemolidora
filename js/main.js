document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("menu");

  const setMenu = open => {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  };
  toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 8), { passive: true });

  document.querySelectorAll("[data-wa]").forEach(b => b.addEventListener("click", () => openWhatsApp()));

  // Dados de contato (preenchidos a partir de SITE_CONFIG)
  const cfg = SITE_CONFIG;
  document.querySelectorAll("[data-cfg]").forEach(el => {
    const v = cfg[el.dataset.cfg];
    if (v) el.textContent = v;
  });
  if (cfg.socials.length) {
    const box = document.getElementById("socials");
    box.textContent = "";
    cfg.socials.forEach((s, i) => {
      if (i) box.append(" · ");
      const a = document.createElement("a");
      a.href = s.url; a.textContent = s.label; a.target = "_blank"; a.rel = "noopener";
      box.appendChild(a);
    });
  }
  if (cfg.mapEmbedUrl) {
    const box = document.getElementById("mapBox");
    box.textContent = "";
    const f = document.createElement("iframe");
    f.src = cfg.mapEmbedUrl; f.title = "Localização da CDV Auto Demolidora"; f.loading = "lazy";
    box.appendChild(f);
  }

  // Formulário de orçamento
  document.getElementById("quoteForm").addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target, veiculo = f.veiculo.value.trim(), peca = f.peca.value.trim();
    const err = document.getElementById("quoteError");
    err.hidden = !!(veiculo && peca);
    if (err.hidden === false) return;
    openWhatsApp(`Olá! Procuro a peça ${peca} para o veículo ${veiculo}. Gostaria de consultar disponibilidade e valor na CDV Auto Demolidora.`);
  });

  document.getElementById("year").textContent = new Date().getFullYear();
  initCatalog();
});
