// Recettes chinoise — générées/complétées pour Hally's Cooking Book
const RECIPES_CHINOISE = [
  {
    "id": "riz-cantonais",
    "name": "Riz cantonais",
    "cuisine": "chinoise",
    "difficulty": "facile",
    "time": 20,
    "servings": 3,
    "ingredients": [
      { "key": "riz", "qty": "300 g de riz cuit (idéalement de la veille)" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "jambon", "qty": "100 g de jambon ou petits pois" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "huile neutre", "qty": "2 c. à soupe d'huile" }
    ],
    "steps": [
      "Bats les œufs et fais-en une omelette fine, puis coupe-la en lanières.",
      "Fais chauffer l'huile dans un wok ou une grande poêle.",
      "Ajoute le riz et fais-le sauter 3-4 min en l'écrasant pour séparer les grains.",
      "Ajoute le jambon, les petits pois, l'omelette et la sauce soja.",
      "Mélange bien, ajoute les oignons verts et sers aussitôt."
    ],
    "tip": "Astuce : utilise du riz froid de la veille, il se sépare beaucoup mieux à la cuisson."
  },
  {
    "id": "poulet-sauce-aigre-douce",
    "name": "Poulet sauce aigre-douce",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 35,
    "servings": 4,
    "ingredients": [
      { "key": "poulet", "qty": "500 g de blanc de poulet" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "ananas", "qty": "4 tranches d'ananas" },
      { "key": "vinaigre", "qty": "3 c. à soupe de vinaigre" },
      { "key": "sucre", "qty": "3 c. à soupe de sucre" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "farine", "qty": "2 c. à soupe de farine (ou maïzena)" }
    ],
    "steps": [
      "Coupe le poulet en cubes et enrobe-le de farine.",
      "Fais-le dorer à la poêle dans un peu d'huile, puis réserve.",
      "Dans la même poêle, fais revenir le poivron et l'ananas 3 min.",
      "Mélange vinaigre, sucre et sauce soja, verse dans la poêle.",
      "Remets le poulet, laisse épaissir 5 min en mélangeant bien."
    ],
    "tip": "Astuce : goûte la sauce avant de servir, ajuste sucre et vinaigre selon ton goût."
  },
  {
    "id": "nouilles-sautees-boeuf",
    "name": "Nouilles sautées au bœuf",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 25,
    "servings": 3,
    "ingredients": [
      { "key": "nouilles de riz", "qty": "250 g de nouilles" },
      { "key": "bœuf", "qty": "250 g de bœuf émincé" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "carottes", "qty": "1 carotte" },
      { "key": "sauce soja", "qty": "3 c. à soupe de sauce soja" },
      { "key": "sauce huître", "qty": "1 c. à soupe de sauce d'huître" },
      { "key": "ail", "qty": "2 gousses d'ail" }
    ],
    "steps": [
      "Fais cuire les nouilles selon le paquet, égoutte-les.",
      "Fais revenir l'ail puis le bœuf émincé à feu vif 2-3 min.",
      "Ajoute les légumes coupés en fines lanières, fais sauter 3 min.",
      "Ajoute les nouilles, la sauce soja et la sauce d'huître.",
      "Mélange bien à feu vif 2 min et sers immédiatement."
    ],
    "tip": "Astuce : plus le feu est vif, plus tes nouilles auront ce petit goût fumé caractéristique du wok."
  },
  {
    "id": "soupe-wonton",
    "name": "Soupe de wontons simplifiée",
    "cuisine": "chinoise",
    "difficulty": "difficile",
    "time": 50,
    "servings": 4,
    "ingredients": [
      { "key": "porc", "qty": "250 g de porc haché" },
      { "key": "nori", "qty": "20 feuilles de wonton (ou pâtes à raviolis chinois)" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "gingembre", "qty": "1 cm de gingembre" },
      { "key": "bouillon de poulet", "qty": "1 L de bouillon de poulet" },
      { "key": "sauce soja", "qty": "1 c. à soupe de sauce soja" }
    ],
    "steps": [
      "Mélange le porc haché, les oignons verts hachés, le gingembre et la sauce soja.",
      "Dépose une cuillère de farce au centre de chaque feuille de wonton, replie en triangle puis en pince.",
      "Porte le bouillon à ébullition.",
      "Plonge les wontons dans le bouillon frémissant 5-6 min, jusqu'à ce qu'ils flottent.",
      "Sers bien chaud avec des oignons verts frais par-dessus."
    ],
    "tip": "Astuce : le pliage demande un peu d'entraînement, ne t'inquiète pas si les premiers ne sont pas parfaits."
  },
  {
    "id": "aubergines-sauce-chinoise",
    "name": "Aubergines à la sauce chinoise",
    "cuisine": "chinoise",
    "difficulty": "facile",
    "time": 25,
    "servings": 3,
    "ingredients": [
      { "key": "aubergine", "qty": "2 aubergines" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "gingembre", "qty": "1 cm de gingembre" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "sucre", "qty": "1 c. à café de sucre" },
      { "key": "huile de sésame", "qty": "1 c. à soupe d'huile de sésame" }
    ],
    "steps": [
      "Coupe les aubergines en bâtonnets.",
      "Fais-les revenir à la poêle avec un peu d'huile jusqu'à ce qu'elles soient tendres, 8-10 min.",
      "Ajoute l'ail et le gingembre hachés, fais revenir 1 min.",
      "Ajoute la sauce soja, le sucre et un peu d'eau, laisse mijoter 5 min.",
      "Termine avec un filet d'huile de sésame avant de servir."
    ],
    "tip": "Les aubergines boivent beaucoup d'huile : n'hésite pas à couvrir pour qu'elles cuisent à la vapeur aussi."
  },
  {
    "id": "ch-canard-laque",
    "name": "Canard laqué façon maison",
    "cuisine": "chinoise",
    "difficulty": "difficile",
    "time": 60,
    "servings": 4,
    "ingredients": [
      { "key": "canard", "qty": "4 cuisses de canard" },
      { "key": "miel", "qty": "3 c. à soupe de miel" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "cinq épices", "qty": "1 c. à café de cinq épices" },
      { "key": "gingembre", "qty": "1 cm de gingembre" },
      { "key": "ail", "qty": "2 gousses d'ail" }
    ],
    "steps": [
      "Pique la peau du canard avec une fourchette.",
      "Mélange miel, sauce soja, cinq épices, ail et gingembre râpé pour la marinade.",
      "Badigeonne le canard et laisse mariner au moins 1h (idéalement une nuit).",
      "Fais cuire au four à 180°C pendant 35-40 min, peau vers le haut, en arrosant à mi-cuisson.",
      "Termine 5 min sous le gril pour bien laquer la peau."
    ],
    "tip": "Astuce : pique bien la peau avant de mariner, ça aide la marinade à pénétrer et la peau à devenir croustillante."
  },
  {
    "id": "ch-siu-mai",
    "name": "Dim sum vapeur au porc (siu mai)",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "porc", "qty": "300 g de porc haché" },
      { "key": "crevettes", "qty": "100 g de crevettes décortiquées" },
      { "key": "champignons noirs", "qty": "3-4 champignons noirs réhydratés" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "sauce soja", "qty": "1 c. à soupe de sauce soja" },
      { "key": "huile de sésame", "qty": "1 c. à soupe d'huile de sésame" },
      { "key": "nori", "qty": "20 feuilles de wonton rondes" }
    ],
    "steps": [
      "Hache finement les champignons noirs réhydratés.",
      "Mélange le porc, les crevettes hachées, les champignons, l'oignon vert, la sauce soja et l'huile de sésame.",
      "Dépose une cuillère de farce au centre de chaque feuille ronde, remonte les bords sans refermer le dessus.",
      "Dispose les siu mai dans un panier vapeur tapissé de papier sulfurisé.",
      "Fais cuire à la vapeur 10-12 min jusqu'à ce que la farce soit cuite."
    ],
    "tip": "Astuce : ne referme pas complètement le dessus, c'est la forme typique du siu mai."
  },
  {
    "id": "ch-har-gow",
    "name": "Raviolis vapeur aux crevettes (har gow)",
    "cuisine": "chinoise",
    "difficulty": "difficile",
    "time": 55,
    "servings": 4,
    "ingredients": [
      { "key": "crevettes", "qty": "300 g de crevettes" },
      { "key": "farine", "qty": "100 g de fécule de blé (ou farine)" },
      { "key": "pousses de bambou", "qty": "50 g de pousses de bambou émincées" },
      { "key": "huile de sésame", "qty": "1 c. à soupe d'huile de sésame" },
      { "key": "gingembre", "qty": "1 cm de gingembre" },
      { "key": "sel", "qty": "une pincée de sel" }
    ],
    "steps": [
      "Prépare la pâte en mélangeant fécule et eau bouillante jusqu'à obtenir une boule lisse, laisse reposer sous un linge.",
      "Hache grossièrement les crevettes, mélange avec les pousses de bambou, le gingembre, l'huile de sésame et le sel.",
      "Étale de petits disques de pâte très fins.",
      "Dépose la farce au centre et plisse les bords en éventail pour refermer.",
      "Fais cuire à la vapeur 6-8 min jusqu'à ce que la pâte devienne translucide."
    ],
    "tip": "Astuce : la pâte doit rester très fine et translucide une fois cuite, c'est la marque d'un bon har gow."
  },
  {
    "id": "ch-poulet-orange",
    "name": "Poulet croustillant à l'orange",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 35,
    "servings": 3,
    "ingredients": [
      { "key": "poulet", "qty": "500 g de blanc de poulet" },
      { "key": "farine", "qty": "3 c. à soupe de farine" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "orange", "qty": "2 oranges (jus et zeste)" },
      { "key": "sucre", "qty": "2 c. à soupe de sucre" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "vinaigre", "qty": "1 c. à soupe de vinaigre" }
    ],
    "steps": [
      "Coupe le poulet en morceaux, enrobe-le d'œuf battu puis de farine.",
      "Fais-le frire ou dorer à la poêle jusqu'à ce qu'il soit bien croustillant, réserve.",
      "Mélange le jus et le zeste d'orange, le sucre, la sauce soja et le vinaigre dans une casserole.",
      "Fais réduire la sauce 5 min jusqu'à ce qu'elle épaississe légèrement.",
      "Nappe le poulet croustillant de sauce juste avant de servir."
    ],
    "tip": "Astuce : nappe la sauce au tout dernier moment pour garder le poulet croustillant."
  },
  {
    "id": "ch-porc-char-siu",
    "name": "Porc char siu (porc laqué cantonais)",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 50,
    "servings": 4,
    "ingredients": [
      { "key": "porc", "qty": "500 g d'échine de porc" },
      { "key": "miel", "qty": "2 c. à soupe de miel" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "sauce hoisin", "qty": "2 c. à soupe de sauce hoisin" },
      { "key": "cinq épices", "qty": "1/2 c. à café de cinq épices" },
      { "key": "ail", "qty": "2 gousses d'ail" }
    ],
    "steps": [
      "Mélange sauce soja, sauce hoisin, miel, cinq épices et ail écrasé pour la marinade.",
      "Fais mariner le porc au moins 2h (idéalement une nuit) au réfrigérateur.",
      "Enfourne à 200°C 25-30 min en retournant et en badigeonnant de marinade régulièrement.",
      "Termine quelques minutes sous le gril pour bien laquer.",
      "Laisse reposer 5 min avant de trancher."
    ],
    "tip": "Astuce : plus la marinade est longue, plus le porc sera parfumé en profondeur."
  },
  {
    "id": "ch-soupe-mais-poulet",
    "name": "Soupe de maïs au poulet",
    "cuisine": "chinoise",
    "difficulty": "facile",
    "time": 20,
    "servings": 3,
    "ingredients": [
      { "key": "maïs", "qty": "300 g de crème de maïs" },
      { "key": "poulet", "qty": "100 g de poulet cuit effiloché" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "bouillon de poulet", "qty": "50 cl de bouillon de poulet" },
      { "key": "sauce soja", "qty": "1 c. à soupe de sauce soja" },
      { "key": "huile de sésame", "qty": "quelques gouttes d'huile de sésame" }
    ],
    "steps": [
      "Fais chauffer le bouillon de poulet avec le maïs.",
      "Ajoute le poulet émincé et laisse mijoter 5 min.",
      "Verse l'œuf battu en filet tout en remuant doucement pour créer des filaments.",
      "Assaisonne avec sauce soja et un filet d'huile de sésame.",
      "Sers bien chaud."
    ],
    "tip": "Astuce : verse l'œuf tout doucement en remuant pour obtenir de jolis filaments plutôt qu'une omelette."
  },
  {
    "id": "ch-chow-mein",
    "name": "Nouilles sautées cantonaises (chow mein)",
    "cuisine": "chinoise",
    "difficulty": "facile",
    "time": 25,
    "servings": 3,
    "ingredients": [
      { "key": "nouilles de riz", "qty": "250 g de nouilles" },
      { "key": "poulet", "qty": "200 g de poulet émincé" },
      { "key": "chou", "qty": "1/4 de chou" },
      { "key": "carottes", "qty": "1 carotte" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "sauce huître", "qty": "1 c. à soupe de sauce d'huître" },
      { "key": "oignons verts", "qty": "2 oignons verts" }
    ],
    "steps": [
      "Fais cuire les nouilles selon le paquet, égoutte et réserve.",
      "Fais revenir le poulet émincé à feu vif, réserve.",
      "Fais sauter le chou et la carotte en fines lanières 3 min.",
      "Ajoute les nouilles, le poulet, la sauce soja et la sauce huître.",
      "Mélange bien à feu vif 2-3 min et termine avec les oignons verts."
    ],
    "tip": "Astuce : fais légèrement dorer les nouilles dans la poêle pour plus de texture."
  },
  {
    "id": "ch-boeuf-brocoli-huitre",
    "name": "Bœuf sauté sauce huître et brocoli",
    "cuisine": "chinoise",
    "difficulty": "facile",
    "time": 20,
    "servings": 3,
    "ingredients": [
      { "key": "bœuf", "qty": "300 g de bœuf émincé" },
      { "key": "brocoli", "qty": "1 tête de brocoli" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "sauce huître", "qty": "2 c. à soupe de sauce d'huître" },
      { "key": "sauce soja", "qty": "1 c. à soupe de sauce soja" },
      { "key": "huile neutre", "qty": "1 c. à soupe d'huile" }
    ],
    "steps": [
      "Fais mariner le bœuf émincé avec un peu de sauce soja quelques minutes.",
      "Fais revenir l'ail puis le bœuf à feu vif 2 min, réserve.",
      "Fais sauter le brocoli en petits bouquets 3-4 min avec un peu d'eau pour l'attendrir.",
      "Remets le bœuf, ajoute la sauce huître.",
      "Mélange bien 1-2 min et sers avec du riz."
    ],
    "tip": "Astuce : coupe le bœuf contre le sens des fibres pour qu'il reste bien tendre."
  },
  {
    "id": "ch-crevettes-ail-gingembre",
    "name": "Crevettes sautées à l'ail et au gingembre",
    "cuisine": "chinoise",
    "difficulty": "facile",
    "time": 15,
    "servings": 3,
    "ingredients": [
      { "key": "crevettes", "qty": "400 g de crevettes" },
      { "key": "ail", "qty": "3 gousses d'ail" },
      { "key": "gingembre", "qty": "1 cm de gingembre" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "sauce soja", "qty": "1 c. à soupe de sauce soja" },
      { "key": "huile de sésame", "qty": "1 c. à café d'huile de sésame" }
    ],
    "steps": [
      "Décortique les crevettes si besoin.",
      "Fais chauffer l'huile et fais revenir l'ail et le gingembre hachés 1 min.",
      "Ajoute les crevettes et fais sauter 3-4 min jusqu'à ce qu'elles soient roses.",
      "Ajoute la sauce soja et un filet d'huile de sésame.",
      "Parsème d'oignons verts avant de servir."
    ],
    "tip": "Astuce : ne fais pas trop cuire les crevettes, elles deviennent vite caoutchouteuses."
  },
  {
    "id": "ch-tofu-mapo",
    "name": "Tofu mapo (sichuanais, épicé)",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 30,
    "servings": 3,
    "ingredients": [
      { "key": "tofu", "qty": "400 g de tofu ferme" },
      { "key": "porc", "qty": "150 g de porc haché" },
      { "key": "pâte de piment doubanjiang", "qty": "2 c. à soupe de pâte doubanjiang" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "gingembre", "qty": "1 cm de gingembre" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "poivre du sichuan", "qty": "1/2 c. à café de poivre du sichuan" }
    ],
    "steps": [
      "Coupe le tofu en cubes et plonge-le dans l'eau chaude quelques minutes.",
      "Fais revenir le porc haché jusqu'à ce qu'il soit doré.",
      "Ajoute l'ail, le gingembre et la pâte doubanjiang, fais revenir 1 min.",
      "Ajoute un peu d'eau et le tofu délicatement, laisse mijoter 5 min.",
      "Termine avec le poivre du sichuan moulu et les oignons verts."
    ],
    "tip": "Astuce : incorpore le tofu délicatement pour qu'il ne s'écrase pas."
  },
  {
    "id": "ch-porc-doubanjiang",
    "name": "Porc sauté au doubanjiang",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 25,
    "servings": 3,
    "ingredients": [
      { "key": "porc", "qty": "300 g de porc émincé" },
      { "key": "pâte de piment doubanjiang", "qty": "1 c. à soupe de pâte doubanjiang" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "sauce soja", "qty": "1 c. à soupe de sauce soja" },
      { "key": "sucre", "qty": "1 c. à café de sucre" }
    ],
    "steps": [
      "Fais revenir le porc émincé à feu vif jusqu'à ce qu'il soit doré, réserve.",
      "Fais revenir l'ail et la pâte doubanjiang 1 min dans la même poêle.",
      "Ajoute le poivron en lanières, fais sauter 3 min.",
      "Remets le porc, ajoute sauce soja et sucre.",
      "Mélange bien 2 min et sers avec du riz."
    ],
    "tip": "Astuce : la pâte doubanjiang est salée, goûte avant de rajouter du sel."
  },
  {
    "id": "ch-poulet-kung-pao",
    "name": "Poulet gong bao (kung pao)",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 30,
    "servings": 3,
    "ingredients": [
      { "key": "poulet", "qty": "400 g de poulet en dés" },
      { "key": "cacahuètes", "qty": "60 g de cacahuètes" },
      { "key": "piment", "qty": "4-5 piments séchés" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "gingembre", "qty": "1 cm de gingembre" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "vinaigre noir", "qty": "1 c. à soupe de vinaigre noir" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" }
    ],
    "steps": [
      "Fais mariner le poulet en dés avec un peu de sauce soja.",
      "Fais revenir les piments séchés et l'ail-gingembre dans l'huile chaude 1 min.",
      "Ajoute le poulet et fais sauter jusqu'à ce qu'il soit doré.",
      "Mélange sauce soja, vinaigre noir et sucre, verse dans la poêle.",
      "Ajoute les cacahuètes en fin de cuisson et mélange bien."
    ],
    "tip": "Astuce : ajuste le nombre de piments séchés selon ton goût, ils parfument surtout l'huile."
  },
  {
    "id": "ch-boeuf-sichuan-piment",
    "name": "Bœuf sauté au piment façon Sichuan",
    "cuisine": "chinoise",
    "difficulty": "difficile",
    "time": 30,
    "servings": 3,
    "ingredients": [
      { "key": "bœuf", "qty": "300 g de bœuf émincé fin" },
      { "key": "piment", "qty": "3-4 piments frais ou séchés" },
      { "key": "poivre du sichuan", "qty": "1 c. à café de poivre du sichuan" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "huile neutre", "qty": "2 c. à soupe d'huile" }
    ],
    "steps": [
      "Fais mariner le bœuf émincé très fin avec un peu de sauce soja et de fécule.",
      "Fais chauffer l'huile avec le poivre du sichuan et les piments 1 min pour parfumer.",
      "Ajoute le bœuf et fais sauter à feu vif 2-3 min.",
      "Ajoute l'ail et les oignons verts, mélange encore 1 min.",
      "Sers immédiatement bien chaud."
    ],
    "tip": "Astuce : coupe le bœuf très finement pour une cuisson rapide et tendre."
  },
  {
    "id": "ch-soupe-aigre-piquante",
    "name": "Soupe épicée et sure (hot and sour soup)",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 25,
    "servings": 3,
    "ingredients": [
      { "key": "tofu", "qty": "150 g de tofu en lamelles" },
      { "key": "champignons noirs", "qty": "handful de champignons noirs" },
      { "key": "pousses de bambou", "qty": "handful de pousses de bambou" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "vinaigre noir", "qty": "2 c. à soupe de vinaigre noir" },
      { "key": "poivre", "qty": "poivre généreusement" },
      { "key": "bouillon de légumes", "qty": "75 cl de bouillon" }
    ],
    "steps": [
      "Fais chauffer le bouillon avec les champignons et les pousses de bambou émincés.",
      "Ajoute le tofu en lamelles, laisse mijoter 5 min.",
      "Assaisonne généreusement avec vinaigre noir et poivre.",
      "Verse l'œuf battu en filet en remuant doucement.",
      "Goûte et ajuste l'équilibre acide/piquant avant de servir."
    ],
    "tip": "Astuce : l'équilibre entre le vinaigre et le poivre fait tout le caractère de cette soupe, ajuste à ton goût."
  },
  {
    "id": "ch-aubergines-yuxiang",
    "name": "Aubergines braisées à la sichuanaise (yu xiang qiezi)",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 30,
    "servings": 3,
    "ingredients": [
      { "key": "aubergine", "qty": "2 aubergines" },
      { "key": "pâte de piment doubanjiang", "qty": "1 c. à soupe de pâte doubanjiang" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "gingembre", "qty": "1 cm de gingembre" },
      { "key": "vinaigre noir", "qty": "1 c. à soupe de vinaigre noir" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" },
      { "key": "sauce soja", "qty": "1 c. à soupe de sauce soja" }
    ],
    "steps": [
      "Coupe les aubergines en bâtonnets et fais-les dorer à la poêle jusqu'à ce qu'elles soient tendres, réserve.",
      "Fais revenir l'ail, le gingembre et la pâte doubanjiang 1 min dans un peu d'huile.",
      "Mélange vinaigre noir, sucre et sauce soja, ajoute dans la poêle.",
      "Remets les aubergines et laisse mijoter 5 min en mélangeant bien.",
      "Sers avec du riz."
    ],
    "tip": "Astuce : le nom de ce plat évoque une saveur de poisson sans en contenir, c'est l'équilibre sucré-salé-acide qui lui donne ce nom."
  },
  {
    "id": "ch-nouilles-dandan",
    "name": "Nouilles dandan épicées",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 25,
    "servings": 2,
    "ingredients": [
      { "key": "nouilles de riz", "qty": "200 g de nouilles" },
      { "key": "porc", "qty": "150 g de porc haché" },
      { "key": "pâte de piment doubanjiang", "qty": "1 c. à soupe de pâte doubanjiang" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "huile de sésame", "qty": "1 c. à soupe d'huile de sésame" },
      { "key": "cacahuètes", "qty": "30 g de cacahuètes concassées" }
    ],
    "steps": [
      "Fais cuire les nouilles selon le paquet.",
      "Fais revenir le porc haché avec l'ail et la pâte doubanjiang jusqu'à ce qu'il soit bien doré.",
      "Mélange sauce soja et huile de sésame au fond de chaque bol.",
      "Ajoute les nouilles chaudes puis la viande épicée par-dessus.",
      "Parsème de cacahuètes concassées avant de servir."
    ],
    "tip": "Astuce : mélange bien tout au fond du bol avant de manger pour répartir la sauce."
  },
  {
    "id": "ch-poisson-vapeur-cantonais",
    "name": "Poisson à la vapeur façon cantonaise",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 20,
    "servings": 2,
    "ingredients": [
      { "key": "saumon", "qty": "2 filets de saumon (ou poisson blanc)" },
      { "key": "gingembre", "qty": "2 cm de gingembre" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "huile neutre", "qty": "2 c. à soupe d'huile" }
    ],
    "steps": [
      "Dépose le poisson sur une assiette creuse avec des lamelles de gingembre.",
      "Fais cuire à la vapeur 8-10 min selon l'épaisseur, jusqu'à ce que le poisson soit juste cuit.",
      "Parsème d'oignons verts finement coupés.",
      "Fais chauffer un peu d'huile jusqu'à ce qu'elle fume légèrement et verse-la sur les oignons verts.",
      "Arrose de sauce soja et sers aussitôt."
    ],
    "tip": "Astuce : l'huile très chaude versée à la fin libère tout le parfum du gingembre et de l'oignon."
  },
  {
    "id": "ch-travers-porc-aigre-doux",
    "name": "Travers de porc aigre-doux",
    "cuisine": "chinoise",
    "difficulty": "difficile",
    "time": 60,
    "servings": 4,
    "ingredients": [
      { "key": "travers de porc", "qty": "800 g de travers de porc" },
      { "key": "sauce soja", "qty": "3 c. à soupe de sauce soja" },
      { "key": "vinaigre", "qty": "3 c. à soupe de vinaigre" },
      { "key": "sucre", "qty": "3 c. à soupe de sucre" },
      { "key": "ail", "qty": "3 gousses d'ail" },
      { "key": "gingembre", "qty": "1 cm de gingembre" }
    ],
    "steps": [
      "Fais dorer les travers de porc de tous les côtés dans une cocotte.",
      "Ajoute l'ail et le gingembre, fais revenir 1 min.",
      "Mélange sauce soja, vinaigre et sucre, verse dans la cocotte avec un peu d'eau.",
      "Laisse mijoter à couvert 40 min en retournant de temps en temps.",
      "Retire le couvercle en fin de cuisson pour laisser la sauce réduire et napper la viande."
    ],
    "tip": "Astuce : laisse bien réduire la sauce à la fin, c'est elle qui donne tout le côté laqué du plat."
  },
  {
    "id": "ch-porc-braise-hongshao",
    "name": "Porc braisé à la sauce soja (hongshao rou)",
    "cuisine": "chinoise",
    "difficulty": "difficile",
    "time": 80,
    "servings": 4,
    "ingredients": [
      { "key": "porc", "qty": "600 g de poitrine de porc" },
      { "key": "sucre", "qty": "3 c. à soupe de sucre" },
      { "key": "sauce soja", "qty": "3 c. à soupe de sauce soja" },
      { "key": "vin de riz shaoxing", "qty": "3 c. à soupe de vin de riz shaoxing" },
      { "key": "cinq épices", "qty": "1 c. à café de cinq épices" },
      { "key": "gingembre", "qty": "2 cm de gingembre" }
    ],
    "steps": [
      "Coupe la poitrine de porc en gros cubes et blanchis-la 3 min dans l'eau bouillante.",
      "Fais caraméliser le sucre dans une cocotte jusqu'à ce qu'il soit ambré.",
      "Ajoute le porc et fais-le dorer dans le caramel.",
      "Ajoute la sauce soja, le vin de riz, le gingembre et le cinq épices, couvre d'eau.",
      "Laisse mijoter à couvert 1h, jusqu'à ce que le porc soit fondant et la sauce bien réduite."
    ],
    "tip": "Astuce : le caramel de sucre donne la couleur et la brillance typiques de ce plat, ne le brûle pas."
  },
  {
    "id": "ch-boeuf-braise-anis",
    "name": "Bœuf braisé à la sauce soja et à l'anis",
    "cuisine": "chinoise",
    "difficulty": "difficile",
    "time": 110,
    "servings": 4,
    "ingredients": [
      { "key": "bœuf", "qty": "600 g de bœuf à braiser" },
      { "key": "sauce soja", "qty": "3 c. à soupe de sauce soja" },
      { "key": "cinq épices", "qty": "1 c. à café de cinq épices" },
      { "key": "gingembre", "qty": "2 cm de gingembre" },
      { "key": "ail", "qty": "3 gousses d'ail" },
      { "key": "carottes", "qty": "2 carottes" }
    ],
    "steps": [
      "Fais dorer le bœuf en morceaux dans une cocotte.",
      "Ajoute l'ail, le gingembre et le cinq épices, fais revenir 1 min.",
      "Ajoute la sauce soja et couvre largement d'eau.",
      "Laisse mijoter à couvert 1h30 à feu doux.",
      "Ajoute les carottes en morceaux 20 min avant la fin de cuisson."
    ],
    "tip": "Astuce : plus la cuisson est lente, plus le bœuf sera fondant."
  },
  {
    "id": "ch-canard-gingembre-oignons",
    "name": "Canard sauté au gingembre et oignons verts",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 20,
    "servings": 3,
    "ingredients": [
      { "key": "canard", "qty": "300 g de magret de canard émincé" },
      { "key": "gingembre", "qty": "2 cm de gingembre" },
      { "key": "oignons verts", "qty": "3 oignons verts" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "vin de riz shaoxing", "qty": "1 c. à soupe de vin de riz shaoxing" }
    ],
    "steps": [
      "Émince le magret de canard en fines tranches.",
      "Fais chauffer une poêle sans matière grasse et fais dorer le canard côté peau 3 min.",
      "Ajoute le gingembre émincé et fais revenir 1 min.",
      "Ajoute la sauce soja et un peu de vin de riz shaoxing.",
      "Termine avec les oignons verts et sers aussitôt avec du riz."
    ],
    "tip": "Astuce : démarre le canard côté peau dans une poêle froide pour qu'il rende bien sa graisse."
  },
  {
    "id": "ch-haricots-verts-sichuan",
    "name": "Haricots verts sautés épicés façon sichuanaise",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 25,
    "servings": 3,
    "ingredients": [
      { "key": "haricots verts", "qty": "400 g de haricots verts" },
      { "key": "porc", "qty": "100 g de porc haché (optionnel)" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "pâte de piment doubanjiang", "qty": "1 c. à soupe de pâte doubanjiang" },
      { "key": "sauce soja", "qty": "1 c. à soupe de sauce soja" }
    ],
    "steps": [
      "Fais sauter ou frire rapidement les haricots verts jusqu'à ce qu'ils se rident légèrement, réserve.",
      "Fais revenir le porc haché jusqu'à ce qu'il soit croustillant.",
      "Ajoute l'ail et la pâte doubanjiang, fais revenir 1 min.",
      "Remets les haricots verts, ajoute la sauce soja.",
      "Mélange bien à feu vif 2 min et sers."
    ],
    "tip": "Astuce : les haricots légèrement ridés à la cuisson ont plus de goût et de texture."
  },
  {
    "id": "ch-pousses-bambou-porc",
    "name": "Pousses de bambou sautées au porc",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 20,
    "servings": 3,
    "ingredients": [
      { "key": "pousses de bambou", "qty": "300 g de pousses de bambou" },
      { "key": "porc", "qty": "200 g de porc émincé" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "huile de sésame", "qty": "1 c. à café d'huile de sésame" }
    ],
    "steps": [
      "Émince les pousses de bambou en fines lamelles.",
      "Fais revenir le porc émincé à feu vif jusqu'à ce qu'il soit doré.",
      "Ajoute l'ail et fais revenir 1 min.",
      "Ajoute les pousses de bambou et la sauce soja, fais sauter 4-5 min.",
      "Termine avec un filet d'huile de sésame."
    ],
    "tip": "Astuce : les pousses de bambou en bocal doivent être rincées avant utilisation pour retirer le goût de saumure."
  },
  {
    "id": "ch-tofu-champignons-noirs",
    "name": "Tofu sauté aux champignons noirs",
    "cuisine": "chinoise",
    "difficulty": "facile",
    "time": 20,
    "servings": 3,
    "ingredients": [
      { "key": "tofu", "qty": "300 g de tofu ferme" },
      { "key": "champignons noirs", "qty": "handful de champignons noirs" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "gingembre", "qty": "1 cm de gingembre" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "huile de sésame", "qty": "1 c. à café d'huile de sésame" }
    ],
    "steps": [
      "Coupe le tofu en cubes et fais-le dorer légèrement à la poêle, réserve.",
      "Réhydrate les champignons noirs dans l'eau chaude si besoin, puis émince-les.",
      "Fais revenir l'ail et le gingembre 1 min, ajoute les champignons.",
      "Remets le tofu, ajoute la sauce soja.",
      "Mélange délicatement et termine avec un filet d'huile de sésame."
    ],
    "tip": "Astuce : fais dorer le tofu avant de l'ajouter à la sauce, il tiendra mieux à la cuisson."
  },
  {
    "id": "ch-riz-saute-crevettes",
    "name": "Riz sauté aux crevettes et petits légumes",
    "cuisine": "chinoise",
    "difficulty": "facile",
    "time": 20,
    "servings": 3,
    "ingredients": [
      { "key": "riz", "qty": "300 g de riz cuit" },
      { "key": "crevettes", "qty": "150 g de crevettes" },
      { "key": "carottes", "qty": "1 carotte" },
      { "key": "maïs", "qty": "80 g de maïs" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" }
    ],
    "steps": [
      "Fais revenir les crevettes 2 min, réserve.",
      "Fais brouiller l'œuf rapidement dans la même poêle.",
      "Ajoute le riz cuit et fais sauter 3-4 min en l'émiettant.",
      "Ajoute la carotte en petits dés et le maïs.",
      "Remets les crevettes, ajoute la sauce soja et mélange bien."
    ],
    "tip": "Astuce : utilise du riz froid de la veille, il se sépare beaucoup mieux à la cuisson."
  },
  {
    "id": "ch-nouilles-froides-sesame",
    "name": "Nouilles froides au sésame",
    "cuisine": "chinoise",
    "difficulty": "facile",
    "time": 15,
    "servings": 2,
    "ingredients": [
      { "key": "nouilles de riz", "qty": "200 g de nouilles" },
      { "key": "pâte de sésame", "qty": "2 c. à soupe de pâte de sésame (ou tahini)" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "vinaigre noir", "qty": "1 c. à soupe de vinaigre noir" },
      { "key": "ail", "qty": "1 gousse d'ail" },
      { "key": "huile de sésame", "qty": "1 c. à café d'huile de sésame" },
      { "key": "concombre", "qty": "1/2 concombre" }
    ],
    "steps": [
      "Fais cuire les nouilles, égoutte-les et rince-les à l'eau froide.",
      "Mélange pâte de sésame, sauce soja, vinaigre noir, ail écrasé et un peu d'eau pour une sauce lisse.",
      "Coupe le concombre en fins bâtonnets.",
      "Mélange les nouilles froides avec la sauce.",
      "Dépose le concombre par-dessus et termine avec un filet d'huile de sésame."
    ],
    "tip": "Astuce : rince bien les nouilles à l'eau froide pour stopper la cuisson et éviter qu'elles collent."
  },
  {
    "id": "ch-concombre-smash-ail",
    "name": "Salade de concombre écrasé à l'ail",
    "cuisine": "chinoise",
    "difficulty": "facile",
    "time": 15,
    "servings": 3,
    "ingredients": [
      { "key": "concombre", "qty": "2 concombres" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "vinaigre de riz", "qty": "2 c. à soupe de vinaigre de riz" },
      { "key": "sauce soja", "qty": "1 c. à soupe de sauce soja" },
      { "key": "huile de sésame", "qty": "1 c. à café d'huile de sésame" },
      { "key": "sucre", "qty": "1 c. à café de sucre" }
    ],
    "steps": [
      "Écrase les concombres avec le plat d'un couteau ou d'un rouleau pour les faire légèrement éclater.",
      "Coupe-les en morceaux grossiers.",
      "Mélange ail écrasé, vinaigre de riz, sauce soja, sucre et huile de sésame.",
      "Verse la sauce sur les concombres.",
      "Laisse mariner 10 min au frais avant de servir."
    ],
    "tip": "Astuce : écraser le concombre plutôt que le trancher permet à la sauce de mieux pénétrer."
  },
  {
    "id": "ch-boulettes-porc-vapeur-lion",
    "name": "Boulettes de porc à la vapeur (têtes de lion)",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "porc", "qty": "400 g de porc haché" },
      { "key": "chou chinois", "qty": "1/2 chou chinois" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "gingembre", "qty": "1 cm de gingembre" },
      { "key": "sauce soja", "qty": "1 c. à soupe de sauce soja" },
      { "key": "œufs", "qty": "1 œuf" }
    ],
    "steps": [
      "Mélange le porc haché, l'oignon vert et le gingembre hachés, l'œuf et la sauce soja.",
      "Forme de grosses boulettes avec les mains humides.",
      "Dispose les boulettes sur un lit de chou chinois émincé dans une cocotte ou un plat vapeur.",
      "Fais cuire à la vapeur ou à couvert avec un peu de bouillon pendant 25-30 min.",
      "Sers les boulettes avec le chou fondant."
    ],
    "tip": "Astuce : des mains humides facilitent le façonnage des boulettes sans que la viande ne colle."
  },
  {
    "id": "ch-raviolis-shui-jiao",
    "name": "Raviolis chinois pochés (shui jiao)",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 45,
    "servings": 4,
    "ingredients": [
      { "key": "porc", "qty": "300 g de porc haché" },
      { "key": "chou chinois", "qty": "1/4 de chou chinois" },
      { "key": "nori", "qty": "20 feuilles de raviolis chinois" },
      { "key": "gingembre", "qty": "1 cm de gingembre" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "huile de sésame", "qty": "1 c. à soupe d'huile de sésame" }
    ],
    "steps": [
      "Hache finement le chou chinois et mélange-le avec le porc, le gingembre, la sauce soja et l'huile de sésame.",
      "Dépose une cuillère de farce au centre de chaque feuille, humidifie les bords et referme en demi-lune en pinçant bien.",
      "Porte une grande casserole d'eau à ébullition.",
      "Plonge les raviolis et laisse cuire jusqu'à ce qu'ils remontent à la surface, 5-6 min.",
      "Égoutte et sers avec une sauce soja-vinaigre."
    ],
    "tip": "Astuce : pince bien les bords pour que les raviolis ne s'ouvrent pas à la cuisson."
  },
  {
    "id": "ch-char-siu-bao",
    "name": "Pain vapeur farci au porc caramélisé (char siu bao)",
    "cuisine": "chinoise",
    "difficulty": "difficile",
    "time": 90,
    "servings": 6,
    "ingredients": [
      { "key": "farine", "qty": "300 g de farine à pain vapeur" },
      { "key": "levure chimique", "qty": "1 sachet de levure boulangère" },
      { "key": "porc", "qty": "200 g de porc char siu ou braisé émincé" },
      { "key": "sauce hoisin", "qty": "2 c. à soupe de sauce hoisin" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" }
    ],
    "steps": [
      "Prépare une pâte à pain vapeur avec farine, levure, eau tiède et un peu de sucre, laisse-la lever 1h.",
      "Mélange le porc émincé avec un peu de sauce hoisin pour la farce.",
      "Divise la pâte en boules, aplatis-les et garnis de farce, puis referme en pochette.",
      "Laisse reposer 15 min sur un carré de papier sulfurisé.",
      "Fais cuire à la vapeur 12-15 min jusqu'à ce que les pains soient bien gonflés."
    ],
    "tip": "Astuce : laisse reposer les pains garnis avant cuisson, ils gonfleront mieux à la vapeur."
  },
  {
    "id": "ch-galette-oignon-vapeur",
    "name": "Galette à l'oignon (cong you bing)",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 45,
    "servings": 4,
    "ingredients": [
      { "key": "farine", "qty": "300 g de farine" },
      { "key": "oignons verts", "qty": "4 oignons verts" },
      { "key": "huile de sésame", "qty": "2 c. à soupe d'huile de sésame" },
      { "key": "sel", "qty": "1 pincée de sel" }
    ],
    "steps": [
      "Mélange la farine avec de l'eau chaude pour obtenir une pâte souple, laisse reposer 20 min.",
      "Étale la pâte en un grand rectangle fin, badigeonne d'huile de sésame et parsème d'oignons verts hachés et de sel.",
      "Roule la pâte en boudin puis enroule-la sur elle-même en escargot.",
      "Aplatis à nouveau au rouleau en un disque.",
      "Fais cuire à la poêle 3-4 min de chaque côté jusqu'à ce que ce soit bien doré et croustillant."
    ],
    "tip": "Astuce : le roulage en escargot est ce qui crée les jolies couches feuilletées."
  },
  {
    "id": "ch-oeufs-marines-the",
    "name": "Œufs mollets marinés au thé et au soja",
    "cuisine": "chinoise",
    "difficulty": "facile",
    "time": 20,
    "servings": 6,
    "ingredients": [
      { "key": "œufs", "qty": "6 œufs" },
      { "key": "sauce soja", "qty": "4 c. à soupe de sauce soja" },
      { "key": "cinq épices", "qty": "1 c. à café de cinq épices" },
      { "key": "thé noir", "qty": "2 sachets de thé noir" }
    ],
    "steps": [
      "Fais cuire les œufs 6-7 min dans l'eau bouillante pour qu'ils restent mollets, puis passe-les sous l'eau froide.",
      "Fissure légèrement la coquille partout sans la retirer.",
      "Prépare une infusion de thé noir avec la sauce soja et le cinq épices.",
      "Fais mariner les œufs fissurés dans ce mélange au moins 4h (idéalement une nuit) au réfrigérateur.",
      "Écale juste avant de servir pour révéler les jolis motifs marbrés."
    ],
    "tip": "Astuce : fissure bien toute la coquille pour que le motif marbré soit joli une fois écalé."
  },
  {
    "id": "ch-wontons-huile-piquante",
    "name": "Wontons à l'huile pimentée (hong you chaoshou)",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 40,
    "servings": 3,
    "ingredients": [
      { "key": "porc", "qty": "250 g de porc haché" },
      { "key": "nori", "qty": "20 feuilles de wonton" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "piment", "qty": "2 c. à soupe d'huile pimentée" },
      { "key": "ail", "qty": "2 gousses d'ail" }
    ],
    "steps": [
      "Mélange le porc haché, l'oignon vert, la sauce soja et un peu de gingembre pour la farce.",
      "Garnis et replie les wontons en triangle puis en pince.",
      "Fais-les cuire 5-6 min dans l'eau bouillante jusqu'à ce qu'ils flottent.",
      "Prépare une sauce avec de l'huile pimentée, de l'ail écrasé et un peu de sauce soja au fond des bols.",
      "Égoutte les wontons et dépose-les directement dans la sauce, mélange avant de servir."
    ],
    "tip": "Astuce : la sauce se prépare directement au fond du bol, les wontons chauds viennent la réchauffer."
  },
  {
    "id": "ch-canard-pekinois-simplifie",
    "name": "Canard façon pékinoise simplifié",
    "cuisine": "chinoise",
    "difficulty": "difficile",
    "time": 60,
    "servings": 4,
    "ingredients": [
      { "key": "canard", "qty": "4 cuisses ou magrets de canard" },
      { "key": "miel", "qty": "2 c. à soupe de miel" },
      { "key": "sauce hoisin", "qty": "3 c. à soupe de sauce hoisin" },
      { "key": "cinq épices", "qty": "1 c. à café de cinq épices" },
      { "key": "farine", "qty": "8 crêpes chinoises fines (ou tortillas)" },
      { "key": "concombre", "qty": "1/2 concombre" },
      { "key": "oignons verts", "qty": "3 oignons verts" }
    ],
    "steps": [
      "Badigeonne le canard de miel et de cinq épices, laisse reposer 30 min.",
      "Fais cuire au four à 190°C 30-35 min jusqu'à ce que la peau soit bien croustillante.",
      "Laisse reposer puis découpe la viande en fines tranches avec la peau.",
      "Réchauffe de fines crêpes ou tortillas.",
      "Garnis chaque crêpe de canard, de bâtonnets de concombre, d'oignon vert et d'un peu de sauce hoisin, puis roule."
    ],
    "tip": "Astuce : découpe des bâtonnets fins de concombre et d'oignon vert, c'est ce qui apporte le croquant."
  },
  {
    "id": "ch-poulet-bang-bang",
    "name": "Poulet sauce sésame façon Bang Bang",
    "cuisine": "chinoise",
    "difficulty": "facile",
    "time": 30,
    "servings": 3,
    "ingredients": [
      { "key": "poulet", "qty": "2 blancs de poulet" },
      { "key": "pâte de sésame", "qty": "2 c. à soupe de pâte de sésame (ou tahini)" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "vinaigre noir", "qty": "1 c. à soupe de vinaigre noir" },
      { "key": "ail", "qty": "1 gousse d'ail" },
      { "key": "huile de sésame", "qty": "1 c. à café d'huile de sésame" },
      { "key": "concombre", "qty": "1 concombre" }
    ],
    "steps": [
      "Fais pocher les blancs de poulet dans l'eau frémissante 15 min, laisse refroidir puis effiloche-les.",
      "Mélange pâte de sésame, sauce soja, vinaigre noir, ail écrasé et un peu d'eau pour la sauce.",
      "Coupe le concombre en bâtonnets et dispose-le dans les assiettes.",
      "Pose le poulet effiloché par-dessus.",
      "Nappe généreusement de sauce au sésame."
    ],
    "tip": "Astuce : pocher le poulet plutôt que de le cuire à la poêle le garde très moelleux."
  },
  {
    "id": "ch-boeuf-oignon-poivre-noir",
    "name": "Bœuf sauté à l'oignon et au poivre noir",
    "cuisine": "chinoise",
    "difficulty": "facile",
    "time": 20,
    "servings": 3,
    "ingredients": [
      { "key": "bœuf", "qty": "300 g de bœuf émincé" },
      { "key": "oignon", "qty": "2 oignons en lamelles" },
      { "key": "poivre", "qty": "poivre fraîchement moulu, généreusement" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "sauce huître", "qty": "1 c. à soupe de sauce d'huître" }
    ],
    "steps": [
      "Fais mariner le bœuf émincé avec un peu de sauce soja et de poivre fraîchement moulu.",
      "Fais revenir le bœuf à feu vif 2 min, réserve.",
      "Fais sauter l'oignon en lamelles jusqu'à ce qu'il soit translucide et légèrement doré.",
      "Remets le bœuf, ajoute la sauce huître et du poivre généreusement.",
      "Mélange bien et sers avec du riz."
    ],
    "tip": "Astuce : n'hésite pas sur le poivre fraîchement moulu, c'est lui qui donne le caractère du plat."
  },
  {
    "id": "ch-crevettes-sauce-xo",
    "name": "Crevettes sautées sauce XO",
    "cuisine": "chinoise",
    "difficulty": "difficile",
    "time": 20,
    "servings": 3,
    "ingredients": [
      { "key": "crevettes", "qty": "400 g de crevettes" },
      { "key": "sauce xo", "qty": "2 c. à soupe de sauce XO" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "huile neutre", "qty": "1 c. à soupe d'huile" }
    ],
    "steps": [
      "Fais revenir l'ail dans l'huile chaude 30 secondes.",
      "Ajoute les crevettes et fais-les sauter 2-3 min jusqu'à ce qu'elles soient roses.",
      "Ajoute le poivron en lanières, fais sauter 2 min.",
      "Incorpore une à deux cuillères de sauce XO selon ton goût.",
      "Mélange bien et termine avec les oignons verts."
    ],
    "tip": "Astuce : la sauce XO est très parfumée et salée, une petite quantité suffit largement."
  },
  {
    "id": "ch-porc-pousses-soja",
    "name": "Porc sauté aux pousses de soja",
    "cuisine": "chinoise",
    "difficulty": "facile",
    "time": 15,
    "servings": 3,
    "ingredients": [
      { "key": "porc", "qty": "250 g de porc émincé" },
      { "key": "pousses de soja", "qty": "300 g de pousses de soja" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "huile de sésame", "qty": "1 c. à café d'huile de sésame" }
    ],
    "steps": [
      "Fais revenir le porc émincé à feu vif jusqu'à ce qu'il soit doré, réserve.",
      "Fais revenir l'ail 30 secondes dans la même poêle.",
      "Ajoute les pousses de soja et fais sauter rapidement 2 min pour qu'elles restent croquantes.",
      "Remets le porc, ajoute la sauce soja.",
      "Termine avec un filet d'huile de sésame et les oignons verts."
    ],
    "tip": "Astuce : ne cuis pas trop longtemps les pousses de soja, elles doivent rester croquantes."
  },
  {
    "id": "ch-riz-gluant-porc-champignons",
    "name": "Riz gluant vapeur au porc et aux champignons",
    "cuisine": "chinoise",
    "difficulty": "difficile",
    "time": 60,
    "servings": 4,
    "ingredients": [
      { "key": "riz gluant", "qty": "300 g de riz gluant (trempé la veille)" },
      { "key": "porc", "qty": "150 g de porc émincé" },
      { "key": "champignons noirs", "qty": "handful de champignons noirs" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "cinq épices", "qty": "1/2 c. à café de cinq épices" }
    ],
    "steps": [
      "Fais tremper le riz gluant dans l'eau pendant au moins 4h ou toute une nuit, puis égoutte-le.",
      "Fais revenir le porc émincé avec les champignons noirs réhydratés et le cinq épices.",
      "Mélange la viande avec le riz gluant égoutté et un peu de sauce soja.",
      "Dispose le tout dans un panier vapeur tapissé de papier sulfurisé.",
      "Fais cuire à la vapeur 30-35 min en remuant à mi-cuisson, jusqu'à ce que le riz soit translucide et tendre."
    ],
    "tip": "Astuce : le trempage du riz gluant est indispensable, ne le saute pas."
  },
  {
    "id": "ch-boules-riz-gluant-sesame-noir",
    "name": "Boules de riz gluant fourrées au sésame noir (tangyuan)",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 45,
    "servings": 4,
    "ingredients": [
      { "key": "riz gluant", "qty": "200 g de farine de riz gluant" },
      { "key": "pâte de sésame noir", "qty": "100 g de pâte de sésame noir" },
      { "key": "sucre", "qty": "2 c. à soupe de sucre" }
    ],
    "steps": [
      "Mélange la pâte de sésame noir avec un peu de sucre pour la farce, façonne-la en petites billes et place-les au congélateur 15 min.",
      "Mélange la farine de riz gluant avec de l'eau tiède pour former une pâte souple.",
      "Enveloppe chaque bille de farce dans un peu de pâte et roule en boule bien lisse.",
      "Porte une casserole d'eau à ébullition et plonge les boules.",
      "Elles sont cuites quand elles remontent à la surface, sers-les dans leur eau de cuisson légèrement sucrée."
    ],
    "tip": "Astuce : passe la farce au congélateur avant de l'envelopper, c'est plus facile à manipuler."
  },
  {
    "id": "ch-salade-mangue-sagou",
    "name": "Salade de mangue au sagou",
    "cuisine": "chinoise",
    "difficulty": "facile",
    "time": 30,
    "servings": 4,
    "ingredients": [
      { "key": "mangue", "qty": "2 mangues" },
      { "key": "perles de sagou", "qty": "80 g de perles de sagou (ou tapioca)" },
      { "key": "lait de coco", "qty": "20 cl de lait de coco" },
      { "key": "sucre", "qty": "2 c. à soupe de sucre" }
    ],
    "steps": [
      "Fais cuire les perles de sagou dans l'eau bouillante selon le paquet jusqu'à ce qu'elles soient translucides, puis égoutte et rince à l'eau froide.",
      "Coupe la mangue en petits dés, réserve-en un peu pour la décoration et mixe le reste avec un peu de lait de coco.",
      "Mélange le lait de coco restant avec le sucre.",
      "Répartis la purée de mangue, les perles de sagou et les dés de mangue dans des verrines.",
      "Verse le lait de coco sucré par-dessus et réfrigère avant de servir."
    ],
    "tip": "Astuce : rince bien les perles de sagou à l'eau froide pour qu'elles ne collent pas entre elles."
  },
  {
    "id": "ch-soupe-oeufs-tomates",
    "name": "Soupe aux œufs et tomates",
    "cuisine": "chinoise",
    "difficulty": "facile",
    "time": 20,
    "servings": 3,
    "ingredients": [
      { "key": "tomates", "qty": "3 tomates" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "bouillon de légumes", "qty": "75 cl de bouillon" },
      { "key": "sauce soja", "qty": "1 c. à soupe de sauce soja" },
      { "key": "oignons verts", "qty": "2 oignons verts" }
    ],
    "steps": [
      "Fais revenir les tomates coupées en quartiers quelques minutes jusqu'à ce qu'elles rendent leur jus.",
      "Ajoute le bouillon et laisse mijoter 10 min.",
      "Assaisonne avec un peu de sauce soja.",
      "Verse les œufs battus en filet en remuant doucement pour créer des filaments.",
      "Parsème d'oignons verts avant de servir."
    ],
    "tip": "Astuce : fais bien revenir les tomates au début, ça donne toute la saveur à cette soupe simple."
  },
  {
    "id": "ch-boeuf-sauce-haricots-noirs",
    "name": "Bœuf sauté sauce aux haricots noirs",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 25,
    "servings": 3,
    "ingredients": [
      { "key": "bœuf", "qty": "300 g de bœuf émincé" },
      { "key": "sauce de haricots noirs", "qty": "2 c. à soupe de sauce de haricots noirs" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "huile neutre", "qty": "1 c. à soupe d'huile" }
    ],
    "steps": [
      "Fais mariner le bœuf émincé avec un peu de sauce soja.",
      "Fais revenir le bœuf à feu vif 2 min, réserve.",
      "Fais sauter l'oignon et le poivron 3 min.",
      "Ajoute l'ail et la sauce de haricots noirs, fais revenir 1 min.",
      "Remets le bœuf et mélange bien 1-2 min avant de servir."
    ],
    "tip": "Astuce : la sauce aux haricots noirs est assez salée, inutile de resaler le plat."
  },
  {
    "id": "ch-porc-aigre-doux-shanghai",
    "name": "Porc aigre-doux façon Shanghai",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 60,
    "servings": 4,
    "ingredients": [
      { "key": "porc", "qty": "400 g de poitrine de porc en morceaux" },
      { "key": "vinaigre noir", "qty": "2 c. à soupe de vinaigre noir" },
      { "key": "sucre", "qty": "2 c. à soupe de sucre" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "vin de riz shaoxing", "qty": "2 c. à soupe de vin de riz shaoxing" }
    ],
    "steps": [
      "Fais blanchir les morceaux de porc 3 min dans l'eau bouillante, égoutte.",
      "Fais dorer le porc dans une cocotte avec un peu d'huile.",
      "Ajoute la sauce soja, le vin de riz, le vinaigre noir et le sucre, couvre d'eau.",
      "Laisse mijoter à couvert 45 min à feu doux.",
      "Retire le couvercle en fin de cuisson pour faire réduire la sauce jusqu'à ce qu'elle nappe la viande."
    ],
    "tip": "Astuce : le vinaigre noir donne une saveur plus ronde et moins acide que le vinaigre blanc."
  },
  {
    "id": "ch-poisson-braise-shanghai",
    "name": "Poisson braisé à la sauce soja noire façon shanghaïenne",
    "cuisine": "chinoise",
    "difficulty": "difficile",
    "time": 35,
    "servings": 3,
    "ingredients": [
      { "key": "saumon", "qty": "1 poisson entier ou des filets" },
      { "key": "sauce soja", "qty": "3 c. à soupe de sauce soja" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" },
      { "key": "vin de riz shaoxing", "qty": "2 c. à soupe de vin de riz shaoxing" },
      { "key": "gingembre", "qty": "2 cm de gingembre" },
      { "key": "oignons verts", "qty": "2 oignons verts" }
    ],
    "steps": [
      "Fais dorer le poisson de chaque côté dans une poêle huilée.",
      "Ajoute le gingembre en lamelles.",
      "Mélange sauce soja, sucre et vin de riz shaoxing, verse dans la poêle avec un peu d'eau.",
      "Laisse mijoter à couvert 10-15 min en arrosant régulièrement.",
      "Parsème d'oignons verts juste avant de servir."
    ],
    "tip": "Astuce : arrose régulièrement le poisson pendant la cuisson pour qu'il reste moelleux."
  },
  {
    "id": "ch-riz-yangzhou",
    "name": "Riz frit façon Yangzhou",
    "cuisine": "chinoise",
    "difficulty": "facile",
    "time": 20,
    "servings": 3,
    "ingredients": [
      { "key": "riz", "qty": "300 g de riz cuit" },
      { "key": "jambon", "qty": "80 g de jambon" },
      { "key": "crevettes", "qty": "100 g de crevettes" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "maïs", "qty": "80 g de petits pois ou maïs" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" }
    ],
    "steps": [
      "Fais revenir les crevettes 2 min, réserve.",
      "Fais brouiller les œufs rapidement dans la même poêle.",
      "Ajoute le riz cuit et fais sauter 3-4 min.",
      "Ajoute le jambon en petits dés, les petits pois et les crevettes.",
      "Ajoute la sauce soja, mélange bien et termine avec les oignons verts."
    ],
    "tip": "Astuce : ce riz frit est connu pour la variété de petits ingrédients qu'il contient, n'hésite pas à varier selon ce que tu as."
  },
  {
    "id": "ch-boeuf-cumin-xinjiang",
    "name": "Bœuf sauté au cumin façon Xinjiang",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 25,
    "servings": 3,
    "ingredients": [
      { "key": "bœuf", "qty": "300 g de bœuf émincé" },
      { "key": "cumin", "qty": "2 c. à café de cumin" },
      { "key": "piment", "qty": "1 c. à café de piment en poudre" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "coriandre fraîche", "qty": "un peu de coriandre fraîche" }
    ],
    "steps": [
      "Fais mariner le bœuf émincé avec un peu de cumin et de sauce soja.",
      "Fais revenir l'oignon jusqu'à ce qu'il soit translucide, réserve.",
      "Fais revenir le bœuf à feu vif 2-3 min avec l'ail.",
      "Ajoute généreusement du cumin et du piment, mélange bien.",
      "Remets l'oignon, termine avec de la coriandre fraîche ciselée."
    ],
    "tip": "Astuce : torréfie le cumin quelques secondes dans l'huile chaude avant d'ajouter la viande pour plus de parfum."
  },
  {
    "id": "ch-tofu-croustillant-mala",
    "name": "Tofu croustillant sauce mala",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 30,
    "servings": 3,
    "ingredients": [
      { "key": "tofu", "qty": "400 g de tofu ferme" },
      { "key": "farine", "qty": "3 c. à soupe de farine" },
      { "key": "pâte de piment doubanjiang", "qty": "1 c. à soupe de pâte doubanjiang" },
      { "key": "poivre du sichuan", "qty": "1 c. à café de poivre du sichuan" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "sauce soja", "qty": "1 c. à soupe de sauce soja" }
    ],
    "steps": [
      "Coupe le tofu en cubes, enrobe-le légèrement de farine.",
      "Fais-le dorer à la poêle dans l'huile chaude jusqu'à ce qu'il soit bien croustillant de tous les côtés.",
      "Fais revenir l'ail, la pâte doubanjiang et le poivre du sichuan moulu dans un peu d'huile.",
      "Ajoute la sauce soja et un peu d'eau pour lier la sauce.",
      "Remets le tofu croustillant et enrobe-le rapidement de sauce sans le laisser ramollir."
    ],
    "tip": "Astuce : enrobe le tofu de sauce juste avant de servir pour qu'il garde son croustillant."
  },
  {
    "id": "ch-boeuf-epice-hunan",
    "name": "Bœuf épicé façon Hunan",
    "cuisine": "chinoise",
    "difficulty": "difficile",
    "time": 25,
    "servings": 3,
    "ingredients": [
      { "key": "bœuf", "qty": "300 g de bœuf émincé" },
      { "key": "piment", "qty": "4-5 piments frais" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "gingembre", "qty": "1 cm de gingembre" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "vinaigre noir", "qty": "1 c. à soupe de vinaigre noir" }
    ],
    "steps": [
      "Fais mariner le bœuf émincé avec un peu de sauce soja.",
      "Fais revenir les piments frais, l'ail et le gingembre dans l'huile chaude pour bien parfumer.",
      "Ajoute le bœuf et fais sauter à feu vif 2-3 min.",
      "Ajoute le poivron en lanières, fais sauter encore 2 min.",
      "Termine avec un trait de vinaigre noir et mélange bien."
    ],
    "tip": "Astuce : la cuisine du Hunan est réputée pour son piquant franc, ajuste la quantité de piment selon ta tolérance."
  },
  {
    "id": "ch-poulet-fume-the",
    "name": "Poulet fumé au thé (smoked tea chicken)",
    "cuisine": "chinoise",
    "difficulty": "difficile",
    "time": 50,
    "servings": 4,
    "ingredients": [
      { "key": "poulet", "qty": "4 hauts de cuisse de poulet" },
      { "key": "thé noir", "qty": "3 c. à soupe de thé noir" },
      { "key": "sucre", "qty": "2 c. à soupe de sucre" },
      { "key": "cinq épices", "qty": "1 c. à café de cinq épices" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" }
    ],
    "steps": [
      "Fais mariner le poulet dans la sauce soja et le cinq épices au moins 1h.",
      "Fais cuire le poulet à la vapeur ou au four jusqu'à ce qu'il soit cuit.",
      "Tapisse le fond d'une cocotte de papier aluminium avec le thé noir et le sucre.",
      "Pose une grille avec le poulet par-dessus, couvre hermétiquement.",
      "Fais chauffer à feu vif quelques minutes jusqu'à ce que de la fumée se forme, puis laisse fumer à couvert 10 min hors du feu."
    ],
    "tip": "Astuce : fais cette étape de fumage dans une cuisine bien ventilée ou dehors."
  },
  {
    "id": "ch-soupe-nouilles-boeuf-lanzhou",
    "name": "Soupe de nouilles au bœuf épicée façon Lanzhou",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 120,
    "servings": 3,
    "ingredients": [
      { "key": "nouilles de riz", "qty": "250 g de nouilles (ou nouilles de blé fraîches)" },
      { "key": "bœuf", "qty": "300 g de bœuf à mijoter" },
      { "key": "cinq épices", "qty": "1 c. à café de cinq épices" },
      { "key": "piment", "qty": "huile pimentée, selon goût" },
      { "key": "coriandre fraîche", "qty": "un peu de coriandre fraîche" },
      { "key": "oignons verts", "qty": "2 oignons verts" }
    ],
    "steps": [
      "Fais mijoter le bœuf dans un bouillon avec le cinq épices pendant 1h30 à 2h jusqu'à ce qu'il soit tendre.",
      "Retire la viande, tranche-la finement, et filtre le bouillon.",
      "Fais cuire les nouilles séparément selon le paquet.",
      "Dresse les nouilles dans des bols, verse le bouillon chaud par-dessus.",
      "Ajoute les tranches de bœuf, un peu d'huile pimentée, de la coriandre et des oignons verts."
    ],
    "tip": "Astuce : filtrer le bouillon donne un résultat plus clair et plus raffiné."
  },
  {
    "id": "ch-beignets-crevettes",
    "name": "Beignets de crevettes croustillants",
    "cuisine": "chinoise",
    "difficulty": "moyen",
    "time": 25,
    "servings": 3,
    "ingredients": [
      { "key": "crevettes", "qty": "300 g de crevettes" },
      { "key": "farine", "qty": "100 g de farine" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "sel", "qty": "1 pincée de sel" },
      { "key": "poivre", "qty": "1 pincée de poivre" }
    ],
    "steps": [
      "Décortique les crevettes en gardant la queue si tu veux.",
      "Prépare une pâte à beignet avec la farine, l'œuf, un peu d'eau glacée, sel et poivre.",
      "Trempe chaque crevette dans la pâte.",
      "Fais chauffer l'huile et fais frire les crevettes 2-3 min jusqu'à ce qu'elles soient bien dorées.",
      "Égoutte sur du papier absorbant avant de servir."
    ],
    "tip": "Astuce : une pâte à base d'eau bien froide donne une texture plus légère et croustillante."
  },
  {
    "id": "ch-poulet-miel-soja-grille",
    "name": "Poulet mariné miel-soja grillé",
    "cuisine": "chinoise",
    "difficulty": "facile",
    "time": 35,
    "servings": 3,
    "ingredients": [
      { "key": "poulet", "qty": "4 hauts de cuisse de poulet" },
      { "key": "miel", "qty": "2 c. à soupe de miel" },
      { "key": "sauce soja", "qty": "3 c. à soupe de sauce soja" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "gingembre", "qty": "1 cm de gingembre" }
    ],
    "steps": [
      "Mélange miel, sauce soja, ail et gingembre râpés pour la marinade.",
      "Fais mariner le poulet au moins 30 min (idéalement plus longtemps).",
      "Fais griller ou cuire à la poêle le poulet 6-7 min de chaque côté.",
      "Badigeonne régulièrement avec la marinade restante pendant la cuisson.",
      "Vérifie que le poulet est bien cuit à cœur avant de servir."
    ],
    "tip": "Astuce : badigeonne de marinade seulement en fin de cuisson pour que le miel ne brûle pas trop vite."
  },
  {
    "id": "ch-choux-vapeur-farcis-riz-gluant",
    "name": "Choux vapeur farcis au porc et au riz gluant",
    "cuisine": "chinoise",
    "difficulty": "difficile",
    "time": 60,
    "servings": 4,
    "ingredients": [
      { "key": "chou chinois", "qty": "1 chou chinois (feuilles détachées)" },
      { "key": "porc", "qty": "250 g de porc haché" },
      { "key": "riz gluant", "qty": "100 g de riz gluant (trempé)" },
      { "key": "champignons noirs", "qty": "handful de champignons noirs" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" }
    ],
    "steps": [
      "Fais tremper le riz gluant au moins 2h puis fais-le cuire à la vapeur 15 min.",
      "Blanchis rapidement les feuilles de chou chinois pour les assouplir.",
      "Mélange le porc haché, le riz gluant cuit, les champignons noirs et la sauce soja.",
      "Dépose une portion de farce sur chaque feuille de chou et roule en petit paquet.",
      "Range les paquets dans un panier vapeur et fais cuire 25-30 min."
    ],
    "tip": "Astuce : blanchir les feuilles de chou les rend plus souples et faciles à rouler."
  },
  {
    "id": "ch-nouilles-poulet-champignons",
    "name": "Nouilles sautées au poulet et aux champignons",
    "cuisine": "chinoise",
    "difficulty": "facile",
    "time": 20,
    "servings": 3,
    "ingredients": [
      { "key": "nouilles de riz", "qty": "250 g de nouilles" },
      { "key": "poulet", "qty": "200 g de poulet émincé" },
      { "key": "champignons", "qty": "handful de champignons" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "sauce huître", "qty": "1 c. à soupe de sauce d'huître" }
    ],
    "steps": [
      "Fais cuire les nouilles selon le paquet, égoutte-les.",
      "Fais revenir le poulet émincé à feu vif jusqu'à ce qu'il soit doré, réserve.",
      "Fais sauter les champignons émincés 3-4 min.",
      "Ajoute les nouilles, le poulet, la sauce soja et la sauce huître.",
      "Mélange bien à feu vif et termine avec les oignons verts."
    ],
    "tip": "Astuce : fais bien dorer le poulet avant d'ajouter les autres ingrédients pour plus de saveur."
  }
];
