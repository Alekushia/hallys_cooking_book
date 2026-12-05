// ===================================================================
// Hally's Cooking Book — Base de données des recettes
// Chaque ingrédient a une "clé" (key) utilisée pour le matching avec
// le garde-manger, et un texte d'affichage (qty) avec la quantité.
// ===================================================================

const CUISINES = [
  { key: "francaise", label: "Française" },
  { key: "chinoise", label: "Chinoise" },
  { key: "japonaise", label: "Japonaise" },
  { key: "coreenne", label: "Coréenne" },
  { key: "asie-du-sud-est", label: "Asie du Sud-Est" },
  { key: "americaine", label: "Américaine" },
  { key: "africaine", label: "Africaine" },
  { key: "monde", label: "Autour du monde" },
];

const DIFFICULTES = [
  { key: "facile", label: "Facile" },
  { key: "moyen", label: "Moyen" },
  { key: "difficile", label: "Difficile" },
];

// Liste "maître" des ingrédients, par catégories, pour la page Garde-manger.
const PANTRY_CATEGORIES = [
  {
    label: "Féculents & bases",
    items: ["riz", "riz basmati", "riz à sushi", "riz long", "riz gluant", "pâtes", "nouilles de riz", "nouilles udon", "nouilles soba", "vermicelles de riz", "farine", "farine de riz", "farine de maïs", "boulgour", "quinoa", "pain", "pain à burger", "pommes de terre", "patate douce", "igname", "couscous", "lentilles", "pois chiches", "haricots rouges", "haricots blancs", "haricots noirs", "tortillas"]
  },
  {
    label: "Viandes, poissons & protéines",
    items: ["poulet", "bœuf", "porc", "agneau", "canard", "crevettes", "saumon", "thon", "poisson blanc", "poisson fumé", "œufs", "tofu", "lardons", "jambon", "saucisse", "saucisse fumée", "chorizo"]
  },
  {
    label: "Légumes & herbes",
    items: ["ail", "oignon", "échalote", "gingembre", "citron", "citron vert", "tomates", "carottes", "oignons verts", "poireaux", "champignons", "aubergine", "courgette", "poivron", "poivron vert", "chou", "chou chinois", "maïs", "avocat", "céleri", "radis", "concombre", "épinards", "pousses de soja", "brocoli", "navet", "fenouil", "betterave", "haricots verts", "bananes plantain", "coriandre fraîche", "basilic", "basilic thaï", "menthe fraîche", "persil", "thym", "laurier", "citronnelle", "citron confit", "gombo"]
  },
  {
    label: "Produits laitiers",
    items: ["lait", "crème fraîche", "beurre", "fromage", "parmesan", "mozzarella", "feta", "mascarpone", "yaourt", "lait de coco"]
  },
  {
    label: "Épices, sauces & condiments",
    items: ["huile d'olive", "huile de sésame", "huile neutre", "vinaigre", "vinaigre de riz", "sauce soja", "sauce poisson", "sauce huître", "sauce hoisin", "sauce bbq", "sauce worcestershire", "pâte de curry rouge", "pâte de curry vert", "pâte miso", "gochujang", "gochugaru", "doenjang", "mirin", "bouillon dashi", "cumin", "paprika", "curcuma", "cannelle", "cinq épices", "garam masala", "safran", "piment", "piment d'Espelette", "graines de sésame", "cacahuètes", "beurre de cacahuète", "noix de coco râpée", "moutarde", "mayonnaise", "ketchup", "tahini", "tamarin", "sucre de palme", "chapelure", "panko", "kimchi", "nori", "olives", "noix", "amandes", "sel", "poivre", "sucre"]
  },
  {
    label: "Sucré & pâtisserie",
    items: ["chocolat", "chocolat blanc", "vanille", "miel", "sirop d'érable", "levure chimique", "levure boulangère", "pommes", "bananes", "dattes", "pruneaux", "raisins secs", "poudre d'amandes", "café", "sucre"]
  },
];
