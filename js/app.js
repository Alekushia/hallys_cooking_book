// ===================================================================
// Hally's Cooking Book — Logique de l'application
// Pas de framework, pas de build : juste du JS vanilla + localStorage.
// ===================================================================

const STAPLES = ["sel", "poivre", "sucre", "huile d'olive", "huile neutre"];

const STORAGE_KEYS = {
  favorites: "hally_favorites",
  pantry: "hally_pantry",
};

// ------------------------- STATE -------------------------
let state = {
  view: "home",
  search: "",
  cuisine: "toutes",
  difficulty: "toutes",
  onlyPantryMatch: false,
  currentRecipeId: null,
};

function loadFavorites() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites)) || []; }
  catch (e) { return []; }
}
function saveFavorites(list) {
  localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(list));
}
function loadPantry() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.pantry)) || []; }
  catch (e) { return []; }
}
function savePantry(list) {
  localStorage.setItem(STORAGE_KEYS.pantry, JSON.stringify(list));
}

let favorites = loadFavorites();
let pantry = loadPantry();

// ------------------------- HELPERS -------------------------
function getRecipeById(id) {
  return RECIPES.find(r => r.id === id);
}

function requiredIngredients(recipe) {
  return recipe.ingredients.filter(i => !STAPLES.includes(i.key));
}

function matchPercent(recipe) {
  const req = requiredIngredients(recipe);
  if (req.length === 0) return 100;
  const pantrySet = new Set(pantry.map(normalize));
  const have = req.filter(i => pantrySet.has(normalize(i.key))).length;
  return Math.round((have / req.length) * 100);
}

function normalize(str) {
  return str.trim().toLowerCase();
}

function isFavorite(id) {
  return favorites.includes(id);
}

function toggleFavorite(id) {
  if (isFavorite(id)) {
    favorites = favorites.filter(f => f !== id);
  } else {
    favorites.push(id);
  }
  saveFavorites(favorites);
}

function difficultyMeta(key) {
  return DIFFICULTES.find(d => d.key === key) || { label: key };
}
function cuisineMeta(key) {
  return CUISINES.find(c => c.key === key) || { label: key };
}

function heartIcon(filled) {
  return `<svg viewBox="0 0 24 24" fill="${filled ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 20.5s-7.5-4.6-10-9.2C.4 7.8 2.3 4 6 4c2.1 0 3.6 1.1 6 3.5C14.4 5.1 15.9 4 18 4c3.7 0 5.6 3.8 4 7.3-2.5 4.6-10 9.2-10 9.2z"/>
  </svg>`;
}

// ------------------------- FILTERING -------------------------
function filteredRecipes() {
  const q = normalize(state.search);
  let list = RECIPES.filter(r => {
    if (q && !r.name.toLowerCase().includes(q) &&
        !r.ingredients.some(i => i.key.includes(q))) return false;
    if (state.cuisine !== "toutes" && r.cuisine !== state.cuisine) return false;
    if (state.difficulty !== "toutes" && r.difficulty !== state.difficulty) return false;
    if (state.onlyPantryMatch && matchPercent(r) < 50) return false;
    return true;
  });

  if (state.onlyPantryMatch) {
    list = list.slice().sort((a, b) => matchPercent(b) - matchPercent(a));
  }
  return list;
}

// ------------------------- RENDER: CHIPS -------------------------
function renderChips() {
  const cuisineRow = document.getElementById("chips-cuisine");
  const diffRow = document.getElementById("chips-difficulty");

  const cuisineChips = [{ key: "toutes", label: "Toutes" }, ...CUISINES];
  cuisineRow.innerHTML = cuisineChips.map(c => `
    <button class="chip ${state.cuisine === c.key ? "active" : ""}" data-filter="cuisine" data-value="${c.key}">
      ${c.label}
    </button>`).join("");

  const diffChips = [{ key: "toutes", label: "Toutes" }, ...DIFFICULTES];
  diffRow.innerHTML = diffChips.map(d => `
    <button class="chip ${state.difficulty === d.key ? "active" : ""}" data-filter="difficulty" data-value="${d.key}">
      ${d.label}
    </button>`).join("");

  document.getElementById("toggle-pantry-match").classList.toggle("active", state.onlyPantryMatch);

  cuisineRow.querySelectorAll(".chip").forEach(btn => {
    btn.addEventListener("click", () => {
      state.cuisine = btn.dataset.value;
      renderChips();
      renderHome();
    });
  });
  diffRow.querySelectorAll(".chip").forEach(btn => {
    btn.addEventListener("click", () => {
      state.difficulty = btn.dataset.value;
      renderChips();
      renderHome();
    });
  });
}

// ------------------------- RENDER: RECIPE CARD -------------------------
function recipeImage(id) {
  return (typeof RECIPE_IMAGES !== "undefined" && RECIPE_IMAGES[id]) || null;
}

