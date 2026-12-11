/* Catálogo. Para adicionar, editar ou remover peças, altere apenas a lista CATALOG.
   Campos: id, name, category, vehicle, brand, application, code, image, demo.
   Use demo:false nos itens reais. image: caminho em assets/images/products/ (vazio = espaço reservado). */
const VEHICLE_TYPES = ["Carros", "Motos", "Caminhões", "Utilitários", "Outros"];

const CATALOG = [
  { id: 1, name: "Item demonstrativo 1", category: "Categoria", vehicle: "Carros", brand: "", application: "", code: "", image: "", demo: true },
  { id: 2, name: "Item demonstrativo 2", category: "Categoria", vehicle: "Motos", brand: "", application: "", code: "", image: "", demo: true },
  { id: 3, name: "Item demonstrativo 3", category: "Categoria", vehicle: "Caminhões", brand: "", application: "", code: "", image: "", demo: true },
  { id: 4, name: "Item demonstrativo 4", category: "Categoria", vehicle: "Utilitários", brand: "", application: "", code: "", image: "", demo: true },
  { id: 5, name: "Item demonstrativo 5", category: "Categoria", vehicle: "Outros", brand: "", application: "", code: "", image: "", demo: true },
  { id: 6, name: "Item demonstrativo 6", category: "Categoria", vehicle: "Carros", brand: "", application: "", code: "", image: "", demo: true }
];

const catalogState = { vehicle: "Todos", query: "" };

function normalize(s) {
  return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function filterProducts(list, vehicle, query) {
  const q = normalize(query);
  return list.filter(p => {
    if (vehicle !== "Todos" && p.vehicle !== vehicle) return false;
    if (!q) return true;
    return normalize([p.name, p.category, p.vehicle, p.brand, p.application, p.code].join(" ")).includes(q);
  });
}

function productCard(p) {
  const li = document.createElement("article");
  li.className = "item";

  const thumb = document.createElement("div");
  thumb.className = "thumb";
  if (p.image) {
    const img = document.createElement("img");
    img.src = p.image; img.alt = p.name; img.loading = "lazy"; img.width = 600; img.height = 450;
    img.onerror = () => { img.remove(); thumb.insertAdjacentHTML("beforeend", '<span class="ph">Foto a incluir</span>'); };
    thumb.appendChild(img);
  } else {
    thumb.innerHTML = '<span class="ph">Foto a incluir</span>';
  }
  if (p.demo) {
    const tag = document.createElement("span");
    tag.className = "tag"; tag.textContent = "Demonstrativo";
    thumb.appendChild(tag);
  }

  const cat = document.createElement("p");
  cat.className = "cat"; cat.textContent = `${p.category} · ${p.vehicle}`;
  const h = document.createElement("h3"); h.textContent = p.name;

  const meta = document.createElement("p");
  meta.className = "meta";
  meta.textContent = [p.brand, p.application, p.code && `Ref. ${p.code}`].filter(Boolean).join(" · ") || "Informações a confirmar";

  const btn = document.createElement("button");
  btn.type = "button"; btn.className = "btn btn-dark btn-sm";
  btn.textContent = "Consultar disponibilidade";
  btn.addEventListener("click", () => openWhatsApp(productMessage(p.name)));

  li.append(thumb, cat, h, meta, btn);
  return li;
}

function renderCatalog() {
  const grid = document.getElementById("catalogGrid");
  const items = filterProducts(CATALOG, catalogState.vehicle, catalogState.query);
  grid.replaceChildren(...items.map(productCard));
  document.getElementById("emptyState").hidden = items.length > 0;
  document.getElementById("resultCount").textContent =
    items.length === 1 ? "1 peça encontrada" : `${items.length} peças encontradas`;
}

function initCatalog() {
  const box = document.getElementById("filters");
  ["Todos", ...VEHICLE_TYPES].forEach(type => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "chip"; b.textContent = type;
    b.setAttribute("aria-pressed", String(type === catalogState.vehicle));
    b.addEventListener("click", () => {
      catalogState.vehicle = type;
      box.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", String(c === b)));
      renderCatalog();
    });
    box.appendChild(b);
  });
  document.getElementById("searchInput").addEventListener("input", e => {
    catalogState.query = e.target.value; renderCatalog();
  });
  document.getElementById("askNotFound").addEventListener("click", () => {
    const q = catalogState.query.trim();
    openWhatsApp(q ? `Olá! Não encontrei "${q}" no catálogo da CDV Auto Demolidora. Poderiam verificar disponibilidade e valor?` : undefined);
  });
  renderCatalog();
}
