// Recettes coreenne — générées/complétées pour Hally's Cooking Book
const RECIPES_COREENNE = [
  {
    "id": "bibimbap",
    "name": "Bibimbap",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 40,
    "servings": 2,
    "ingredients": [
      { "key": "riz", "qty": "2 bols de riz" },
      { "key": "bœuf", "qty": "200 g de bœuf émincé" },
      { "key": "carottes", "qty": "1 carotte" },
      { "key": "champignons", "qty": "handful de champignons" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "kimchi", "qty": "100 g de kimchi" },
      { "key": "gochujang (pâte de piment coréen)", "qty": "2 c. à soupe de gochujang" },
      { "key": "huile de sésame", "qty": "1 c. à soupe d'huile de sésame" }
    ],
    "steps": [
      "Fais revenir séparément le bœuf, la carotte en lanières et les champignons.",
      "Fais cuire un œuf au plat par personne, jaune encore coulant.",
      "Dépose le riz chaud dans un bol.",
      "Dispose en rosace le bœuf, les légumes, le kimchi et l'œuf au plat sur le riz.",
      "Ajoute le gochujang et l'huile de sésame, mélange bien avant de manger."
    ],
    "tip": "Le secret du bibimbap, c'est de bien tout mélanger juste avant de déguster, comme une palette de couleurs."
  },
  {
    "id": "bokkeumbap-kimchi",
    "name": "Riz sauté au kimchi (kimchi bokkeumbap)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 20,
    "servings": 2,
    "ingredients": [
      { "key": "riz", "qty": "300 g de riz cuit" },
      { "key": "kimchi", "qty": "150 g de kimchi" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "huile de sésame", "qty": "1 c. à soupe d'huile de sésame" }
    ],
    "steps": [
      "Fais revenir le kimchi coupé en petits morceaux 2-3 min dans un peu d'huile.",
      "Ajoute le riz et fais sauter 4-5 min en mélangeant bien.",
      "Pousse le riz sur le côté, casse les œufs et fais-les brouiller ou en œuf au plat.",
      "Mélange le tout, ajoute un filet d'huile de sésame.",
      "Parsème d'oignons verts ciselés avant de servir."
    ],
    "tip": "Astuce : plus le kimchi est vieux et fermenté, plus ce plat aura du caractère."
  },
  {
    "id": "bulgogi",
    "name": "Bulgogi (bœuf mariné grillé)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 30,
    "servings": 4,
    "ingredients": [
      { "key": "bœuf", "qty": "500 g de bœuf fin (type bavette)" },
      { "key": "sauce soja", "qty": "4 c. à soupe de sauce soja" },
      { "key": "sucre", "qty": "2 c. à soupe de sucre" },
      { "key": "ail", "qty": "3 gousses d'ail" },
      { "key": "gingembre", "qty": "1 cm de gingembre" },
      { "key": "huile de sésame", "qty": "1 c. à soupe d'huile de sésame" },
      { "key": "oignon", "qty": "1 oignon" }
    ],
    "steps": [
      "Mélange sauce soja, sucre, ail, gingembre et huile de sésame pour la marinade.",
      "Ajoute le bœuf coupé en fines lamelles, mélange bien et laisse mariner au moins 30 min (idéalement 2h).",
      "Émince l'oignon et fais-le revenir 2 min dans une poêle bien chaude.",
      "Ajoute le bœuf mariné et fais cuire à feu vif 4-5 min.",
      "Sers avec du riz et quelques légumes croquants."
    ],
    "tip": "Astuce : plus la viande marine longtemps, plus elle sera tendre et savoureuse."
  },
  {
    "id": "tteokbokki",
    "name": "Tteokbokki (gâteaux de riz épicés)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 25,
    "servings": 3,
    "ingredients": [
      { "key": "gâteaux de riz", "qty": "400 g de gâteaux de riz (tteok)" },
      { "key": "gochujang (pâte de piment coréen)", "qty": "2 c. à soupe de gochujang" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" },
      { "key": "sauce soja", "qty": "1 c. à soupe de sauce soja" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "bouillon de légumes", "qty": "30 cl de bouillon ou d'eau" }
    ],
    "steps": [
      "Si les gâteaux de riz sont durs, fais-les tremper 10 min dans l'eau tiède.",
      "Mélange le bouillon, le gochujang, le sucre et la sauce soja dans une poêle.",
      "Porte à ébullition puis ajoute les gâteaux de riz.",
      "Laisse mijoter 10 min en remuant, la sauce doit épaissir et enrober le riz.",
      "Parsème d'oignons verts avant de servir bien chaud."
    ],
    "tip": "Astuce : ce plat est traditionnellement bien épicé, ajuste la quantité de piment à ton goût."
  },
  {
    "id": "japchae",
    "name": "Japchae (nouilles de patate douce sautées)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 30,
    "servings": 3,
    "ingredients": [
      { "key": "nouilles de patate douce", "qty": "200 g de nouilles de patate douce (dangmyeon)" },
      { "key": "carottes", "qty": "1 carotte" },
      { "key": "champignons", "qty": "handful de champignons" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "sauce soja", "qty": "3 c. à soupe de sauce soja" },
      { "key": "huile de sésame", "qty": "1 c. à soupe d'huile de sésame" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" }
    ],
    "steps": [
      "Fais cuire les nouilles selon le paquet, égoutte et coupe-les si elles sont trop longues.",
      "Fais revenir séparément la carotte, le poivron et les champignons en fines lanières.",
      "Mélange sauce soja, huile de sésame et sucre dans un grand bol.",
      "Ajoute les nouilles et les légumes dans le bol, mélange bien pour enrober.",
      "Fais réchauffer 2 min dans la poêle avant de servir."
    ],
    "tip": "Astuce : un plat tout en couleurs, prends le temps de bien le dresser dans l'assiette."
  },
  {
    "id": "co-kimchi-maison",
    "name": "Kimchi maison (chou nappa)",
    "cuisine": "coreenne",
    "difficulty": "difficile",
    "time": 90,
    "servings": 6,
    "ingredients": [
      { "key": "chou chinois", "qty": "1 gros chou chinois" },
      { "key": "sel", "qty": "100 g de gros sel" },
      { "key": "gochugaru (piment coréen en poudre)", "qty": "80 g de gochugaru" },
      { "key": "ail", "qty": "6 gousses d'ail" },
      { "key": "gingembre", "qty": "2 cm de gingembre" },
      { "key": "sauce poisson", "qty": "3 c. à soupe de sauce poisson" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" },
      { "key": "oignons verts", "qty": "4 oignons verts" }
    ],
    "steps": [
      "Coupe le chou en quartiers, sale généreusement entre les feuilles et laisse dégorger 2h, en retournant à mi-chemin.",
      "Rince le chou à l'eau claire 2-3 fois pour retirer l'excès de sel, puis égoutte bien.",
      "Mélange le gochugaru, l'ail et le gingembre écrasés, la sauce poisson et le sucre pour faire la pâte.",
      "Ajoute les oignons verts coupés en tronçons à la pâte.",
      "Enduis chaque feuille de chou de cette pâte avec les mains (utilise des gants).",
      "Tasse le kimchi dans un bocal propre, ferme et laisse fermenter 1 à 2 jours à température ambiante avant de passer au réfrigérateur."
    ],
    "tip": "Astuce : plus le kimchi fermente longtemps, plus il devient acidulé ; goûte-le régulièrement pour trouver le point qui te plaît."
  },
  {
    "id": "co-kkakdugi",
    "name": "Kkakdugi (kimchi de radis en cubes)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 40,
    "servings": 6,
    "ingredients": [
      { "key": "radis", "qty": "1 gros radis blanc (daikon)" },
      { "key": "sel", "qty": "2 c. à soupe de sel" },
      { "key": "gochugaru (piment coréen en poudre)", "qty": "4 c. à soupe de gochugaru" },
      { "key": "ail", "qty": "4 gousses d'ail" },
      { "key": "gingembre", "qty": "1 cm de gingembre" },
      { "key": "sauce poisson", "qty": "2 c. à soupe de sauce poisson" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" }
    ],
    "steps": [
      "Épluche le radis et coupe-le en petits cubes réguliers.",
      "Sale les cubes et laisse dégorger 30 min, puis égoutte sans rincer.",
      "Mélange le gochugaru, l'ail et le gingembre écrasés, la sauce poisson et le sucre.",
      "Enrobe bien les cubes de radis avec cette pâte.",
      "Tasse dans un bocal et laisse fermenter 1 jour à température ambiante avant de réfrigérer."
    ],
    "tip": "Astuce : coupe les cubes bien réguliers, ils fermenteront de façon homogène."
  },
  {
    "id": "co-oi-muchim",
    "name": "Oi muchim (salade de concombre épicée)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 10,
    "servings": 2,
    "ingredients": [
      { "key": "concombre", "qty": "2 concombres" },
      { "key": "gochugaru (piment coréen en poudre)", "qty": "1 c. à soupe de gochugaru" },
      { "key": "vinaigre de riz", "qty": "1 c. à soupe de vinaigre de riz" },
      { "key": "ail", "qty": "1 gousse d'ail" },
      { "key": "huile de sésame", "qty": "1 c. à café d'huile de sésame" },
      { "key": "sucre", "qty": "1 c. à café de sucre" }
    ],
    "steps": [
      "Coupe les concombres en fines rondelles ou demi-rondelles.",
      "Mélange le gochugaru, le vinaigre, l'ail écrasé, l'huile de sésame et le sucre.",
      "Verse la sauce sur les concombres et mélange bien.",
      "Laisse reposer 5-10 min au frais avant de servir."
    ],
    "tip": "Astuce : sers-la bien fraîche en accompagnement, elle équilibre bien les plats épicés."
  },
  {
    "id": "co-sigeumchi-namul",
    "name": "Sigeumchi namul (épinards assaisonnés)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 15,
    "servings": 2,
    "ingredients": [
      { "key": "épinards", "qty": "300 g d'épinards frais" },
      { "key": "ail", "qty": "1 gousse d'ail" },
      { "key": "huile de sésame", "qty": "1 c. à soupe d'huile de sésame" },
      { "key": "sauce soja", "qty": "1 c. à soupe de sauce soja" },
      { "key": "graines de sésame", "qty": "1 c. à café de graines de sésame" }
    ],
    "steps": [
      "Plonge les épinards 30 secondes dans l'eau bouillante salée.",
      "Égoutte-les et passe-les sous l'eau froide, puis presse pour retirer l'excès d'eau.",
      "Mélange avec l'ail écrasé, l'huile de sésame et la sauce soja.",
      "Parsème de graines de sésame avant de servir."
    ],
    "tip": "Astuce : presse bien les épinards, un namul trop humide perd en texture."
  },
  {
    "id": "co-kongnamul-muchim",
    "name": "Kongnamul muchim (pousses de soja assaisonnées)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 15,
    "servings": 3,
    "ingredients": [
      { "key": "pousses de soja", "qty": "300 g de pousses de soja" },
      { "key": "ail", "qty": "1 gousse d'ail" },
      { "key": "huile de sésame", "qty": "1 c. à soupe d'huile de sésame" },
      { "key": "sel", "qty": "sel" },
      { "key": "graines de sésame", "qty": "1 c. à café de graines de sésame" }
    ],
    "steps": [
      "Fais cuire les pousses de soja 5 min à l'eau bouillante salée, à couvert.",
      "Égoutte-les bien.",
      "Mélange avec l'ail écrasé, l'huile de sésame, du sel et les graines de sésame.",
      "Sers à température ambiante ou frais en accompagnement."
    ],
    "tip": "Astuce : garde le couvercle pendant la cuisson pour éviter une odeur trop forte."
  },
  {
    "id": "co-pajeon",
    "name": "Pajeon (galette à la ciboule)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 25,
    "servings": 2,
    "ingredients": [
      { "key": "farine", "qty": "150 g de farine" },
      { "key": "oignons verts", "qty": "1 botte d'oignons verts" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "sauce soja", "qty": "pour la sauce : sauce soja, vinaigre" },
      { "key": "huile neutre", "qty": "2 c. à soupe d'huile" }
    ],
    "steps": [
      "Mélange la farine avec de l'eau froide pour obtenir une pâte fluide, ajoute l'œuf.",
      "Dispose les oignons verts entiers dans une poêle huilée bien chaude.",
      "Verse la pâte par-dessus pour les enrober.",
      "Fais cuire 4-5 min de chaque côté jusqu'à ce que la galette soit dorée et croustillante.",
      "Coupe en parts et sers avec une sauce soja-vinaigre."
    ],
    "tip": "Astuce : une poêle bien chaude dès le départ donne un bord plus croustillant."
  },
  {
    "id": "co-kimchijeon",
    "name": "Kimchijeon (galette au kimchi)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 20,
    "servings": 2,
    "ingredients": [
      { "key": "kimchi", "qty": "200 g de kimchi bien fermenté, haché" },
      { "key": "farine", "qty": "100 g de farine" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "huile neutre", "qty": "2 c. à soupe d'huile" }
    ],
    "steps": [
      "Mélange le kimchi haché, la farine, l'œuf et un peu du jus de kimchi pour obtenir une pâte.",
      "Fais chauffer l'huile dans une poêle.",
      "Verse la pâte en une galette fine.",
      "Fais cuire 3-4 min de chaque côté jusqu'à ce qu'elle soit dorée et croustillante."
    ],
    "tip": "Astuce : utilise un kimchi bien vieux et acidulé, c'est ce qui donne le plus de goût."
  },
  {
    "id": "co-haemul-pajeon",
    "name": "Haemul pajeon (galette aux fruits de mer)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 30,
    "servings": 3,
    "ingredients": [
      { "key": "farine", "qty": "150 g de farine" },
      { "key": "oignons verts", "qty": "1 botte d'oignons verts" },
      { "key": "crevettes", "qty": "100 g de crevettes" },
      { "key": "calamars", "qty": "100 g de calamars" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "huile neutre", "qty": "2 c. à soupe d'huile" }
    ],
    "steps": [
      "Mélange la farine avec de l'eau froide et l'œuf pour obtenir une pâte fluide.",
      "Ajoute les crevettes et calamars coupés en petits morceaux à la pâte.",
      "Dispose les oignons verts dans une poêle huilée bien chaude.",
      "Verse la pâte par-dessus et fais cuire 5 min de chaque côté jusqu'à ce que ce soit doré.",
      "Coupe en parts et sers avec une sauce soja-vinaigre."
    ],
    "tip": "Astuce : égoutte bien les fruits de mer avant de les ajouter pour une pâte qui ne soit pas détrempée."
  },
  {
    "id": "co-sundubu-jjigae",
    "name": "Sundubu jjigae (ragoût de tofu soyeux épicé)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 30,
    "servings": 2,
    "ingredients": [
      { "key": "tofu", "qty": "300 g de tofu soyeux" },
      { "key": "gochugaru (piment coréen en poudre)", "qty": "2 c. à soupe de gochugaru" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "oignon", "qty": "1/2 oignon" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "kimchi", "qty": "100 g de kimchi (facultatif)" },
      { "key": "huile de sésame", "qty": "1 c. à soupe d'huile de sésame" }
    ],
    "steps": [
      "Fais revenir l'oignon et l'ail avec le gochugaru dans l'huile de sésame 2 min.",
      "Ajoute le kimchi si tu en utilises, fais revenir encore 2 min.",
      "Ajoute de l'eau ou du bouillon et porte à ébullition.",
      "Ajoute le tofu soyeux en grosses cuillères, laisse mijoter 8-10 min.",
      "Casse l'œuf directement dans le ragoût bouillant juste avant de servir."
    ],
    "tip": "Astuce : sers-le très chaud, encore bouillonnant dans son petit pot en pierre si tu en as un."
  },
  {
    "id": "co-kimchi-jjigae",
    "name": "Kimchi jjigae (ragoût de kimchi)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 30,
    "servings": 3,
    "ingredients": [
      { "key": "kimchi", "qty": "300 g de kimchi bien fermenté" },
      { "key": "porc", "qty": "200 g de porc en morceaux" },
      { "key": "tofu", "qty": "200 g de tofu ferme" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "gochujang (pâte de piment coréen)", "qty": "1 c. à soupe de gochujang" }
    ],
    "steps": [
      "Fais revenir le porc avec le kimchi quelques minutes dans une casserole.",
      "Ajoute de l'eau pour couvrir et le gochujang.",
      "Laisse mijoter 15-20 min à couvert.",
      "Ajoute le tofu coupé en cubes et laisse chauffer 5 min.",
      "Parsème d'oignons verts avant de servir bien chaud avec du riz."
    ],
    "tip": "Astuce : un kimchi bien fermenté donnera un bouillon beaucoup plus savoureux."
  },
  {
    "id": "co-doenjang-jjigae",
    "name": "Doenjang jjigae (ragoût de pâte de soja fermentée)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 30,
    "servings": 3,
    "ingredients": [
      { "key": "doenjang (pâte de soja fermentée)", "qty": "2 c. à soupe de doenjang" },
      { "key": "tofu", "qty": "200 g de tofu ferme" },
      { "key": "courgette", "qty": "1 courgette" },
      { "key": "oignon", "qty": "1/2 oignon" },
      { "key": "champignons", "qty": "handful de champignons" },
      { "key": "piment", "qty": "1 piment vert (facultatif)" }
    ],
    "steps": [
      "Délaye le doenjang dans un peu d'eau chaude.",
      "Porte à ébullition avec l'oignon et les champignons.",
      "Ajoute la courgette coupée en demi-lunes, laisse mijoter 10 min.",
      "Ajoute le tofu en cubes et le piment, laisse chauffer 5 min.",
      "Sers bien chaud avec du riz blanc."
    ],
    "tip": "Astuce : le doenjang est salé, goûte avant de resaler le ragoût."
  },
  {
    "id": "co-budae-jjigae",
    "name": "Budae jjigae (ragoût de l'armée)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 35,
    "servings": 4,
    "ingredients": [
      { "key": "jambon", "qty": "200 g de jambon ou saucisses" },
      { "key": "kimchi", "qty": "200 g de kimchi" },
      { "key": "tofu", "qty": "150 g de tofu ferme" },
      { "key": "nouilles instantanées", "qty": "1 bloc de nouilles instantanées" },
      { "key": "gochujang (pâte de piment coréen)", "qty": "2 c. à soupe de gochujang" },
      { "key": "fromage", "qty": "1 tranche de fromage (facultatif)" }
    ],
    "steps": [
      "Dispose dans une grande casserole le jambon ou saucisses, le kimchi et le tofu en cubes.",
      "Ajoute le gochujang et couvre d'eau ou de bouillon.",
      "Porte à ébullition et laisse mijoter 15 min.",
      "Ajoute les nouilles instantanées et laisse cuire 3-4 min.",
      "Ajoute une tranche de fromage par-dessus juste avant de servir si tu aimes."
    ],
    "tip": "Astuce : ce plat convivial se mange souvent directement dans la casserole posée sur la table."
  },
  {
    "id": "co-samgyetang",
    "name": "Samgyetang (soupe au poulet entier et ginseng)",
    "cuisine": "coreenne",
    "difficulty": "difficile",
    "time": 100,
    "servings": 2,
    "ingredients": [
      { "key": "poulet entier", "qty": "1 petit poulet entier" },
      { "key": "riz gluant", "qty": "100 g de riz gluant" },
      { "key": "ail", "qty": "4 gousses d'ail" },
      { "key": "jujube séché", "qty": "4 jujubes séchés" },
      { "key": "ginseng frais", "qty": "1 racine de ginseng (facultatif)" },
      { "key": "gingembre", "qty": "1 cm de gingembre" }
    ],
    "steps": [
      "Fais tremper le riz gluant 30 min puis égoutte-le.",
      "Farcis le poulet avec le riz gluant, l'ail, le gingembre et le ginseng.",
      "Ferme l'ouverture avec un pique en bois.",
      "Place le poulet dans une grande casserole, couvre largement d'eau avec les jujubes.",
      "Porte à ébullition puis laisse mijoter à couvert 1h30 à feu doux.",
      "Sale juste avant de servir, le riz à l'intérieur doit être tendre."
    ],
    "tip": "Astuce : ce plat réconfortant traditionnel se mange souvent en été pour reprendre des forces."
  },
  {
    "id": "co-galbitang",
    "name": "Galbitang (soupe de côtes de bœuf)",
    "cuisine": "coreenne",
    "difficulty": "difficile",
    "time": 120,
    "servings": 4,
    "ingredients": [
      { "key": "côtes de bœuf", "qty": "800 g de côtes de bœuf" },
      { "key": "radis", "qty": "1/2 radis blanc" },
      { "key": "ail", "qty": "4 gousses d'ail" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "oignons verts", "qty": "2 oignons verts" }
    ],
    "steps": [
      "Fais tremper les côtes de bœuf 1h dans l'eau froide pour retirer le sang, en changeant l'eau.",
      "Blanchis-les 5 min dans l'eau bouillante puis rince.",
      "Place-les dans une grande casserole avec le radis, l'oignon et l'ail, couvre largement d'eau.",
      "Laisse mijoter à couvert 1h30 à 2h, en écumant régulièrement.",
      "Sale, poivre et parsème d'oignons verts avant de servir bien chaud."
    ],
    "tip": "Astuce : écume régulièrement le bouillon pour qu'il reste bien clair."
  },
  {
    "id": "co-miyeokguk",
    "name": "Miyeokguk (soupe d'algues)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 25,
    "servings": 3,
    "ingredients": [
      { "key": "algues wakamé", "qty": "20 g d'algues wakamé séchées" },
      { "key": "bœuf", "qty": "100 g de bœuf en petits morceaux" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "huile de sésame", "qty": "1 c. à soupe d'huile de sésame" }
    ],
    "steps": [
      "Fais tremper les algues 10 min dans l'eau froide puis égoutte et coupe-les.",
      "Fais revenir le bœuf et les algues avec l'huile de sésame et l'ail 3 min.",
      "Ajoute la sauce soja et couvre largement d'eau.",
      "Laisse mijoter 15 min à feu doux.",
      "Sale si besoin avant de servir."
    ],
    "tip": "Astuce : c'est la soupe traditionnelle du jour d'anniversaire en Corée."
  },
  {
    "id": "co-yukgaejang",
    "name": "Yukgaejang (soupe de bœuf épicée)",
    "cuisine": "coreenne",
    "difficulty": "difficile",
    "time": 90,
    "servings": 4,
    "ingredients": [
      { "key": "bœuf", "qty": "400 g de bœuf à mijoter" },
      { "key": "pousses de soja", "qty": "200 g de pousses de soja" },
      { "key": "oignons verts", "qty": "4 oignons verts" },
      { "key": "gochugaru (piment coréen en poudre)", "qty": "3 c. à soupe de gochugaru" },
      { "key": "ail", "qty": "4 gousses d'ail" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "œufs", "qty": "1 œuf (facultatif)" }
    ],
    "steps": [
      "Fais bouillir le bœuf 1h dans l'eau pour obtenir un bouillon, puis émiette la viande cuite.",
      "Fais revenir le gochugaru et l'ail dans un peu d'huile avec la viande émiettée.",
      "Verse le bouillon de cuisson, ajoute la sauce soja.",
      "Ajoute les pousses de soja et les oignons verts coupés en longs tronçons.",
      "Laisse mijoter 20 min, verse un filet d'œuf battu en fin de cuisson si tu veux."
    ],
    "tip": "Astuce : c'est un plat relevé et copieux, idéal les jours de grand froid."
  },
  {
    "id": "co-samgyeopsal",
    "name": "Samgyeopsal (poitrine de porc grillée)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 20,
    "servings": 3,
    "ingredients": [
      { "key": "porc", "qty": "500 g de poitrine de porc tranchée épaisse" },
      { "key": "ail", "qty": "4 gousses d'ail" },
      { "key": "sel", "qty": "sel, poivre" },
      { "key": "huile de sésame", "qty": "huile de sésame pour la sauce" }
    ],
    "steps": [
      "Sale et poivre les tranches de porc.",
      "Fais chauffer une poêle ou un grill bien chaud sans matière grasse (le porc rendra sa propre graisse).",
      "Fais griller les tranches 3-4 min de chaque côté jusqu'à ce qu'elles soient bien dorées.",
      "Grille aussi les gousses d'ail entières quelques minutes.",
      "Découpe en morceaux et sers avec une sauce à l'huile de sésame et sel, et des feuilles de salade pour envelopper."
    ],
    "tip": "Astuce : traditionnellement on enveloppe la viande dans une feuille de salade avec un peu de sauce."
  },
  {
    "id": "co-galbi",
    "name": "Galbi (côtes de bœuf marinées grillées)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "côtes de bœuf", "qty": "800 g de côtes de bœuf coupées fines" },
      { "key": "sauce soja", "qty": "5 c. à soupe de sauce soja" },
      { "key": "sucre", "qty": "3 c. à soupe de sucre" },
      { "key": "ail", "qty": "4 gousses d'ail" },
      { "key": "oignon", "qty": "1/2 oignon mixé" },
      { "key": "huile de sésame", "qty": "1 c. à soupe d'huile de sésame" }
    ],
    "steps": [
      "Mélange la sauce soja, le sucre, l'ail et l'oignon mixé pour la marinade.",
      "Ajoute l'huile de sésame et enrobe bien les côtes de bœuf.",
      "Laisse mariner au moins 1h, idéalement toute une nuit au réfrigérateur.",
      "Fais griller les côtes 3-4 min de chaque côté sur un grill ou une poêle bien chaude.",
      "Sers avec du riz et des légumes grillés."
    ],
    "tip": "Astuce : plus la marinade est longue, plus la viande sera tendre et parfumée."
  },
  {
    "id": "co-dak-galbi",
    "name": "Dak galbi (poulet épicé sauté)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 35,
    "servings": 3,
    "ingredients": [
      { "key": "poulet", "qty": "500 g de poulet en morceaux" },
      { "key": "gochujang (pâte de piment coréen)", "qty": "3 c. à soupe de gochujang" },
      { "key": "gâteaux de riz", "qty": "150 g de gâteaux de riz (facultatif)" },
      { "key": "chou", "qty": "1/4 de chou" },
      { "key": "patate douce", "qty": "1 patate douce" },
      { "key": "oignon", "qty": "1 oignon" }
    ],
    "steps": [
      "Mélange le gochujang avec un peu de sauce soja, ail et sucre pour la marinade, enrobe le poulet.",
      "Laisse mariner 20-30 min si possible.",
      "Fais revenir le poulet à feu vif 5 min dans une grande poêle.",
      "Ajoute le chou, la patate douce en tranches, l'oignon et les gâteaux de riz.",
      "Fais cuire 15 min en remuant régulièrement jusqu'à ce que tout soit cuit et bien enrobé de sauce."
    ],
    "tip": "Astuce : ajoute du fromage râpé à la fin pour une version plus gourmande."
  },
  {
    "id": "co-cheese-dakgalbi",
    "name": "Dak galbi au fromage",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "poulet", "qty": "500 g de poulet en morceaux" },
      { "key": "gochujang (pâte de piment coréen)", "qty": "3 c. à soupe de gochujang" },
      { "key": "chou", "qty": "1/4 de chou" },
      { "key": "patate douce", "qty": "1 patate douce" },
      { "key": "fromage", "qty": "150 g de mozzarella râpée" }
    ],
    "steps": [
      "Mélange le gochujang avec un peu de sauce soja, ail et sucre, enrobe le poulet et laisse mariner 20 min.",
      "Fais revenir le poulet à feu vif 5 min.",
      "Ajoute le chou et la patate douce en tranches, fais cuire 15 min en remuant.",
      "Pousse tout sur un côté de la poêle, parsème de fromage râpé de l'autre côté.",
      "Laisse fondre le fromage à couvert quelques minutes avant de servir en mélangeant le tout à table."
    ],
    "tip": "Astuce : une poêle large permet de bien faire fondre le fromage sans qu'il colle."
  },
  {
    "id": "co-jeyuk-bokkeum",
    "name": "Jeyuk bokkeum (porc sauté épicé)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 30,
    "servings": 3,
    "ingredients": [
      { "key": "porc", "qty": "400 g de porc émincé" },
      { "key": "gochujang (pâte de piment coréen)", "qty": "2 c. à soupe de gochujang" },
      { "key": "gochugaru (piment coréen en poudre)", "qty": "1 c. à soupe de gochugaru" },
      { "key": "ail", "qty": "3 gousses d'ail" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" }
    ],
    "steps": [
      "Mélange le gochujang, le gochugaru, l'ail écrasé et le sucre pour la marinade.",
      "Enrobe le porc de cette marinade, laisse reposer 20 min si possible.",
      "Fais revenir l'oignon émincé 2 min dans une poêle bien chaude.",
      "Ajoute le porc mariné et fais sauter à feu vif 6-8 min jusqu'à ce qu'il soit bien cuit.",
      "Sers avec du riz blanc et des feuilles de salade."
    ],
    "tip": "Astuce : un feu vif en fin de cuisson permet de bien caraméliser la sauce."
  },
  {
    "id": "co-ojingeo-bokkeum",
    "name": "Ojingeo bokkeum (calamars sautés épicés)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 25,
    "servings": 2,
    "ingredients": [
      { "key": "calamars", "qty": "400 g de calamars nettoyés" },
      { "key": "gochujang (pâte de piment coréen)", "qty": "2 c. à soupe de gochujang" },
      { "key": "gochugaru (piment coréen en poudre)", "qty": "1 c. à café de gochugaru" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "ail", "qty": "2 gousses d'ail" }
    ],
    "steps": [
      "Coupe les calamars en anneaux ou en lanières.",
      "Mélange le gochujang, le gochugaru et l'ail écrasé pour la sauce.",
      "Fais revenir l'oignon et le poivron 3 min dans une poêle chaude.",
      "Ajoute les calamars et la sauce, fais sauter à feu vif 4-5 min (pas plus pour éviter qu'ils deviennent caoutchouteux).",
      "Sers aussitôt avec du riz."
    ],
    "tip": "Astuce : ne fais pas trop cuire les calamars, ils doivent rester tendres."
  },
  {
    "id": "co-dakgangjeong",
    "name": "Dakgangjeong (poulet frit caramélisé épicé)",
    "cuisine": "coreenne",
    "difficulty": "difficile",
    "time": 45,
    "servings": 3,
    "ingredients": [
      { "key": "poulet", "qty": "500 g de poulet en petits morceaux" },
      { "key": "farine", "qty": "100 g de farine (ou maïzena)" },
      { "key": "gochujang (pâte de piment coréen)", "qty": "2 c. à soupe de gochujang" },
      { "key": "miel", "qty": "2 c. à soupe de miel" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "graines de sésame", "qty": "graines de sésame pour parsemer" }
    ],
    "steps": [
      "Enrobe les morceaux de poulet de farine.",
      "Fais-les frire dans l'huile chaude 6-8 min jusqu'à ce qu'ils soient bien dorés et croustillants, égoutte.",
      "Mélange le gochujang, le miel et l'ail dans une poêle, fais chauffer 2 min jusqu'à ce que ça épaississe.",
      "Ajoute le poulet frit et enrobe-le bien de sauce à feu vif pendant 1-2 min.",
      "Parsème de graines de sésame avant de servir."
    ],
    "tip": "Astuce : fais frire le poulet une seconde fois quelques secondes pour un résultat encore plus croustillant."
  },
  {
    "id": "co-yangnyeom-chicken",
    "name": "Yangnyeom chicken (poulet frit sauce épicée sucrée)",
    "cuisine": "coreenne",
    "difficulty": "difficile",
    "time": 50,
    "servings": 4,
    "ingredients": [
      { "key": "poulet", "qty": "600 g de poulet en morceaux" },
      { "key": "farine", "qty": "150 g de farine" },
      { "key": "gochujang (pâte de piment coréen)", "qty": "3 c. à soupe de gochujang" },
      { "key": "ketchup", "qty": "2 c. à soupe de ketchup" },
      { "key": "miel", "qty": "2 c. à soupe de miel" },
      { "key": "ail", "qty": "3 gousses d'ail" }
    ],
    "steps": [
      "Enrobe le poulet de farine et fais-le frire dans l'huile chaude 8-10 min jusqu'à ce qu'il soit doré et bien cuit.",
      "Égoutte sur du papier absorbant.",
      "Mélange le gochujang, le ketchup, le miel et l'ail dans une poêle, fais chauffer 2-3 min.",
      "Ajoute le poulet frit et mélange pour bien l'enrober de sauce.",
      "Sers aussitôt, bien chaud et croustillant."
    ],
    "tip": "Astuce : enrobe le poulet de sauce au tout dernier moment pour qu'il garde son croustillant."
  },
  {
    "id": "co-gimbap",
    "name": "Gimbap (riz roulé dans une algue)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 40,
    "servings": 3,
    "ingredients": [
      { "key": "riz", "qty": "400 g de riz cuit" },
      { "key": "nori", "qty": "4 feuilles de nori" },
      { "key": "carottes", "qty": "1 carotte" },
      { "key": "épinards", "qty": "100 g d'épinards" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "huile de sésame", "qty": "1 c. à soupe d'huile de sésame" }
    ],
    "steps": [
      "Assaisonne le riz chaud avec un peu de sel et d'huile de sésame, laisse tiédir.",
      "Fais revenir la carotte en bâtonnets, fais blanchir les épinards, prépare une omelette fine coupée en lanières.",
      "Étale une fine couche de riz sur une feuille de nori posée sur un tapis à sushi.",
      "Dispose les garnitures en ligne au centre.",
      "Roule fermement à l'aide du tapis, puis coupe en tranches avec un couteau humide."
    ],
    "tip": "Astuce : humidifie la lame du couteau entre chaque coupe pour des tranches bien nettes."
  },
  {
    "id": "co-chamchi-gimbap",
    "name": "Chamchi gimbap (gimbap au thon)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 35,
    "servings": 3,
    "ingredients": [
      { "key": "riz", "qty": "400 g de riz cuit" },
      { "key": "nori", "qty": "4 feuilles de nori" },
      { "key": "thon", "qty": "1 boîte de thon" },
      { "key": "carottes", "qty": "1 carotte" },
      { "key": "mayonnaise", "qty": "2 c. à soupe de mayonnaise" }
    ],
    "steps": [
      "Assaisonne le riz chaud avec un peu de sel et d'huile de sésame.",
      "Égoutte le thon et mélange-le avec la mayonnaise.",
      "Fais revenir la carotte en fins bâtonnets.",
      "Étale le riz sur une feuille de nori, dispose le thon et la carotte au centre.",
      "Roule fermement et coupe en tranches avec un couteau humide."
    ],
    "tip": "Astuce : égoutte bien le thon pour que le gimbap ne se détrempe pas."
  },
  {
    "id": "co-jeyuk-deopbap",
    "name": "Jeyuk deopbap (riz au porc épicé)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 30,
    "servings": 2,
    "ingredients": [
      { "key": "riz", "qty": "2 bols de riz" },
      { "key": "porc", "qty": "300 g de porc émincé" },
      { "key": "gochujang (pâte de piment coréen)", "qty": "2 c. à soupe de gochujang" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "chou", "qty": "quelques feuilles de chou émincé" }
    ],
    "steps": [
      "Mélange le gochujang et l'ail écrasé, enrobe le porc.",
      "Fais revenir le porc mariné à feu vif 6-8 min.",
      "Dispose le riz chaud dans un bol.",
      "Ajoute le chou émincé cru et le porc par-dessus.",
      "Sers avec un filet d'huile de sésame si tu en as."
    ],
    "tip": "Astuce : le chou cru apporte du croquant qui contraste bien avec le porc épicé."
  },
  {
    "id": "co-dolsot-bibimbap",
    "name": "Dolsot bibimbap (bibimbap en bol chaud)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 40,
    "servings": 2,
    "ingredients": [
      { "key": "riz", "qty": "2 bols de riz" },
      { "key": "bœuf", "qty": "150 g de bœuf émincé" },
      { "key": "épinards", "qty": "100 g d'épinards assaisonnés" },
      { "key": "carottes", "qty": "1 carotte" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "gochujang (pâte de piment coréen)", "qty": "2 c. à soupe de gochujang" },
      { "key": "huile de sésame", "qty": "1 c. à soupe d'huile de sésame" }
    ],
    "steps": [
      "Badigeonne un bol (en céramique épaisse si possible) d'huile de sésame et fais-le chauffer à feu vif.",
      "Dépose le riz chaud dans le bol brûlant, laisse 1-2 min sans bouger pour que le fond croustille.",
      "Dispose le bœuf sauté, les épinards, la carotte et l'œuf cru au centre.",
      "Ajoute le gochujang.",
      "Sers immédiatement et mélange à table, le riz du fond doit être bien croustillant."
    ],
    "tip": "Astuce : c'est le riz grillé au fond du bol brûlant qui fait tout le charme de ce plat."
  },
  {
    "id": "co-bibim-guksu",
    "name": "Bibim guksu (nouilles froides épicées)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 20,
    "servings": 2,
    "ingredients": [
      { "key": "nouilles de riz", "qty": "200 g de nouilles fines" },
      { "key": "gochujang (pâte de piment coréen)", "qty": "2 c. à soupe de gochujang" },
      { "key": "vinaigre de riz", "qty": "1 c. à soupe de vinaigre de riz" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" },
      { "key": "concombre", "qty": "1/2 concombre" },
      { "key": "œufs", "qty": "1 œuf dur" }
    ],
    "steps": [
      "Fais cuire les nouilles selon le paquet, puis rince-les à l'eau froide.",
      "Mélange le gochujang, le vinaigre et le sucre pour la sauce.",
      "Mélange les nouilles froides avec la sauce.",
      "Ajoute le concombre en fins bâtonnets.",
      "Dispose l'œuf dur coupé en deux par-dessus avant de servir bien frais."
    ],
    "tip": "Astuce : rince bien les nouilles à l'eau froide, c'est ce qui leur donne ce côté frais et ferme."
  },
  {
    "id": "co-naengmyeon",
    "name": "Naengmyeon (nouilles froides en bouillon)",
    "cuisine": "coreenne",
    "difficulty": "difficile",
    "time": 40,
    "servings": 2,
    "ingredients": [
      { "key": "nouilles de patate douce", "qty": "200 g de nouilles de sarrasin ou patate douce" },
      { "key": "bouillon de poulet", "qty": "50 cl de bouillon froid" },
      { "key": "vinaigre de riz", "qty": "2 c. à soupe de vinaigre de riz" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" },
      { "key": "concombre", "qty": "1/2 concombre" },
      { "key": "œufs", "qty": "1 œuf dur" }
    ],
    "steps": [
      "Prépare un bouillon de poulet ou de bœuf bien dégraissé, et laisse-le refroidir complètement (idéalement une nuit au réfrigérateur).",
      "Assaisonne le bouillon froid avec le vinaigre et le sucre.",
      "Fais cuire les nouilles selon le paquet, rince-les à l'eau glacée.",
      "Dispose les nouilles dans un bol, verse le bouillon glacé par-dessus.",
      "Garnis de concombre en fins bâtonnets et d'un demi-œuf dur."
    ],
    "tip": "Astuce : plus le bouillon est froid, plus ce plat est rafraîchissant, parfait en été."
  },
  {
    "id": "co-jjajangmyeon",
    "name": "Jjajangmyeon (nouilles sauce soja noire)",
    "cuisine": "coreenne",
    "difficulty": "difficile",
    "time": 35,
    "servings": 3,
    "ingredients": [
      { "key": "nouilles de riz", "qty": "300 g de nouilles épaisses fraîches" },
      { "key": "pâte de soja noire", "qty": "4 c. à soupe de pâte de soja noire (chunjang)" },
      { "key": "porc", "qty": "200 g de porc en dés" },
      { "key": "oignon", "qty": "2 oignons" },
      { "key": "courgette", "qty": "1 courgette" },
      { "key": "farine", "qty": "1 c. à soupe de farine (ou maïzena, pour épaissir)" }
    ],
    "steps": [
      "Fais revenir la pâte de soja noire quelques minutes dans un peu d'huile pour atténuer son amertume.",
      "Fais revenir le porc jusqu'à ce qu'il soit doré, ajoute l'oignon et la courgette en dés.",
      "Ajoute la pâte de soja revenue et un peu d'eau, laisse mijoter 15 min.",
      "Épaissis avec la farine délayée dans un peu d'eau froide.",
      "Fais cuire les nouilles, égoutte et nappe-les généreusement de sauce."
    ],
    "tip": "Astuce : fais bien revenir la pâte de soja noire au début, c'est l'étape qui développe toute sa saveur."
  },
  {
    "id": "co-jjamppong",
    "name": "Jjamppong (nouilles épicées aux fruits de mer)",
    "cuisine": "coreenne",
    "difficulty": "difficile",
    "time": 45,
    "servings": 3,
    "ingredients": [
      { "key": "nouilles de riz", "qty": "300 g de nouilles épaisses" },
      { "key": "crevettes", "qty": "150 g de crevettes" },
      { "key": "calamars", "qty": "150 g de calamars" },
      { "key": "moules", "qty": "200 g de moules (facultatif)" },
      { "key": "gochugaru (piment coréen en poudre)", "qty": "3 c. à soupe de gochugaru" },
      { "key": "chou", "qty": "1/4 de chou" },
      { "key": "ail", "qty": "3 gousses d'ail" }
    ],
    "steps": [
      "Fais revenir l'ail et le gochugaru dans un peu d'huile pour parfumer.",
      "Ajoute le chou émincé et fais revenir 3 min.",
      "Ajoute les fruits de mer et couvre largement d'eau ou de bouillon.",
      "Laisse mijoter 15-20 min jusqu'à ce que le bouillon soit bien parfumé.",
      "Fais cuire les nouilles à part, dispose-les dans un bol et verse le bouillon épicé par-dessus."
    ],
    "tip": "Astuce : adapte la quantité de gochugaru si tu préfères un bouillon moins relevé."
  },
  {
    "id": "co-kalguksu",
    "name": "Kalguksu (nouilles coupées au couteau)",
    "cuisine": "coreenne",
    "difficulty": "difficile",
    "time": 40,
    "servings": 3,
    "ingredients": [
      { "key": "farine", "qty": "300 g de farine" },
      { "key": "bouillon de poulet", "qty": "1 L de bouillon" },
      { "key": "courgette", "qty": "1 courgette" },
      { "key": "pommes de terre", "qty": "1 pomme de terre" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "oignons verts", "qty": "2 oignons verts" }
    ],
    "steps": [
      "Mélange la farine avec de l'eau et un peu de sel pour former une pâte ferme, pétris 10 min.",
      "Laisse reposer la pâte 30 min sous un linge.",
      "Étale-la finement et coupe-la en lanières de nouilles au couteau.",
      "Porte le bouillon à ébullition avec l'ail, la pomme de terre et la courgette en tranches.",
      "Ajoute les nouilles fraîches et fais cuire 5-7 min jusqu'à ce qu'elles remontent à la surface.",
      "Parsème d'oignons verts avant de servir."
    ],
    "tip": "Astuce : laisse bien reposer la pâte, c'est ce qui rend les nouilles plus faciles à étaler."
  },
  {
    "id": "co-mandu",
    "name": "Mandu (raviolis coréens)",
    "cuisine": "coreenne",
    "difficulty": "difficile",
    "time": 60,
    "servings": 4,
    "ingredients": [
      { "key": "porc", "qty": "250 g de porc haché" },
      { "key": "tofu", "qty": "100 g de tofu émietté" },
      { "key": "chou chinois", "qty": "1/4 de chou chinois" },
      { "key": "nori", "qty": "20 feuilles à raviolis" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" }
    ],
    "steps": [
      "Hache finement le chou, presse-le pour retirer l'excès d'eau.",
      "Mélange le porc, le tofu émietté, le chou, l'ail et la sauce soja.",
      "Dépose une cuillère de farce au centre de chaque feuille, humidifie les bords et referme en pliant.",
      "Fais cuire à la vapeur 8-10 min, ou poêle-les puis ajoute un peu d'eau à couvert pour une version mi-frite mi-vapeur.",
      "Sers avec une sauce soja-vinaigre."
    ],
    "tip": "Astuce : presse bien le chou, trop d'eau rendrait la farce difficile à travailler."
  },
  {
    "id": "co-mandu-guk",
    "name": "Mandu guk (soupe de raviolis)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 35,
    "servings": 3,
    "ingredients": [
      { "key": "porc", "qty": "150 g de porc haché" },
      { "key": "tofu", "qty": "80 g de tofu émietté" },
      { "key": "nori", "qty": "15 feuilles à raviolis" },
      { "key": "bouillon de poulet", "qty": "1 L de bouillon" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "sauce soja", "qty": "1 c. à soupe de sauce soja" }
    ],
    "steps": [
      "Mélange le porc, le tofu émietté et la sauce soja pour la farce.",
      "Garnis les feuilles de pâte et referme en raviolis.",
      "Porte le bouillon à ébullition.",
      "Ajoute les raviolis et laisse cuire 6-8 min jusqu'à ce qu'ils remontent à la surface.",
      "Parsème d'oignons verts avant de servir."
    ],
    "tip": "Astuce : ne surcharge pas les raviolis en farce, ils se referment plus facilement."
  },
  {
    "id": "co-tteokguk",
    "name": "Tteokguk (soupe de gâteaux de riz)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 30,
    "servings": 3,
    "ingredients": [
      { "key": "gâteaux de riz", "qty": "300 g de gâteaux de riz en tranches fines" },
      { "key": "bouillon de poulet", "qty": "1 L de bouillon" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "ail", "qty": "1 gousse d'ail" },
      { "key": "sauce soja", "qty": "1 c. à soupe de sauce soja" }
    ],
    "steps": [
      "Fais tremper les tranches de gâteaux de riz 10 min dans l'eau froide si elles sont dures.",
      "Porte le bouillon à ébullition avec l'ail et la sauce soja.",
      "Ajoute les gâteaux de riz et laisse cuire 5-7 min jusqu'à ce qu'ils soient tendres et remontent à la surface.",
      "Verse un filet d'œuf battu en remuant doucement pour former des filaments.",
      "Parsème d'oignons verts avant de servir."
    ],
    "tip": "Astuce : en Corée, on mange traditionnellement ce plat le jour du nouvel an."
  },
  {
    "id": "co-hotteok",
    "name": "Hotteok (galette sucrée fourrée)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 35,
    "servings": 4,
    "ingredients": [
      { "key": "farine", "qty": "250 g de farine" },
      { "key": "levure chimique", "qty": "1 sachet de levure de boulanger" },
      { "key": "lait", "qty": "20 cl de lait tiède" },
      { "key": "sucre", "qty": "80 g de sucre brun" },
      { "key": "cannelle", "qty": "1 c. à café de cannelle" },
      { "key": "noix", "qty": "50 g de noix concassées" }
    ],
    "steps": [
      "Mélange la farine, la levure et le lait tiède pour former une pâte souple, laisse lever 1h.",
      "Mélange le sucre brun, la cannelle et les noix pour la garniture.",
      "Dégaze la pâte, forme des boules, aplatis-les et garnis du mélange sucré.",
      "Referme bien la pâte autour de la garniture.",
      "Fais cuire à la poêle huilée en aplatissant avec une spatule, 2-3 min de chaque côté jusqu'à ce que ce soit doré."
    ],
    "tip": "Astuce : aplatis bien fort à la cuisson, c'est ce qui donne cette texture fine et caramélisée."
  },
  {
    "id": "co-bungeoppang",
    "name": "Bungeoppang (gâteau en forme de poisson fourré)",
    "cuisine": "coreenne",
    "difficulty": "difficile",
    "time": 45,
    "servings": 6,
    "ingredients": [
      { "key": "farine", "qty": "200 g de farine" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "lait", "qty": "25 cl de lait" },
      { "key": "sucre", "qty": "3 c. à soupe de sucre" },
      { "key": "pâte de haricots rouges", "qty": "250 g de pâte de haricots rouges sucrée" }
    ],
    "steps": [
      "Mélange la farine, l'œuf, le lait et le sucre pour obtenir une pâte lisse et assez liquide.",
      "Si tu as un moule à bungeoppang, chauffe-le et huile-le légèrement.",
      "Verse un peu de pâte dans le moule, ajoute une cuillère de pâte de haricots rouges au centre.",
      "Recouvre d'un peu de pâte et referme le moule.",
      "Fais cuire 3-4 min de chaque côté jusqu'à ce que ce soit doré. Sans moule spécial, fais de simples petites crêpes fourrées à la poêle."
    ],
    "tip": "Astuce : sans moule spécial en forme de poisson, tu peux faire la même recette en petites galettes fourrées à la poêle."
  },
  {
    "id": "co-yakgwa",
    "name": "Yakgwa (biscuit frit au miel)",
    "cuisine": "coreenne",
    "difficulty": "difficile",
    "time": 50,
    "servings": 8,
    "ingredients": [
      { "key": "farine", "qty": "250 g de farine" },
      { "key": "huile de sésame", "qty": "4 c. à soupe d'huile de sésame" },
      { "key": "miel", "qty": "3 c. à soupe de miel" },
      { "key": "sucre", "qty": "100 g de sucre (pour le sirop)" },
      { "key": "gingembre", "qty": "1 cm de gingembre (pour le sirop)" }
    ],
    "steps": [
      "Mélange la farine et l'huile de sésame du bout des doigts jusqu'à obtenir une texture sableuse.",
      "Ajoute le miel et un peu d'eau pour former une pâte souple, pétris peu pour ne pas trop la travailler.",
      "Étale la pâte, découpe des formes et pique-les à la fourchette.",
      "Fais chauffer le sucre avec le gingembre et un peu d'eau pour obtenir un sirop, laisse tiédir.",
      "Fais frire les biscuits à feu doux-moyen 8-10 min jusqu'à ce qu'ils soient dorés, puis trempe-les dans le sirop encore chauds."
    ],
    "tip": "Astuce : une friture à feu doux permet aux biscuits de bien cuire à l'intérieur sans brûler dehors."
  },
  {
    "id": "co-songpyeon",
    "name": "Songpyeon (gâteaux de riz fourrés à la vapeur)",
    "cuisine": "coreenne",
    "difficulty": "difficile",
    "time": 70,
    "servings": 6,
    "ingredients": [
      { "key": "farine de riz gluant", "qty": "300 g de farine de riz gluant" },
      { "key": "haricots rouges", "qty": "150 g de haricots rouges ou graines de sésame sucrées" },
      { "key": "miel", "qty": "2 c. à soupe de miel" },
      { "key": "huile de sésame", "qty": "huile de sésame pour enduire" }
    ],
    "steps": [
      "Mélange la farine de riz gluant avec de l'eau chaude pour former une pâte souple, pétris bien.",
      "Prépare la garniture en écrasant les haricots rouges cuits avec le miel (ou mélange graines de sésame et miel).",
      "Forme des petites boules de pâte, creuse un puits, garnis puis referme en forme de demi-lune.",
      "Fais cuire à la vapeur 20 min sur un lit de feuilles de pin ou de papier sulfurisé.",
      "Badigeonne d'huile de sésame à la sortie de la vapeur pour les faire briller."
    ],
    "tip": "Astuce : traditionnellement préparés pour la fête de Chuseok, ils se conservent bien quelques jours au frais."
  },
  {
    "id": "co-bingsu",
    "name": "Bingsu (glace pilée garnie)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 15,
    "servings": 2,
    "ingredients": [
      { "key": "glace pilée", "qty": "glace pilée (lait congelé mixé)" },
      { "key": "lait", "qty": "20 cl de lait" },
      { "key": "haricots rouges", "qty": "100 g de haricots rouges sucrés" },
      { "key": "fruits", "qty": "fruits frais au choix" },
      { "key": "miel", "qty": "miel ou lait concentré sucré" }
    ],
    "steps": [
      "Congèle du lait en glaçons ou en bloc à l'avance.",
      "Mixe le lait congelé pour obtenir une texture de neige fine.",
      "Dispose la glace pilée dans un grand bol.",
      "Garnis de haricots rouges sucrés et de fruits frais coupés.",
      "Arrose d'un filet de miel ou de lait concentré sucré avant de servir."
    ],
    "tip": "Astuce : congeler le lait à l'avance plutôt que d'utiliser des glaçons d'eau donne une texture bien plus onctueuse."
  },
  {
    "id": "co-hwachae",
    "name": "Hwachae (punch de fruits sucré)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 15,
    "servings": 4,
    "ingredients": [
      { "key": "fruits", "qty": "assortiment de fruits frais (pastèque, pomme, orange)" },
      { "key": "sucre", "qty": "3 c. à soupe de sucre" },
      { "key": "citron", "qty": "1 citron" },
      { "key": "eau gazeuse", "qty": "25 cl d'eau gazeuse ou de soda citron" }
    ],
    "steps": [
      "Coupe les fruits en petits dés ou en billes.",
      "Mélange le sucre avec un peu de jus de citron dans un grand saladier.",
      "Ajoute les fruits et laisse macérer 10 min au frais.",
      "Ajoute l'eau gazeuse juste avant de servir.",
      "Sers bien frais, avec des glaçons si tu veux."
    ],
    "tip": "Astuce : varie les fruits selon la saison pour renouveler ce dessert rafraîchissant."
  },
  {
    "id": "co-sikhye",
    "name": "Sikhye (boisson sucrée au riz)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 40,
    "servings": 6,
    "ingredients": [
      { "key": "riz", "qty": "200 g de riz cuit" },
      { "key": "malt d'orge en poudre", "qty": "100 g de malt d'orge en poudre" },
      { "key": "sucre", "qty": "100 g de sucre" },
      { "key": "gingembre", "qty": "1 cm de gingembre" }
    ],
    "steps": [
      "Mélange le malt d'orge avec de l'eau tiède, laisse reposer 20 min puis filtre le liquide.",
      "Ajoute le riz cuit à ce liquide, laisse à température tiède (autour de 60°C) pendant plusieurs heures jusqu'à ce que quelques grains de riz remontent à la surface.",
      "Filtre et porte le liquide à ébullition avec le sucre et le gingembre.",
      "Laisse refroidir puis réfrigère plusieurs heures.",
      "Sers bien frais avec quelques grains de riz flottants pour la présentation."
    ],
    "tip": "Astuce : cette boisson demande de l'anticipation à cause du temps de fermentation, mais se conserve bien plusieurs jours au frais."
  },
  {
    "id": "co-banchan-assortiment",
    "name": "Assortiment de banchan simples",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 25,
    "servings": 4,
    "ingredients": [
      { "key": "concombre", "qty": "1 concombre" },
      { "key": "épinards", "qty": "150 g d'épinards" },
      { "key": "pommes de terre", "qty": "2 pommes de terre" },
      { "key": "sauce soja", "qty": "sauce soja, huile de sésame, ail" }
    ],
    "steps": [
      "Prépare une salade de concombre épicée rapide (voir oi muchim).",
      "Fais blanchir les épinards puis assaisonne-les de sauce soja, ail et huile de sésame.",
      "Coupe les pommes de terre en bâtonnets et fais-les mijoter dans un peu de sauce soja et de sucre jusqu'à ce qu'elles soient tendres.",
      "Dispose les trois petits plats côte à côte pour accompagner un repas principal."
    ],
    "tip": "Astuce : prépare plusieurs petits banchan à l'avance, ils se conservent bien 2-3 jours au frais."
  },
  {
    "id": "co-musaengchae",
    "name": "Musaengchae (salade de radis épicée)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 15,
    "servings": 3,
    "ingredients": [
      { "key": "radis", "qty": "1/2 radis blanc" },
      { "key": "gochugaru (piment coréen en poudre)", "qty": "1 c. à soupe de gochugaru" },
      { "key": "vinaigre de riz", "qty": "1 c. à soupe de vinaigre de riz" },
      { "key": "sucre", "qty": "1 c. à café de sucre" },
      { "key": "oignons verts", "qty": "1 oignon vert" }
    ],
    "steps": [
      "Coupe le radis en fins bâtonnets.",
      "Mélange le gochugaru, le vinaigre et le sucre.",
      "Mélange la sauce avec le radis.",
      "Ajoute l'oignon vert ciselé et laisse reposer 10 min avant de servir."
    ],
    "tip": "Astuce : laisse mariner un peu plus longtemps pour un goût plus prononcé."
  },
  {
    "id": "co-gamja-jorim",
    "name": "Gamja jorim (pommes de terre mijotées)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 25,
    "servings": 3,
    "ingredients": [
      { "key": "pommes de terre", "qty": "4 pommes de terre" },
      { "key": "sauce soja", "qty": "3 c. à soupe de sauce soja" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "huile de sésame", "qty": "1 c. à soupe d'huile de sésame" }
    ],
    "steps": [
      "Coupe les pommes de terre en cubes.",
      "Place-les dans une casserole avec la sauce soja, le sucre, l'ail et de l'eau à hauteur.",
      "Laisse mijoter à couvert 15 min jusqu'à ce que les pommes de terre soient tendres.",
      "Retire le couvercle et laisse réduire la sauce quelques minutes.",
      "Termine avec un filet d'huile de sésame avant de servir."
    ],
    "tip": "Astuce : surveille la fin de cuisson, la sauce doit napper sans attacher."
  },
  {
    "id": "co-eomuk-bokkeum",
    "name": "Eomuk bokkeum (gâteaux de poisson sautés)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 20,
    "servings": 3,
    "ingredients": [
      { "key": "gâteaux de poisson", "qty": "300 g de gâteaux de poisson (eomuk)" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "oignon", "qty": "1/2 oignon" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" }
    ],
    "steps": [
      "Coupe les gâteaux de poisson en lanières.",
      "Fais revenir l'oignon et le poivron 2 min.",
      "Ajoute les gâteaux de poisson, la sauce soja et le sucre.",
      "Fais sauter 5-6 min à feu moyen-vif jusqu'à ce que tout soit bien enrobé.",
      "Sers chaud en accompagnement ou sur du riz."
    ],
    "tip": "Astuce : ce plat rapide se prépare très bien avec des restes de légumes."
  },
  {
    "id": "co-odeng-guk",
    "name": "Odeng guk (soupe de gâteaux de poisson)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 25,
    "servings": 3,
    "ingredients": [
      { "key": "gâteaux de poisson", "qty": "300 g de gâteaux de poisson (odeng)" },
      { "key": "bouillon de poulet", "qty": "1 L de bouillon" },
      { "key": "radis", "qty": "1/4 de radis blanc" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "sauce soja", "qty": "1 c. à soupe de sauce soja" }
    ],
    "steps": [
      "Porte le bouillon à ébullition avec le radis en tranches.",
      "Laisse mijoter 10 min jusqu'à ce que le radis soit tendre.",
      "Ajoute les gâteaux de poisson coupés en morceaux.",
      "Laisse mijoter encore 8-10 min.",
      "Assaisonne de sauce soja et parsème d'oignons verts avant de servir."
    ],
    "tip": "Astuce : c'est une soupe réconfortante typique des stands de street food coréens en hiver."
  },
  {
    "id": "co-twigim",
    "name": "Twigim (beignets de légumes frits)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 35,
    "servings": 3,
    "ingredients": [
      { "key": "farine", "qty": "150 g de farine" },
      { "key": "patate douce", "qty": "1 patate douce" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "crevettes", "qty": "150 g de crevettes" },
      { "key": "œufs", "qty": "1 œuf" }
    ],
    "steps": [
      "Mélange la farine, l'œuf et de l'eau froide pour une pâte à beignet fluide.",
      "Coupe la patate douce et l'oignon en fines tranches.",
      "Trempe les légumes et les crevettes dans la pâte.",
      "Fais-les frire dans l'huile chaude 3-4 min jusqu'à ce qu'ils soient dorés et croustillants.",
      "Égoutte sur du papier absorbant et sers avec une sauce soja-vinaigre."
    ],
    "tip": "Astuce : une pâte bien froide donne des beignets plus légers et croustillants."
  },
  {
    "id": "co-gyeran-jjim",
    "name": "Gyeran jjim (œuf cuit à la vapeur)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 15,
    "servings": 2,
    "ingredients": [
      { "key": "œufs", "qty": "3 œufs" },
      { "key": "bouillon de poulet", "qty": "15 cl de bouillon ou d'eau" },
      { "key": "oignons verts", "qty": "1 oignon vert" },
      { "key": "sel", "qty": "sel" }
    ],
    "steps": [
      "Bats les œufs avec le bouillon et une pincée de sel.",
      "Verse dans un petit récipient résistant à la chaleur.",
      "Fais cuire à la vapeur ou au bain-marie à couvert 10-12 min jusqu'à ce que le mélange soit pris mais encore tremblotant.",
      "Parsème d'oignon vert ciselé avant de servir bien chaud."
    ],
    "tip": "Astuce : surveille la cuisson, ce plat doit rester moelleux, presque comme un flan salé."
  },
  {
    "id": "co-gyeranmari",
    "name": "Gyeranmari (omelette roulée)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 15,
    "servings": 2,
    "ingredients": [
      { "key": "œufs", "qty": "4 œufs" },
      { "key": "carottes", "qty": "1/2 carotte" },
      { "key": "oignons verts", "qty": "1 oignon vert" },
      { "key": "sel", "qty": "sel" }
    ],
    "steps": [
      "Bats les œufs avec une pincée de sel.",
      "Ajoute la carotte et l'oignon vert finement hachés.",
      "Verse une fine couche dans une poêle chaude et légèrement huilée.",
      "Dès que ça commence à prendre, roule l'omelette sur elle-même en poussant vers un bord.",
      "Répète en ajoutant de fines couches pour épaissir le rouleau, puis coupe en tranches."
    ],
    "tip": "Astuce : utilise un feu doux pour avoir le temps de bien rouler sans brûler l'omelette."
  },
  {
    "id": "co-jangjorim",
    "name": "Jangjorim (bœuf mijoté sauce soja)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 50,
    "servings": 4,
    "ingredients": [
      { "key": "bœuf", "qty": "400 g de bœuf à mijoter" },
      { "key": "sauce soja", "qty": "8 c. à soupe de sauce soja" },
      { "key": "ail", "qty": "5 gousses d'ail" },
      { "key": "œufs", "qty": "4 œufs durs (facultatif)" },
      { "key": "sucre", "qty": "2 c. à soupe de sucre" }
    ],
    "steps": [
      "Fais blanchir le bœuf 5 min dans l'eau bouillante, puis rince.",
      "Place-le dans une casserole avec la sauce soja, l'ail et le sucre, couvre d'eau.",
      "Laisse mijoter à couvert 35-40 min jusqu'à ce que la viande soit tendre.",
      "Ajoute les œufs durs épluchés en fin de cuisson pour qu'ils s'imprègnent de sauce.",
      "Laisse refroidir dans le bouillon puis effiloche ou tranche la viande avant de servir."
    ],
    "tip": "Astuce : ce banchan se conserve très bien plusieurs jours au réfrigérateur."
  },
  {
    "id": "co-rabokki",
    "name": "Rabokki (tteokbokki aux nouilles instantanées)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 30,
    "servings": 3,
    "ingredients": [
      { "key": "gâteaux de riz", "qty": "300 g de gâteaux de riz" },
      { "key": "nouilles instantanées", "qty": "1 bloc de nouilles instantanées" },
      { "key": "gochujang (pâte de piment coréen)", "qty": "2 c. à soupe de gochujang" },
      { "key": "gâteaux de poisson", "qty": "150 g de gâteaux de poisson" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" }
    ],
    "steps": [
      "Porte à ébullition de l'eau avec le gochujang et le sucre.",
      "Ajoute les gâteaux de riz et les gâteaux de poisson, laisse mijoter 10 min.",
      "Ajoute les nouilles instantanées (sans leur sachet d'assaisonnement) et laisse cuire 3-4 min.",
      "Mélange bien pour que tout s'enrobe de sauce.",
      "Sers aussitôt, bien chaud."
    ],
    "tip": "Astuce : ce plat de rue combine deux classiques coréens en un seul bol gourmand."
  },
  {
    "id": "co-kongguksu",
    "name": "Kongguksu (nouilles froides au lait de soja)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 30,
    "servings": 2,
    "ingredients": [
      { "key": "nouilles de riz", "qty": "200 g de nouilles fines" },
      { "key": "lait de soja", "qty": "50 cl de lait de soja non sucré" },
      { "key": "graines de sésame", "qty": "1 c. à soupe de graines de sésame" },
      { "key": "concombre", "qty": "1/2 concombre" },
      { "key": "sel", "qty": "sel" }
    ],
    "steps": [
      "Fais cuire les nouilles selon le paquet, rince-les à l'eau froide.",
      "Mixe le lait de soja avec les graines de sésame et une pincée de sel, réfrigère.",
      "Dispose les nouilles froides dans un bol.",
      "Verse le lait de soja glacé par-dessus.",
      "Garnis de concombre en fins bâtonnets avant de servir très frais."
    ],
    "tip": "Astuce : sers ce plat bien glacé, c'est un classique rafraîchissant de l'été coréen."
  },
  {
    "id": "co-japgokbap",
    "name": "Japgokbap (riz multicéréales)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 35,
    "servings": 4,
    "ingredients": [
      { "key": "riz", "qty": "200 g de riz" },
      { "key": "riz gluant", "qty": "50 g de riz gluant" },
      { "key": "haricots rouges", "qty": "50 g de haricots rouges" },
      { "key": "lentilles", "qty": "30 g de lentilles" }
    ],
    "steps": [
      "Rince bien tous les grains et céréales ensemble.",
      "Fais tremper les haricots rouges et les lentilles 1h si possible.",
      "Mélange tous les grains dans le cuiseur à riz ou une casserole avec la quantité d'eau habituelle.",
      "Fais cuire comme un riz classique.",
      "Sers en accompagnement de plats bien relevés."
    ],
    "tip": "Astuce : ce riz complet est traditionnellement servi au quotidien, en alternative au riz blanc simple."
  },
  {
    "id": "co-kimchi-ramyeon",
    "name": "Kimchi ramyeon (nouilles instantanées au kimchi)",
    "cuisine": "coreenne",
    "difficulty": "facile",
    "time": 15,
    "servings": 1,
    "ingredients": [
      { "key": "nouilles instantanées", "qty": "1 bloc de nouilles instantanées" },
      { "key": "kimchi", "qty": "100 g de kimchi" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "oignons verts", "qty": "1 oignon vert" }
    ],
    "steps": [
      "Porte de l'eau à ébullition avec le sachet d'assaisonnement des nouilles.",
      "Ajoute le kimchi coupé en morceaux et laisse mijoter 3 min.",
      "Ajoute les nouilles et fais cuire selon le paquet.",
      "Casse l'œuf directement dans le bouillon bouillant en fin de cuisson.",
      "Parsème d'oignon vert avant de servir."
    ],
    "tip": "Astuce : laisse mijoter un peu le kimchi avant d'ajouter les nouilles, ça parfume tout le bouillon."
  },
  {
    "id": "co-sujebi",
    "name": "Sujebi (soupe de pâte déchirée à la main)",
    "cuisine": "coreenne",
    "difficulty": "moyen",
    "time": 40,
    "servings": 3,
    "ingredients": [
      { "key": "farine", "qty": "250 g de farine" },
      { "key": "bouillon de poulet", "qty": "1 L de bouillon" },
      { "key": "pommes de terre", "qty": "1 pomme de terre" },
      { "key": "courgette", "qty": "1 courgette" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "sauce soja", "qty": "1 c. à soupe de sauce soja" }
    ],
    "steps": [
      "Mélange la farine avec de l'eau et une pincée de sel pour former une pâte souple, laisse reposer 30 min sous un linge.",
      "Porte le bouillon à ébullition avec l'ail et la pomme de terre en morceaux.",
      "Déchire des petits morceaux de pâte à la main et jette-les directement dans le bouillon bouillant.",
      "Ajoute la courgette en tranches et laisse mijoter 10-12 min.",
      "Assaisonne de sauce soja avant de servir bien chaud."
    ],
    "tip": "Astuce : des morceaux de pâte fins et irréguliers cuisent plus vite et donnent une texture agréable."
  }
];