function recipeCardHTML(recipe) {
  const diff = difficultyMeta(recipe.difficulty);
  const cuis = cuisineMeta(recipe.cuisine);
  const pct = matchPercent(recipe);
  const showMatch = pantry.length > 0;
  const fav = isFavorite(recipe.id);
  const img = recipeImage(recipe.id);
  const visual = img
    ? `<img class="recipe-card-img" src="${img.src}" alt="${recipe.name}" loading="lazy" />`
    : `<div class="recipe-card-accent difficulty-${recipe.difficulty}"></div>`;
  return `
    <article class="recipe-card" data-id="${recipe.id}">
      <button class="fav-btn ${fav ? "is-fav" : ""}" data-fav-id="${recipe.id}" aria-label="Favori">
        ${heartIcon(fav)}
      </button>
      ${visual}
      <div class="recipe-card-body">
        <div class="recipe-card-name">${recipe.name}</div>
        <div class="recipe-card-meta">
          <span class="badge">${cuis.label}</span>
          <span class="badge difficulty-${recipe.difficulty}">${diff.label}</span>
          <span class="badge">${recipe.time} min</span>
          ${showMatch ? `<span class="badge match-badge">${pct}%</span>` : ""}
        </div>
      </div>
    </article>`;
}

function attachCardEvents(container) {
  container.querySelectorAll(".recipe-card").forEach(card => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".fav-btn")) return;
      openDetail(card.dataset.id);
    });
  });
  container.querySelectorAll(".fav-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(btn.dataset.favId);
      renderCurrentView();
    });
  });
}

// ------------------------- RENDER: HERO / SPOTLIGHT -------------------------
function renderHeroStats() {
  const el = document.getElementById("hero-stats");
  if (!el) return;
  el.innerHTML = `
    <div class="hero-stat"><strong>${RECIPES.length}</strong><span>recettes</span></div>
    <div class="hero-stat"><strong>${CUISINES.length}</strong><span>cuisines du monde</span></div>
    <div class="hero-stat"><strong>${DIFFICULTES.length}</strong><span>niveaux de difficulté</span></div>
  `;
}

function renderSpotlight() {
  const row = document.getElementById("spotlight-row");
  if (!row) return;
  const picks = CUISINES.map(c => {
    const candidates = RECIPES.filter(r => r.cuisine === c.key && r.difficulty === "facile");
    return (candidates[0] || RECIPES.find(r => r.cuisine === c.key));
  }).filter(Boolean);

  row.innerHTML = picks.map(recipe => {
    const cuis = cuisineMeta(recipe.cuisine);
    const img = recipeImage(recipe.id);
    const visual = img
      ? `<img class="spotlight-card-img" src="${img.src}" alt="${recipe.name}" loading="lazy" />`
      : `<div class="spotlight-card-img difficulty-${recipe.difficulty}"></div>`;
    return `
      <article class="spotlight-card" data-id="${recipe.id}">
        ${visual}
        <div class="spotlight-card-body">
          <div class="spotlight-card-name">${recipe.name}</div>
          <div class="spotlight-card-cuisine">${cuis.label}</div>
        </div>
      </article>`;
  }).join("");

  row.querySelectorAll(".spotlight-card").forEach(card => {
    card.addEventListener("click", () => openDetail(card.dataset.id));
  });
}

// ------------------------- RENDER: HOME -------------------------
function renderHome() {
  const list = filteredRecipes();
  const grid = document.getElementById("recipe-grid");
  const empty = document.getElementById("home-empty");
  const count = document.getElementById("recipe-count");

  count.textContent = `${list.length} recette${list.length > 1 ? "s" : ""} trouvée${list.length > 1 ? "s" : ""}`;

  if (list.length === 0) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
  } else {
    empty.classList.add("hidden");
    grid.innerHTML = list.map(recipeCardHTML).join("");
    attachCardEvents(grid);
  }
}

// ------------------------- RENDER: DETAIL -------------------------
function openDetail(id) {
  state.currentRecipeId = id;
  renderDetail();
  switchView("detail");
}

