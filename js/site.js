// Product data. Prices are placeholders; descriptions only state what the photographs show.
const PRODUCTS = [
  {
    id: "a", type: "earrings", name: "Malachite drop earrings", price: 85,
    desc: "A short column of green and black banded beads, glossy black rondelles and polished silver spacers, ending in a bright green rondelle.",
    details: [["Materials", "Green and black malachite-pattern beads, black rondelles, silver-tone spacers"], ["Fastening", "French hook ear wires with clear stoppers"], ["Length", "To be confirmed"]],
  },
  {
    id: "b", type: "necklaces", name: "Green and black necklace", price: 165,
    desc: "Three bright green rondelles at the centre, flanked by glossy black ovals, banded green bars and round green beads, finishing in paperclip chain.",
    details: [["Materials", "Green rondelles, malachite-pattern bars, black beads, steel heishi spacers"], ["Fastening", "Steel lobster clasp on paperclip chain"], ["Length", "To be confirmed"]],
  },
  {
    id: "c", type: "earrings", name: "Teal glass chain earrings", price: 120,
    desc: "An oval teal glass bead with silver-foil depth, a drop of paperclip chain, and a column of pale aqua, blush and cream stones.",
    details: [["Materials", "Foil glass bead, paperclip chain, pale aqua, blush and cream stones"], ["Fastening", "French hook ear wires"], ["Length", "To be confirmed"]],
  },
  {
    id: "d", type: "earrings", name: "Lava stone disc earrings", price: 95,
    desc: "Porous black lava stone above a slim silver bar, two engraved black beads and a hammered silver disc.",
    details: [["Materials", "Lava stone, engraved black beads, hammered silver-tone disc"], ["Fastening", "French hook ear wires with clear stoppers"], ["Length", "To be confirmed"]],
  },
];

const money = (n) => `$${n}`;
const byId = (id) => PRODUCTS.find((p) => p.id === id);

// Bag count kept in this browser only (no checkout yet).
function readBag() {
  try { return JSON.parse(localStorage.getItem("bag") || "[]"); } catch { return []; }
}
function writeBag(items) {
  try { localStorage.setItem("bag", JSON.stringify(items)); } catch { /* storage unavailable */ }
}
function renderBagCount() {
  const el = document.querySelector("[data-bag-count]");
  if (el) el.textContent = readBag().length;
}

function cellHTML(p) {
  return `
    <a class="cell" href="product.html?p=${p.id}" data-type="${p.type}">
      <div class="frame">
        <img class="main" src="img/${p.id}-stone.jpg" alt="${p.name} on stone" loading="lazy" width="1200" height="1500">
        <img class="alt" src="img/${p.id}-01.jpg" alt="" loading="lazy" width="1200" height="1200">
      </div>
      <div class="meta"><span class="name">${p.name}</span><span class="price">${money(p.price)}</span></div>
    </a>`;
}

function renderGrid() {
  const grid = document.querySelector("[data-grid]");
  if (!grid) return;
  grid.innerHTML = PRODUCTS.map(cellHTML).join("");

  const count = document.querySelector("[data-count]");
  const buttons = document.querySelectorAll("[data-filter]");
  const apply = (type) => {
    let shown = 0;
    grid.querySelectorAll(".cell").forEach((c) => {
      const on = type === "all" || c.dataset.type === type;
      c.hidden = !on;
      if (on) shown++;
    });
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === type)));
    if (count) count.textContent = `${shown} ${shown === 1 ? "piece" : "pieces"}`;
  };
  buttons.forEach((b) => b.addEventListener("click", () => apply(b.dataset.filter)));
  apply("all");
}

function renderProduct() {
  const root = document.querySelector("[data-product]");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("p");
  const p = byId(id) || PRODUCTS[0];
  document.title = `${p.name} — LisaGems`;

  const shots = [
    ["stone", `${p.name} on stone`, "wide"],
    ["01", `${p.name}, front view`, ""],
    ["02", `${p.name}, three-quarter view`, ""],
    ["03", `${p.name}, close detail`, ""],
    ["04", `${p.name}, fastening detail`, ""],
    ["05", `${p.name}, worn`, "wide"],
    ["05b", `${p.name}, worn`, ""],
    ["05c", `${p.name}, worn`, ""],
  ];
  root.querySelector(".gallery").innerHTML = shots
    .map(([s, alt, cls]) => `<figure class="${cls}"><img src="img/${p.id}-${s}.jpg" alt="${alt}" ${s === "stone" ? "" : 'loading="lazy"'}></figure>`)
    .join("");

  root.querySelector("h1").textContent = p.name;
  root.querySelector(".price").textContent = money(p.price);
  root.querySelector(".desc").textContent = p.desc;
  root.querySelector("dl").innerHTML = p.details
    .map(([k, v]) => `<div class="row"><dt>${k}</dt><dd>${v}</dd></div>`)
    .join("");

  const btn = root.querySelector("[data-add]");
  const status = root.querySelector(".status");
  btn.addEventListener("click", () => {
    const bag = readBag();
    bag.push(p.id);
    writeBag(bag);
    renderBagCount();
    btn.textContent = "Added to bag";
    status.textContent = `${p.name} added to bag.`;
  });

  const more = document.querySelector("[data-more]");
  if (more) more.innerHTML = PRODUCTS.filter((x) => x.id !== p.id).slice(0, 3).map(cellHTML).join("") + '<div class="cell" aria-hidden="true"></div>';
}

renderBagCount();
renderGrid();
renderProduct();