function renderDetail() {
  const recipe = getRecipeById(state.currentRecipeId);
  if (!recipe) return;
  const diff = difficultyMeta(recipe.difficulty);
  const cuis = cuisineMeta(recipe.cuisine);
  const pantrySet = new Set(pantry.map(normalize));

  const ingredientsHTML = recipe.ingredients.map(ing => {
    const have = STAPLES.includes(ing.key) || pantrySet.has(normalize(ing.key));
    return `<li><span class="ing-dot ${have ? "have" : ""}"></span> ${ing.qty}</li>`;
  }).join("");

  const stepsHTML = recipe.steps.map(s => `<li>${s}</li>`).join("");

  const fav = isFavorite(recipe.id);
  const img = recipeImage(recipe.id);
  const heroInner = `
      <button class="detail-fav-btn ${fav ? "is-fav" : ""}" id="detail-fav-btn">${heartIcon(fav)}</button>
      <h2>${recipe.name}</h2>
      <div class="detail-badges">
        <span class="badge">${cuis.label}</span>
        <span class="badge difficulty-${recipe.difficulty}">${diff.label}</span>
        <span class="badge">${recipe.time} min</span>
        <span class="badge">${recipe.servings} pers.</span>
      </div>`;

  const heroHTML = img
    ? `<div class="detail-hero has-img">
         <img class="detail-hero-img" src="${img.src}" alt="${recipe.name}" />
         <div class="detail-hero-inner">${heroInner}</div>
       </div>
       ${img.credit ? `<p class="image-credit">${img.credit}</p>` : ""}`
    : `<div class="detail-hero">${heroInner}</div>`;

  document.getElementById("detail-content").innerHTML = `
    ${heroHTML}

    <div class="detail-section">
      <h3>Ingrédients</h3>
      <ul class="ingredient-list">${ingredientsHTML}</ul>
    </div>

    <div class="detail-section">
      <h3>Étapes</h3>
      <ol class="steps-list">${stepsHTML}</ol>
    </div>

    <div class="tip-box">
      <span class="tip-label">Astuce</span>
      <p>${recipe.tip.replace(/^Astuce\s*:\s*/i, "")}</p>
    </div>
  `;

  document.getElementById("detail-fav-btn").addEventListener("click", () => {
    toggleFavorite(recipe.id);
    renderDetail();
  });
}

// ------------------------- RENDER: PANTRY -------------------------
function renderPantry() {
  const container = document.getElementById("pantry-categories");
  const pantrySet = new Set(pantry.map(normalize));

  container.innerHTML = PANTRY_CATEGORIES.map(cat => `
    <div class="pantry-category">
      <h4>${cat.label}</h4>
      <div class="pantry-items">
        ${cat.items.map(item => `
          <button class="pantry-item-chip ${pantrySet.has(normalize(item)) ? "checked" : ""}" data-item="${item}">
            ${item}
          </button>
        `).join("")}
      </div>
    </div>
  `).join("");

  container.querySelectorAll(".pantry-item-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      togglePantryItem(btn.dataset.item);
      renderPantry();
    });
  });
}

function togglePantryItem(item) {
  const norm = normalize(item);
  const idx = pantry.findIndex(p => normalize(p) === norm);
  if (idx >= 0) pantry.splice(idx, 1);
  else pantry.push(item);
  savePantry(pantry);
}

// ------------------------- RENDER: FAVORITES -------------------------
function renderFavorites() {
  const grid = document.getElementById("favorites-grid");
  const empty = document.getElementById("favorites-empty");
  const favRecipes = favorites.map(getRecipeById).filter(Boolean);

  if (favRecipes.length === 0) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
  } else {
    empty.classList.add("hidden");
    grid.innerHTML = favRecipes.map(recipeCardHTML).join("");
    attachCardEvents(grid);
  }
}

// ------------------------- VIEW SWITCHING -------------------------
function switchView(view) {
  state.view = view;
  document.querySelectorAll(".view").forEach(v => v.classList.add("hidden"));
  document.getElementById(`view-${view}`).classList.remove("hidden");

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });

  renderCurrentView();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function renderCurrentView() {
  if (state.view === "home") renderHome();
  else if (state.view === "detail") renderDetail();
  else if (state.view === "pantry") renderPantry();
  else if (state.view === "favorites") renderFavorites();
}

// ------------------------- INIT / EVENTS -------------------------
function init() {
  renderHeroStats();
  renderSpotlight();
  renderChips();
  renderHome();

  document.getElementById("search-input").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderHome();
  });

  document.getElementById("toggle-pantry-match").addEventListener("click", () => {
    state.onlyPantryMatch = !state.onlyPantryMatch;
    renderChips();
    renderHome();
  });

  document.getElementById("back-from-detail").addEventListener("click", () => {
    switchView("home");
  });

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.getElementById("pantry-custom-add-btn").addEventListener("click", addCustomPantryItem);
  document.getElementById("pantry-custom-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") addCustomPantryItem();
  });

  document.getElementById("pantry-see-suggestions").addEventListener("click", () => {
    state.onlyPantryMatch = true;
    switchView("home");
    renderChips();
  });

  document.getElementById("pantry-clear").addEventListener("click", () => {
    if (confirm("Vider tout ton garde-manger ?")) {
      pantry = [];
      savePantry(pantry);
      renderPantry();
    }
  });
}

function addCustomPantryItem() {
  const input = document.getElementById("pantry-custom-input");
  const value = input.value.trim();
  if (!value) return;
  if (!pantry.some(p => normalize(p) === normalize(value))) {
    pantry.push(value);
    savePantry(pantry);
  }
  input.value = "";
  renderPantry();
}

document.addEventListener("DOMContentLoaded", init);
