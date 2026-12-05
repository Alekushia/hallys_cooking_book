// Recettes americaine — générées/complétées pour Hally's Cooking Book
const RECIPES_AMERICAINE = [
  {
    "id": "burger-maison",
    "name": "Burger maison classique",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 25,
    "servings": 2,
    "ingredients": [
      { "key": "bœuf", "qty": "300 g de bœuf haché" },
      { "key": "pain à burger", "qty": "2 pains à burger" },
      { "key": "fromage", "qty": "2 tranches de fromage" },
      { "key": "tomates", "qty": "1 tomate" },
      { "key": "oignon", "qty": "1/2 oignon" },
      { "key": "moutarde", "qty": "moutarde, ketchup au choix" }
    ],
    "steps": [
      "Forme deux steaks avec le bœuf haché, sale et poivre.",
      "Fais cuire les steaks 3-4 min par face dans une poêle bien chaude.",
      "Ajoute une tranche de fromage sur le steak en fin de cuisson pour qu'elle fonde.",
      "Toaste légèrement les pains à burger.",
      "Monte le burger avec la salade, tomate, oignon et sauces de ton choix."
    ],
    "tip": "Ne presse pas trop le steak à la cuisson, sinon tu perds tout le jus savoureux."
  },
  {
    "id": "mac-and-cheese",
    "name": "Mac and cheese",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 25,
    "servings": 4,
    "ingredients": [
      { "key": "pâtes", "qty": "300 g de macaronis" },
      { "key": "fromage", "qty": "200 g de fromage râpé (cheddar idéalement)" },
      { "key": "lait", "qty": "30 cl de lait" },
      { "key": "beurre", "qty": "30 g de beurre" },
      { "key": "farine", "qty": "30 g de farine" }
    ],
    "steps": [
      "Fais cuire les macaronis selon le paquet, égoutte-les.",
      "Dans une casserole, fais fondre le beurre et ajoute la farine pour faire un roux.",
      "Verse le lait petit à petit en fouettant jusqu'à obtenir une sauce lisse.",
      "Ajoute le fromage râpé et mélange jusqu'à ce qu'il soit fondu.",
      "Verse la sauce sur les pâtes et mélange bien avant de servir."
    ],
    "tip": "Astuce : le plat réconfort par excellence, parfait pour une soirée cocooning."
  },
  {
    "id": "pancakes",
    "name": "Pancakes moelleux",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 20,
    "servings": 3,
    "ingredients": [
      { "key": "farine", "qty": "200 g de farine" },
      { "key": "levure chimique", "qty": "1 sachet de levure chimique" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "lait", "qty": "25 cl de lait" },
      { "key": "sucre", "qty": "2 c. à soupe de sucre" },
      { "key": "beurre", "qty": "30 g de beurre fondu" }
    ],
    "steps": [
      "Mélange la farine, la levure et le sucre dans un bol.",
      "Ajoute les œufs, le lait et le beurre fondu, fouette jusqu'à obtenir une pâte lisse.",
      "Fais chauffer une poêle légèrement beurrée à feu moyen.",
      "Verse une petite louche de pâte et laisse cuire jusqu'à ce que des bulles apparaissent.",
      "Retourne et cuis l'autre face 1-2 min, empile et sers avec du miel ou du sirop."
    ],
    "tip": "Astuce : le premier pancake est souvent raté, c'est presque une tradition, pas un échec."
  },
  {
    "id": "chili-con-carne",
    "name": "Chili con carne",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 45,
    "servings": 4,
    "ingredients": [
      { "key": "bœuf", "qty": "400 g de bœuf haché" },
      { "key": "haricots rouges", "qty": "400 g de haricots rouges" },
      { "key": "tomates", "qty": "400 g de tomates concassées" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "cumin", "qty": "1 c. à café de cumin" },
      { "key": "piment", "qty": "1 c. à café de piment en poudre" }
    ],
    "steps": [
      "Fais revenir l'oignon et l'ail dans un peu d'huile.",
      "Ajoute le bœuf haché et fais-le dorer complètement.",
      "Ajoute les tomates concassées, le cumin et le piment.",
      "Ajoute les haricots rouges égouttés, sale et poivre.",
      "Laisse mijoter 25-30 min à couvert en remuant de temps en temps."
    ],
    "tip": "Encore meilleur réchauffé le lendemain : les épices ont le temps de bien infuser."
  },
  {
    "id": "cookies-choco",
    "name": "Cookies aux pépites de chocolat",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 25,
    "servings": 12,
    "ingredients": [
      { "key": "farine", "qty": "250 g de farine" },
      { "key": "beurre", "qty": "125 g de beurre mou" },
      { "key": "sucre", "qty": "150 g de sucre" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "chocolat", "qty": "150 g de pépites de chocolat" },
      { "key": "levure chimique", "qty": "1/2 sachet de levure chimique" }
    ],
    "steps": [
      "Préchauffe le four à 180°C.",
      "Mélange le beurre mou et le sucre jusqu'à obtenir une texture crémeuse.",
      "Ajoute l'œuf, puis la farine et la levure, mélange sans trop travailler la pâte.",
      "Incorpore les pépites de chocolat.",
      "Forme des petits tas sur une plaque et enfourne 10-12 min."
    ],
    "tip": "Astuce : sors-les du four encore un peu mous au centre, ils durciront en refroidissant."
  },
  {
    "id": "us-fried-chicken",
    "name": "Poulet frit croustillant",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 50,
    "servings": 4,
    "ingredients": [
      { "key": "poulet", "qty": "8 morceaux de poulet (pilons, hauts de cuisse)" },
      { "key": "farine", "qty": "200 g de farine" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "lait", "qty": "20 cl de lait ou babeurre" },
      { "key": "paprika", "qty": "1 c. à café de paprika" },
      { "key": "huile neutre", "qty": "huile pour friture" }
    ],
    "steps": [
      "Fais mariner le poulet dans le lait pendant au moins 1 h (idéalement toute une nuit).",
      "Mélange la farine, le paprika, le sel et le poivre dans un plat large.",
      "Égoutte le poulet, trempe-le dans l'œuf battu puis enrobe-le bien de farine assaisonnée.",
      "Fais chauffer l'huile et fais frire les morceaux 12-15 min en les retournant, jusqu'à ce qu'ils soient bien dorés et cuits à cœur.",
      "Égoutte sur du papier absorbant avant de servir."
    ],
    "tip": "Astuce : laisse bien mariner le poulet dans le lait, c'est ce qui le rend tendre à l'intérieur."
  },
  {
    "id": "us-biscuits-sauce",
    "name": "Biscuits et sauce gravy",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 35,
    "servings": 4,
    "ingredients": [
      { "key": "farine", "qty": "300 g de farine" },
      { "key": "levure chimique", "qty": "1 sachet de levure chimique" },
      { "key": "beurre", "qty": "80 g de beurre froid" },
      { "key": "lait", "qty": "20 cl de lait" },
      { "key": "saucisse fumée", "qty": "200 g de chair à saucisse" }
    ],
    "steps": [
      "Mélange la farine, la levure et une pincée de sel, incorpore le beurre froid en morceaux du bout des doigts.",
      "Ajoute le lait petit à petit pour former une pâte souple, étale-la et découpe des ronds.",
      "Enfourne les biscuits à 200°C pendant 15 min, jusqu'à ce qu'ils soient dorés.",
      "Pendant ce temps, fais revenir la chair à saucisse, puis saupoudre d'un peu de farine et mouille avec du lait pour faire une sauce épaisse.",
      "Sers les biscuits chauds nappés de sauce gravy."
    ],
    "tip": "Astuce : travaille le beurre froid rapidement, c'est ce qui rend les biscuits bien feuilletés."
  },
  {
    "id": "us-shrimp-grits",
    "name": "Crevettes et grits (polenta de maïs)",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 35,
    "servings": 3,
    "ingredients": [
      { "key": "crevettes", "qty": "350 g de crevettes" },
      { "key": "semoule de maïs", "qty": "150 g de grits (semoule de maïs)" },
      { "key": "lait", "qty": "40 cl de lait" },
      { "key": "fromage", "qty": "80 g de fromage râpé" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "paprika", "qty": "1 c. à café de paprika" }
    ],
    "steps": [
      "Fais chauffer le lait avec un peu d'eau, verse les grits en pluie en fouettant.",
      "Laisse cuire à feu doux 15-20 min en remuant souvent, puis ajoute le fromage râpé.",
      "Fais revenir l'ail et les crevettes avec le paprika dans une poêle bien chaude, 3-4 min.",
      "Sale et poivre les crevettes.",
      "Sers les crevettes sur un lit de grits bien crémeux."
    ],
    "tip": "Astuce : remue souvent les grits pour éviter qu'ils n'attachent au fond de la casserole."
  },
  {
    "id": "us-cornbread",
    "name": "Pain de maïs (cornbread)",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 35,
    "servings": 6,
    "ingredients": [
      { "key": "semoule de maïs", "qty": "200 g de semoule de maïs" },
      { "key": "farine", "qty": "100 g de farine" },
      { "key": "levure chimique", "qty": "1 sachet de levure chimique" },
      { "key": "lait", "qty": "25 cl de lait" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "beurre", "qty": "60 g de beurre fondu" },
      { "key": "sucre", "qty": "2 c. à soupe de sucre" }
    ],
    "steps": [
      "Préchauffe le four à 200°C et beurre un moule.",
      "Mélange la semoule de maïs, la farine, la levure et le sucre.",
      "Ajoute le lait, les œufs et le beurre fondu, mélange sans trop travailler.",
      "Verse dans le moule et enfourne 20-25 min, jusqu'à ce qu'un couteau ressorte propre.",
      "Laisse tiédir avant de démouler et de couper en parts."
    ],
    "tip": "Astuce : sers-le encore tiède avec un peu de beurre, c'est là qu'il est le meilleur."
  },
  {
    "id": "us-collard-greens",
    "name": "Fanes de chou vert mijotées",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 45,
    "servings": 4,
    "ingredients": [
      { "key": "chou", "qty": "500 g de fanes de chou vert (ou chou frisé)" },
      { "key": "lardons", "qty": "100 g de lardons fumés" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "vinaigre", "qty": "1 c. à soupe de vinaigre" },
      { "key": "bouillon de poulet", "qty": "50 cl de bouillon" }
    ],
    "steps": [
      "Fais revenir les lardons jusqu'à ce qu'ils soient dorés.",
      "Ajoute l'oignon et l'ail, fais revenir 3 min.",
      "Ajoute le chou lavé et grossièrement coupé, puis le bouillon.",
      "Laisse mijoter à couvert 30 min jusqu'à ce que le chou soit bien tendre.",
      "Ajoute un filet de vinaigre en fin de cuisson avant de servir."
    ],
    "tip": "Astuce : plus les fanes mijotent longtemps, plus elles deviennent fondantes et savoureuses."
  },
  {
    "id": "us-pulled-pork",
    "name": "Pulled pork effiloché",
    "cuisine": "americaine",
    "difficulty": "difficile",
    "time": 240,
    "servings": 6,
    "ingredients": [
      { "key": "porc", "qty": "1,5 kg d'épaule de porc" },
      { "key": "paprika", "qty": "2 c. à soupe de paprika fumé" },
      { "key": "cumin", "qty": "1 c. à café de cumin" },
      { "key": "sucre", "qty": "2 c. à soupe de sucre roux" },
      { "key": "sauce bbq", "qty": "20 cl de sauce barbecue" },
      { "key": "pain à burger", "qty": "petits pains pour sandwich" }
    ],
    "steps": [
      "Frotte la viande avec le paprika, le cumin, le sucre, le sel et le poivre.",
      "Place-la dans un plat avec un fond d'eau, couvre bien et enfourne à 150°C pendant 3h30-4h.",
      "Vérifie que la viande s'effiloche facilement à la fourchette ; sinon prolonge la cuisson.",
      "Effiloche la viande à l'aide de deux fourchettes.",
      "Mélange avec la sauce barbecue et sers dans des petits pains avec un peu de coleslaw."
    ],
    "tip": "Astuce : une cuisson longue et douce est la clé pour que la viande s'effiloche toute seule."
  },
  {
    "id": "us-ribs-bbq",
    "name": "Travers de porc au barbecue",
    "cuisine": "americaine",
    "difficulty": "difficile",
    "time": 150,
    "servings": 4,
    "ingredients": [
      { "key": "porc", "qty": "1,2 kg de travers de porc (ribs)" },
      { "key": "sauce bbq", "qty": "25 cl de sauce barbecue" },
      { "key": "paprika", "qty": "1 c. à soupe de paprika" },
      { "key": "sucre", "qty": "2 c. à soupe de sucre roux" },
      { "key": "ail", "qty": "2 gousses d'ail en poudre ou fraîches" }
    ],
    "steps": [
      "Frotte les travers avec le paprika, le sucre, l'ail, le sel et le poivre.",
      "Enveloppe-les dans du papier aluminium et enfourne à 150°C pendant 2h.",
      "Déballe, badigeonne généreusement de sauce barbecue.",
      "Repasse au four (ou au grill) 15-20 min à 200°C jusqu'à ce que la sauce caramélise.",
      "Badigeonne encore une fois avant de servir."
    ],
    "tip": "Astuce : la cuisson longue à basse température rend la viande bien plus tendre qu'une cuisson rapide."
  },
  {
    "id": "us-bbq-chicken",
    "name": "Poulet grillé sauce barbecue",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 35,
    "servings": 4,
    "ingredients": [
      { "key": "poulet", "qty": "4 hauts de cuisse de poulet" },
      { "key": "sauce bbq", "qty": "15 cl de sauce barbecue" },
      { "key": "miel", "qty": "1 c. à soupe de miel" },
      { "key": "paprika", "qty": "1 c. à café de paprika" }
    ],
    "steps": [
      "Mélange la sauce barbecue, le miel et le paprika.",
      "Badigeonne le poulet de ce mélange.",
      "Fais cuire à la poêle ou au four 25-30 min en retournant régulièrement et en rebadigeonnant de sauce.",
      "Vérifie que le poulet est bien cuit à cœur avant de servir."
    ],
    "tip": "Astuce : badigeonne de sauce en plusieurs fois pour une belle caramélisation sans brûler."
  },
  {
    "id": "us-coleslaw",
    "name": "Coleslaw croquant",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 15,
    "servings": 4,
    "ingredients": [
      { "key": "chou", "qty": "1/2 chou blanc" },
      { "key": "carottes", "qty": "2 carottes" },
      { "key": "yaourt", "qty": "3 c. à soupe de yaourt (ou mayonnaise)" },
      { "key": "vinaigre", "qty": "1 c. à soupe de vinaigre" },
      { "key": "sucre", "qty": "1 c. à café de sucre" }
    ],
    "steps": [
      "Émince finement le chou et râpe les carottes.",
      "Mélange le yaourt, le vinaigre, le sucre, le sel et le poivre.",
      "Verse la sauce sur le chou et les carottes, mélange bien.",
      "Laisse reposer au moins 20 min au frais avant de servir."
    ],
    "tip": "Astuce : plus il repose, plus les saveurs se mélangent bien, prépare-le à l'avance si tu peux."
  },
  {
    "id": "us-baked-beans",
    "name": "Haricots blancs façon Boston",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 90,
    "servings": 6,
    "ingredients": [
      { "key": "haricots blancs", "qty": "500 g de haricots blancs (en boîte ou cuits)" },
      { "key": "lardons", "qty": "100 g de lardons" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "sucre", "qty": "3 c. à soupe de sucre roux" },
      { "key": "moutarde", "qty": "1 c. à soupe de moutarde" },
      { "key": "tomates", "qty": "2 c. à soupe de concentré de tomates" }
    ],
    "steps": [
      "Fais revenir les lardons et l'oignon émincé.",
      "Ajoute les haricots blancs égouttés, le sucre, la moutarde et le concentré de tomates.",
      "Ajoute un peu d'eau pour couvrir et laisse mijoter 1h à couvert, à feu doux.",
      "Goûte et rectifie l'assaisonnement avant de servir."
    ],
    "tip": "Astuce : laisse mijoter doucement et longtemps, la sauce doit devenir sirupeuse."
  },
  {
    "id": "us-peach-cobbler",
    "name": "Cobbler à la pêche",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 50,
    "servings": 6,
    "ingredients": [
      { "key": "pêches", "qty": "6 pêches (ou pêches en boîte)" },
      { "key": "farine", "qty": "150 g de farine" },
      { "key": "sucre", "qty": "100 g de sucre" },
      { "key": "beurre", "qty": "80 g de beurre froid" },
      { "key": "levure chimique", "qty": "1 c. à café de levure chimique" },
      { "key": "lait", "qty": "15 cl de lait" }
    ],
    "steps": [
      "Préchauffe le four à 190°C et dispose les pêches coupées en quartiers dans un plat.",
      "Mélange la farine, la levure et la moitié du sucre, incorpore le beurre froid du bout des doigts.",
      "Ajoute le lait pour former une pâte grumeleuse.",
      "Répartis cette pâte sur les pêches par petits tas, saupoudre du sucre restant.",
      "Enfourne 30-35 min, jusqu'à ce que le dessus soit bien doré."
    ],
    "tip": "Astuce : sers-le tiède avec une boule de glace à la vanille pour un contraste de température."
  },
  {
    "id": "us-banana-pudding",
    "name": "Pudding à la banane",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 25,
    "servings": 4,
    "ingredients": [
      { "key": "bananes", "qty": "4 bananes" },
      { "key": "lait", "qty": "50 cl de lait" },
      { "key": "œufs", "qty": "2 jaunes d'œufs" },
      { "key": "sucre", "qty": "80 g de sucre" },
      { "key": "vanille", "qty": "1 c. à café de vanille" },
      { "key": "biscuits secs", "qty": "150 g de biscuits secs" }
    ],
    "steps": [
      "Fais chauffer le lait avec la vanille.",
      "Fouette les jaunes d'œufs avec le sucre, puis verse le lait chaud dessus en fouettant.",
      "Remets sur feu doux et laisse épaissir en remuant sans cesser, sans faire bouillir.",
      "Dans des verrines, alterne biscuits émiettés, bananes en rondelles et crème.",
      "Laisse refroidir au frais au moins 1h avant de servir."
    ],
    "tip": "Astuce : utilise des bananes bien mûres pour plus de douceur naturelle."
  },
  {
    "id": "us-nachos",
    "name": "Nachos gratinés",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 20,
    "servings": 4,
    "ingredients": [
      { "key": "chips de maïs", "qty": "200 g de chips de tortilla" },
      { "key": "fromage", "qty": "150 g de fromage râpé" },
      { "key": "haricots rouges", "qty": "150 g de haricots rouges" },
      { "key": "tomates", "qty": "1 tomate" },
      { "key": "avocat", "qty": "1 avocat" },
      { "key": "piment", "qty": "piment frais ou en poudre (facultatif)" }
    ],
    "steps": [
      "Préchauffe le four en position gril.",
      "Étale les chips de tortilla dans un plat allant au four.",
      "Parsème de fromage râpé et de haricots rouges.",
      "Enfourne quelques minutes jusqu'à ce que le fromage soit fondu.",
      "Ajoute tomate et avocat coupés en dés avant de servir."
    ],
    "tip": "Astuce : répartis bien les garnitures sur toute la surface pour que chaque chips en ait."
  },
  {
    "id": "us-quesadillas",
    "name": "Quesadillas au fromage",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 15,
    "servings": 2,
    "ingredients": [
      { "key": "tortillas", "qty": "4 tortillas de blé" },
      { "key": "fromage", "qty": "150 g de fromage râpé" },
      { "key": "poulet", "qty": "100 g de poulet cuit (facultatif)" },
      { "key": "oignon", "qty": "1/2 oignon" }
    ],
    "steps": [
      "Répartis le fromage râpé sur une tortilla, ajoute poulet et oignon émincé si tu en as.",
      "Recouvre d'une seconde tortilla.",
      "Fais cuire à la poêle 2-3 min par face jusqu'à ce que le fromage fonde et que ce soit doré.",
      "Coupe en triangles et sers avec de la crème fraîche ou du guacamole."
    ],
    "tip": "Astuce : presse légèrement la quesadilla à la cuisson pour qu'elle reste bien compacte."
  },
  {
    "id": "us-tacos-boeuf",
    "name": "Tacos au bœuf épicé",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 25,
    "servings": 4,
    "ingredients": [
      { "key": "bœuf", "qty": "400 g de bœuf haché" },
      { "key": "tortillas", "qty": "8 petites tortillas" },
      { "key": "cumin", "qty": "1 c. à café de cumin" },
      { "key": "paprika", "qty": "1 c. à café de paprika" },
      { "key": "tomates", "qty": "2 tomates" },
      { "key": "fromage", "qty": "100 g de fromage râpé" }
    ],
    "steps": [
      "Fais revenir le bœuf haché avec le cumin et le paprika jusqu'à ce qu'il soit bien doré.",
      "Réchauffe légèrement les tortillas à la poêle.",
      "Garnis-les de viande, de tomates en dés et de fromage râpé.",
      "Ajoute salade, avocat ou sauce selon tes envies."
    ],
    "tip": "Astuce : fais légèrement dorer la viande avant d'assaisonner pour développer plus de goût."
  },
  {
    "id": "us-burritos",
    "name": "Burritos garnis",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 35,
    "servings": 4,
    "ingredients": [
      { "key": "tortillas", "qty": "4 grandes tortillas" },
      { "key": "riz", "qty": "200 g de riz cuit" },
      { "key": "haricots rouges", "qty": "200 g de haricots rouges" },
      { "key": "poulet", "qty": "300 g de poulet cuit" },
      { "key": "fromage", "qty": "100 g de fromage râpé" },
      { "key": "avocat", "qty": "1 avocat" }
    ],
    "steps": [
      "Réchauffe le riz, les haricots et le poulet émincé.",
      "Réchauffe légèrement les tortillas pour qu'elles soient souples.",
      "Garnis chaque tortilla de riz, haricots, poulet, fromage et avocat.",
      "Replie les côtés puis roule bien serré.",
      "Fais dorer le burrito fermé 1-2 min à la poêle pour le souder."
    ],
    "tip": "Astuce : ne surcharge pas trop la garniture, sinon le burrito sera difficile à rouler."
  },
  {
    "id": "us-enchiladas",
    "name": "Enchiladas au poulet",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 45,
    "servings": 4,
    "ingredients": [
      { "key": "tortillas", "qty": "8 petites tortillas" },
      { "key": "poulet", "qty": "300 g de poulet cuit effiloché" },
      { "key": "tomates", "qty": "400 g de sauce tomate" },
      { "key": "fromage", "qty": "150 g de fromage râpé" },
      { "key": "cumin", "qty": "1 c. à café de cumin" },
      { "key": "oignon", "qty": "1 oignon" }
    ],
    "steps": [
      "Préchauffe le four à 180°C.",
      "Fais revenir l'oignon, ajoute la sauce tomate et le cumin, laisse mijoter 10 min.",
      "Garnis chaque tortilla de poulet effiloché, roule-la et dispose-la dans un plat.",
      "Nappe de sauce tomate et parsème de fromage râpé.",
      "Enfourne 20 min jusqu'à ce que le fromage soit bien gratiné."
    ],
    "tip": "Astuce : utilise un plat juste assez grand pour que les enchiladas se tiennent bien serrées."
  },
  {
    "id": "us-queso-dip",
    "name": "Sauce fromagère queso dip",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 15,
    "servings": 4,
    "ingredients": [
      { "key": "fromage", "qty": "250 g de fromage fondant râpé" },
      { "key": "lait", "qty": "15 cl de lait" },
      { "key": "tomates", "qty": "1 tomate (ou tomates en dés en boîte)" },
      { "key": "piment", "qty": "piment doux ou jalapeño (facultatif)" }
    ],
    "steps": [
      "Fais chauffer le lait doucement dans une casserole.",
      "Ajoute le fromage râpé petit à petit en remuant jusqu'à ce qu'il fonde complètement.",
      "Ajoute la tomate en dés et le piment si désiré.",
      "Sers chaud avec des chips de tortilla."
    ],
    "tip": "Astuce : garde le feu doux, un feu trop fort peut faire grainer la sauce fromagère."
  },
  {
    "id": "us-guacamole",
    "name": "Guacamole frais",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 10,
    "servings": 4,
    "ingredients": [
      { "key": "avocat", "qty": "3 avocats" },
      { "key": "citron vert", "qty": "1 citron vert" },
      { "key": "tomates", "qty": "1 tomate" },
      { "key": "oignon", "qty": "1/2 oignon rouge" },
      { "key": "coriandre fraîche", "qty": "un peu de coriandre fraîche" }
    ],
    "steps": [
      "Écrase la chair des avocats à la fourchette dans un bol.",
      "Ajoute le jus de citron vert, l'oignon et la tomate finement coupés.",
      "Ajoute la coriandre ciselée, sale et poivre.",
      "Mélange bien et sers aussitôt avec des chips de tortilla."
    ],
    "tip": "Astuce : ajoute le jus de citron vert tout de suite, ça évite que l'avocat noircisse."
  },
  {
    "id": "us-fajitas-poulet",
    "name": "Fajitas au poulet",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 30,
    "servings": 4,
    "ingredients": [
      { "key": "poulet", "qty": "400 g de blanc de poulet" },
      { "key": "poivron", "qty": "2 poivrons" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "tortillas", "qty": "8 petites tortillas" },
      { "key": "cumin", "qty": "1 c. à café de cumin" },
      { "key": "paprika", "qty": "1 c. à café de paprika" },
      { "key": "citron vert", "qty": "1 citron vert" }
    ],
    "steps": [
      "Coupe le poulet et les légumes en fines lanières.",
      "Fais revenir le poulet avec les épices à feu vif 5 min.",
      "Ajoute les poivrons et l'oignon, fais sauter encore 5-7 min.",
      "Arrose d'un filet de jus de citron vert.",
      "Sers chaud avec les tortillas tièdes et des garnitures au choix."
    ],
    "tip": "Astuce : fais cuire à feu vif et sans trop remuer pour que les légumes restent croquants."
  },
  {
    "id": "us-jambalaya",
    "name": "Jambalaya créole",
    "cuisine": "americaine",
    "difficulty": "difficile",
    "time": 60,
    "servings": 6,
    "ingredients": [
      { "key": "riz", "qty": "300 g de riz long" },
      { "key": "saucisse fumée", "qty": "250 g de saucisse fumée (andouille)" },
      { "key": "poulet", "qty": "300 g de poulet" },
      { "key": "crevettes", "qty": "200 g de crevettes" },
      { "key": "poivron", "qty": "1 poivron vert" },
      { "key": "céleri", "qty": "2 branches de céleri" },
      { "key": "tomates", "qty": "400 g de tomates concassées" },
      { "key": "paprika", "qty": "1 c. à café de paprika fumé" }
    ],
    "steps": [
      "Fais revenir la saucisse coupée en rondelles et le poulet en morceaux.",
      "Ajoute le poivron, le céleri et l'oignon émincés, fais revenir 5 min.",
      "Ajoute le riz, les tomates, le paprika et un peu d'eau ou de bouillon.",
      "Laisse mijoter à couvert 20 min en remuant de temps en temps.",
      "Ajoute les crevettes en fin de cuisson, laisse cuire encore 5 min jusqu'à ce qu'elles soient roses."
    ],
    "tip": "Astuce : ne mélange pas trop le riz pendant la cuisson, laisse-le absorber le jus tranquillement."
  },
  {
    "id": "us-gumbo",
    "name": "Gumbo de Louisiane",
    "cuisine": "americaine",
    "difficulty": "difficile",
    "time": 80,
    "servings": 6,
    "ingredients": [
      { "key": "farine", "qty": "60 g de farine" },
      { "key": "huile neutre", "qty": "60 g d'huile" },
      { "key": "saucisse fumée", "qty": "200 g de saucisse fumée" },
      { "key": "poulet", "qty": "300 g de poulet" },
      { "key": "gombo", "qty": "200 g de gombo (okra)" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "céleri", "qty": "2 branches de céleri" },
      { "key": "bouillon de poulet", "qty": "1 L de bouillon" }
    ],
    "steps": [
      "Fais chauffer l'huile et ajoute la farine, fais cuire en remuant sans cesse jusqu'à obtenir un roux brun foncé (10-15 min).",
      "Ajoute l'oignon, le poivron et le céleri, fais revenir 5 min.",
      "Ajoute le bouillon petit à petit en fouettant pour éviter les grumeaux.",
      "Ajoute le poulet, la saucisse et le gombo, laisse mijoter 40 min.",
      "Sers chaud sur un lit de riz blanc."
    ],
    "tip": "Astuce : le roux brun demande de la patience et une surveillance constante, ne le laisse pas brûler."
  },
  {
    "id": "us-red-beans-rice",
    "name": "Haricots rouges et riz",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 55,
    "servings": 4,
    "ingredients": [
      { "key": "haricots rouges", "qty": "400 g de haricots rouges" },
      { "key": "riz", "qty": "250 g de riz" },
      { "key": "saucisse fumée", "qty": "150 g de saucisse fumée" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "céleri", "qty": "1 branche de céleri" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "paprika", "qty": "1 c. à café de paprika fumé" }
    ],
    "steps": [
      "Fais revenir la saucisse coupée en rondelles, l'oignon, le céleri et l'ail.",
      "Ajoute les haricots rouges égouttés et le paprika, couvre d'eau.",
      "Laisse mijoter 30 min à feu doux en écrasant un peu les haricots pour épaissir.",
      "Fais cuire le riz séparément selon le paquet.",
      "Sers les haricots sur le riz chaud."
    ],
    "tip": "Astuce : écrase une petite partie des haricots pour obtenir une sauce bien onctueuse."
  },
  {
    "id": "us-po-boy-crevettes",
    "name": "Po'boy aux crevettes frites",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 30,
    "servings": 2,
    "ingredients": [
      { "key": "crevettes", "qty": "300 g de crevettes" },
      { "key": "farine", "qty": "100 g de farine" },
      { "key": "chapelure", "qty": "80 g de chapelure" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "pain", "qty": "2 petits pains longs" },
      { "key": "yaourt", "qty": "3 c. à soupe de yaourt ou mayonnaise" }
    ],
    "steps": [
      "Passe les crevettes dans la farine, puis l'œuf battu, puis la chapelure.",
      "Fais-les frire 2-3 min jusqu'à ce qu'elles soient bien dorées et croustillantes.",
      "Tartine les pains ouverts de sauce (yaourt citronné ou mayonnaise relevée).",
      "Garnis de salade, tomate et des crevettes frites."
    ],
    "tip": "Astuce : égoutte bien les crevettes sur du papier absorbant pour garder le croustillant."
  },
  {
    "id": "us-beignets",
    "name": "Beignets de la Nouvelle-Orléans",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 40,
    "servings": 6,
    "ingredients": [
      { "key": "farine", "qty": "300 g de farine" },
      { "key": "levure boulangère", "qty": "7 g de levure boulangère" },
      { "key": "lait", "qty": "15 cl de lait tiède" },
      { "key": "beurre", "qty": "30 g de beurre fondu" },
      { "key": "sucre", "qty": "30 g de sucre + sucre glace pour saupoudrer" },
      { "key": "œufs", "qty": "1 œuf" }
    ],
    "steps": [
      "Mélange la levure dans le lait tiède, laisse reposer 5 min.",
      "Mélange la farine, le sucre, l'œuf, le beurre fondu et le lait levuré pour former une pâte souple.",
      "Laisse lever la pâte 1h dans un endroit tiède jusqu'à ce qu'elle double de volume.",
      "Étale la pâte et découpe des carrés.",
      "Fais-les frire 2 min par face jusqu'à ce qu'ils gonflent et dorent, puis saupoudre généreusement de sucre glace."
    ],
    "tip": "Astuce : ne saute pas le temps de repos, c'est lui qui rend les beignets bien gonflés."
  },
  {
    "id": "us-clam-chowder",
    "name": "Chowder de palourdes",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "palourdes", "qty": "400 g de palourdes (fraîches ou en boîte)" },
      { "key": "pommes de terre", "qty": "2 pommes de terre" },
      { "key": "lardons", "qty": "80 g de lardons" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "lait", "qty": "30 cl de lait" },
      { "key": "crème fraîche", "qty": "10 cl de crème fraîche" }
    ],
    "steps": [
      "Fais revenir les lardons et l'oignon émincé.",
      "Ajoute les pommes de terre en dés et couvre d'eau, laisse cuire 15 min.",
      "Ajoute le lait, la crème et les palourdes avec leur jus.",
      "Laisse chauffer doucement 10 min sans bouillir.",
      "Sale, poivre et sers bien chaud."
    ],
    "tip": "Astuce : évite de faire bouillir une fois le lait ajouté, pour que la soupe ne tranche pas."
  },
  {
    "id": "us-lobster-roll",
    "name": "Lobster roll",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 25,
    "servings": 2,
    "ingredients": [
      { "key": "homard", "qty": "300 g de chair de homard ou langoustine cuite" },
      { "key": "pain à burger", "qty": "2 petits pains briochés" },
      { "key": "yaourt", "qty": "2 c. à soupe de mayonnaise ou yaourt" },
      { "key": "citron", "qty": "1/2 citron" },
      { "key": "beurre", "qty": "20 g de beurre" }
    ],
    "steps": [
      "Coupe la chair de homard en morceaux.",
      "Mélange-la délicatement avec la mayonnaise et un filet de jus de citron.",
      "Fais dorer les pains beurrés à la poêle quelques minutes.",
      "Garnis les pains de la préparation au homard et sers aussitôt."
    ],
    "tip": "Astuce : ne mélange pas trop la chair de homard, pour garder de beaux morceaux visibles."
  },
  {
    "id": "us-grilled-cheese",
    "name": "Grilled cheese fondant",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 10,
    "servings": 1,
    "ingredients": [
      { "key": "pain", "qty": "2 tranches de pain de mie" },
      { "key": "fromage", "qty": "2 tranches de fromage fondant" },
      { "key": "beurre", "qty": "20 g de beurre" }
    ],
    "steps": [
      "Beurre l'extérieur des deux tranches de pain.",
      "Place le fromage entre les deux tranches, côté beurré vers l'extérieur.",
      "Fais cuire à la poêle à feu moyen 2-3 min par face.",
      "Presse légèrement et retourne quand c'est bien doré, jusqu'à ce que le fromage fonde complètement."
    ],
    "tip": "Astuce : couvre la poêle quelques secondes pour aider le fromage à fondre plus vite."
  },
  {
    "id": "us-club-sandwich",
    "name": "Club sandwich",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 15,
    "servings": 1,
    "ingredients": [
      { "key": "pain", "qty": "3 tranches de pain de mie toastées" },
      { "key": "poulet", "qty": "100 g de poulet cuit" },
      { "key": "lardons", "qty": "2 tranches de bacon" },
      { "key": "tomates", "qty": "1 tomate" },
      { "key": "yaourt", "qty": "2 c. à soupe de mayonnaise ou yaourt" }
    ],
    "steps": [
      "Toaste les tranches de pain.",
      "Fais cuire le bacon à la poêle jusqu'à ce qu'il soit croustillant.",
      "Tartine chaque tranche de sauce.",
      "Monte en étages : pain, salade, poulet, tomate, pain, bacon, salade, pain.",
      "Maintiens avec des piques en bois et coupe en triangles."
    ],
    "tip": "Astuce : utilise des piques en bois pour que le sandwich tienne bien en trois étages."
  },
  {
    "id": "us-milkshake",
    "name": "Milkshake vanille",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 5,
    "servings": 2,
    "ingredients": [
      { "key": "lait", "qty": "20 cl de lait" },
      { "key": "vanille", "qty": "1 boule de glace vanille (3-4 boules)" },
      { "key": "chocolat", "qty": "sauce chocolat pour décorer (facultatif)" }
    ],
    "steps": [
      "Mets la glace et le lait dans un blender.",
      "Mixe jusqu'à obtenir une texture bien lisse et épaisse.",
      "Verse dans des verres et décore d'un filet de sauce chocolat si tu veux."
    ],
    "tip": "Astuce : utilise un lait bien froid pour que le milkshake reste épais plus longtemps."
  },
  {
    "id": "us-hash-browns",
    "name": "Galettes de pommes de terre (hash browns)",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 25,
    "servings": 4,
    "ingredients": [
      { "key": "pommes de terre", "qty": "4 pommes de terre" },
      { "key": "oignon", "qty": "1/2 oignon" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "huile neutre", "qty": "huile pour la cuisson" }
    ],
    "steps": [
      "Râpe les pommes de terre et l'oignon, presse bien pour retirer l'excès d'eau.",
      "Mélange avec l'œuf, sale et poivre.",
      "Forme des petites galettes et fais-les dorer à la poêle 4-5 min par face.",
      "Égoutte sur papier absorbant avant de servir."
    ],
    "tip": "Astuce : presse bien les pommes de terre râpées, c'est ce qui rend les galettes croustillantes."
  },
  {
    "id": "us-meatloaf",
    "name": "Meatloaf (pain de viande)",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 70,
    "servings": 6,
    "ingredients": [
      { "key": "bœuf", "qty": "600 g de bœuf haché" },
      { "key": "chapelure", "qty": "80 g de chapelure" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "tomates", "qty": "3 c. à soupe de ketchup ou sauce tomate" },
      { "key": "sauce worcestershire", "qty": "1 c. à soupe de sauce Worcestershire" }
    ],
    "steps": [
      "Préchauffe le four à 180°C.",
      "Mélange le bœuf haché, la chapelure, les œufs, l'oignon émincé et la sauce Worcestershire.",
      "Forme un pain compact dans un moule à cake.",
      "Nappe le dessus de ketchup ou de sauce tomate.",
      "Enfourne 50-60 min, jusqu'à ce que le centre soit bien cuit."
    ],
    "tip": "Astuce : laisse reposer 5-10 min avant de couper pour que les tranches se tiennent mieux."
  },
  {
    "id": "us-pot-roast",
    "name": "Rôti braisé façon pot roast",
    "cuisine": "americaine",
    "difficulty": "difficile",
    "time": 180,
    "servings": 6,
    "ingredients": [
      { "key": "bœuf", "qty": "1,2 kg de rôti de bœuf à braiser" },
      { "key": "carottes", "qty": "4 carottes" },
      { "key": "pommes de terre", "qty": "4 pommes de terre" },
      { "key": "oignon", "qty": "2 oignons" },
      { "key": "bouillon de poulet", "qty": "50 cl de bouillon" },
      { "key": "farine", "qty": "2 c. à soupe de farine" }
    ],
    "steps": [
      "Enrobe la viande de farine, puis fais-la bien dorer de tous les côtés dans une cocotte.",
      "Ajoute les oignons émincés, fais revenir 3 min.",
      "Ajoute le bouillon, couvre et laisse mijoter à feu doux 2h.",
      "Ajoute carottes et pommes de terre, poursuis la cuisson 1h, jusqu'à ce que tout soit bien tendre.",
      "Découpe la viande et sers avec les légumes et le jus de cuisson."
    ],
    "tip": "Astuce : une cuisson longue à feu doux rend ce morceau de bœuf fondant à souhait."
  },
  {
    "id": "us-sloppy-joe",
    "name": "Sloppy Joe",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 25,
    "servings": 4,
    "ingredients": [
      { "key": "bœuf", "qty": "400 g de bœuf haché" },
      { "key": "pain à burger", "qty": "4 pains à burger" },
      { "key": "tomates", "qty": "300 g de sauce tomate" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "moutarde", "qty": "1 c. à soupe de moutarde" }
    ],
    "steps": [
      "Fais revenir l'oignon et le poivron émincés.",
      "Ajoute le bœuf haché et fais-le dorer.",
      "Ajoute la sauce tomate et la moutarde, laisse mijoter 10-15 min.",
      "Garnis généreusement les pains ouverts de cette préparation."
    ],
    "tip": "Astuce : laisse réduire la sauce jusqu'à ce qu'elle soit bien épaisse pour ne pas détremper le pain."
  },
  {
    "id": "us-cobb-salad",
    "name": "Cobb salad",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 20,
    "servings": 2,
    "ingredients": [
      { "key": "poulet", "qty": "150 g de poulet cuit" },
      { "key": "œufs", "qty": "2 œufs durs" },
      { "key": "lardons", "qty": "4 tranches de bacon" },
      { "key": "avocat", "qty": "1 avocat" },
      { "key": "tomates", "qty": "2 tomates" },
      { "key": "fromage", "qty": "50 g de fromage bleu ou fromage râpé" }
    ],
    "steps": [
      "Fais cuire le bacon jusqu'à ce qu'il soit croustillant, coupe-le en morceaux.",
      "Coupe le poulet, les œufs durs, l'avocat et les tomates en dés.",
      "Dispose tous les ingrédients en bandes sur un lit de salade.",
      "Parsème de fromage et assaisonne avec une vinaigrette avant de servir."
    ],
    "tip": "Astuce : dispose les ingrédients en bandes bien nettes pour un rendu visuel soigné."
  },
  {
    "id": "us-buffalo-wings",
    "name": "Ailes de poulet Buffalo",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "poulet", "qty": "800 g d'ailes de poulet" },
      { "key": "beurre", "qty": "50 g de beurre" },
      { "key": "piment", "qty": "10 cl de sauce piment douce (type Frank's)" },
      { "key": "farine", "qty": "2 c. à soupe de farine (facultatif, pour croustillant)" }
    ],
    "steps": [
      "Préchauffe le four à 200°C.",
      "Enrobe légèrement les ailes de farine si tu veux plus de croustillant.",
      "Enfourne 30-35 min en retournant à mi-cuisson, jusqu'à ce qu'elles soient bien dorées.",
      "Fais fondre le beurre avec la sauce piment.",
      "Mélange les ailes chaudes avec la sauce juste avant de servir."
    ],
    "tip": "Astuce : mélange la sauce avec le poulet au dernier moment pour garder le croustillant."
  },
  {
    "id": "us-mozzarella-sticks",
    "name": "Bâtonnets de mozzarella panés",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 30,
    "servings": 4,
    "ingredients": [
      { "key": "mozzarella", "qty": "200 g de mozzarella ferme en bâtonnets" },
      { "key": "farine", "qty": "80 g de farine" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "chapelure", "qty": "100 g de chapelure" },
      { "key": "huile neutre", "qty": "huile pour friture" }
    ],
    "steps": [
      "Passe les bâtonnets de mozzarella dans la farine, puis l'œuf battu, puis la chapelure (répète une seconde fois pour un panage épais).",
      "Place-les au congélateur 20 min pour bien les figer.",
      "Fais chauffer l'huile et fais-les frire 1-2 min, jusqu'à ce qu'ils soient dorés.",
      "Égoutte et sers aussitôt avec une sauce tomate."
    ],
    "tip": "Astuce : ne saute pas le passage au congélateur, sinon le fromage fond avant que le panage dore."
  },
  {
    "id": "us-onion-rings",
    "name": "Onion rings croustillants",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 25,
    "servings": 4,
    "ingredients": [
      { "key": "oignon", "qty": "2 gros oignons" },
      { "key": "farine", "qty": "150 g de farine" },
      { "key": "lait", "qty": "20 cl de lait" },
      { "key": "chapelure", "qty": "100 g de chapelure" },
      { "key": "huile neutre", "qty": "huile pour friture" }
    ],
    "steps": [
      "Coupe les oignons en rondelles épaisses et sépare les anneaux.",
      "Trempe-les dans la farine, puis dans le lait, puis dans la chapelure.",
      "Fais chauffer l'huile et fais-les frire 2-3 min jusqu'à ce qu'ils soient bien dorés.",
      "Égoutte sur papier absorbant et sale légèrement avant de servir."
    ],
    "tip": "Astuce : fais frire en plusieurs fois pour que l'huile reste bien chaude et que ça croustille."
  },
  {
    "id": "us-corn-dogs",
    "name": "Corn dogs",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 25,
    "servings": 4,
    "ingredients": [
      { "key": "saucisse fumée", "qty": "4 saucisses" },
      { "key": "semoule de maïs", "qty": "100 g de semoule de maïs" },
      { "key": "farine", "qty": "100 g de farine" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "lait", "qty": "15 cl de lait" },
      { "key": "huile neutre", "qty": "huile pour friture" }
    ],
    "steps": [
      "Mélange la semoule de maïs, la farine, l'œuf et le lait pour obtenir une pâte épaisse.",
      "Pique chaque saucisse sur un bâtonnet en bois.",
      "Trempe-les dans la pâte pour bien les enrober.",
      "Fais chauffer l'huile et fais frire 3-4 min jusqu'à ce que l'enrobage soit bien doré.",
      "Égoutte avant de servir avec de la moutarde ou du ketchup."
    ],
    "tip": "Astuce : sèche bien les saucisses avant de les tremper pour que la pâte accroche mieux."
  },
  {
    "id": "us-chicken-pot-pie",
    "name": "Tourte au poulet (pot pie)",
    "cuisine": "americaine",
    "difficulty": "difficile",
    "time": 70,
    "servings": 6,
    "ingredients": [
      { "key": "poulet", "qty": "400 g de poulet cuit" },
      { "key": "pain", "qty": "2 pâtes feuilletées (ou brisées)" },
      { "key": "carottes", "qty": "2 carottes" },
      { "key": "maïs", "qty": "100 g de maïs ou petits pois" },
      { "key": "crème fraîche", "qty": "20 cl de crème fraîche" },
      { "key": "beurre", "qty": "30 g de beurre" },
      { "key": "farine", "qty": "30 g de farine" }
    ],
    "steps": [
      "Préchauffe le four à 190°C.",
      "Fais revenir les carottes en dés quelques minutes, puis fais un roux avec le beurre et la farine.",
      "Ajoute un peu de bouillon et la crème en fouettant pour épaissir.",
      "Ajoute le poulet effiloché et le maïs, mélange.",
      "Verse dans un moule tapissé de pâte, recouvre d'une seconde pâte et enfourne 30-35 min jusqu'à ce que la pâte soit bien dorée."
    ],
    "tip": "Astuce : fais quelques entailles sur le dessus de la pâte pour laisser la vapeur s'échapper."
  },
  {
    "id": "us-cheesesteak",
    "name": "Philly cheesesteak",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 25,
    "servings": 2,
    "ingredients": [
      { "key": "bœuf", "qty": "300 g de bœuf fin (type entrecôte)" },
      { "key": "pain", "qty": "2 petits pains longs" },
      { "key": "fromage", "qty": "4 tranches de fromage fondant" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "poivron", "qty": "1 poivron (facultatif)" }
    ],
    "steps": [
      "Fais revenir l'oignon (et le poivron) émincés jusqu'à ce qu'ils soient bien fondants.",
      "Fais cuire le bœuf coupé en lanières très fines à feu vif 2-3 min.",
      "Mélange la viande et les légumes, ajoute le fromage par-dessus pour qu'il fonde.",
      "Garnis généreusement les pains ouverts de cette préparation."
    ],
    "tip": "Astuce : coupe la viande la plus finement possible pour une cuisson rapide et tendre."
  },
  {
    "id": "us-reuben-sandwich",
    "name": "Reuben sandwich",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 15,
    "servings": 1,
    "ingredients": [
      { "key": "pain", "qty": "2 tranches de pain de seigle" },
      { "key": "porc", "qty": "150 g de viande de bœuf salée ou jambon" },
      { "key": "chou", "qty": "100 g de chou fermenté (choucroute)" },
      { "key": "fromage", "qty": "2 tranches de fromage suisse ou emmental" },
      { "key": "moutarde", "qty": "1 c. à soupe de sauce (moutarde, mayonnaise, ketchup)" }
    ],
    "steps": [
      "Tartine les tranches de pain de sauce.",
      "Garnis de viande, de choucroute égouttée et de fromage.",
      "Fais dorer à la poêle beurrée 2-3 min par face, jusqu'à ce que le fromage fonde.",
      "Coupe en deux et sers chaud."
    ],
    "tip": "Astuce : égoutte bien la choucroute, sinon le sandwich devient trop humide."
  },
  {
    "id": "us-scrambled-eggs-bacon",
    "name": "Œufs brouillés et bacon",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 15,
    "servings": 2,
    "ingredients": [
      { "key": "œufs", "qty": "4 œufs" },
      { "key": "lardons", "qty": "4 tranches de bacon" },
      { "key": "beurre", "qty": "15 g de beurre" },
      { "key": "lait", "qty": "2 c. à soupe de lait (facultatif)" }
    ],
    "steps": [
      "Fais cuire le bacon à la poêle jusqu'à ce qu'il soit croustillant, réserve.",
      "Bats les œufs avec un peu de lait, sale et poivre.",
      "Fais fondre le beurre dans la poêle, verse les œufs à feu doux.",
      "Remue doucement et régulièrement jusqu'à la texture désirée.",
      "Sers avec le bacon croustillant."
    ],
    "tip": "Astuce : cuis les œufs à feu doux en remuant sans cesse pour une texture bien crémeuse."
  },
  {
    "id": "us-french-toast",
    "name": "Pain perdu à l'américaine (French toast)",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 15,
    "servings": 2,
    "ingredients": [
      { "key": "pain", "qty": "4 tranches de pain un peu rassis" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "lait", "qty": "15 cl de lait" },
      { "key": "cannelle", "qty": "1 c. à café de cannelle" },
      { "key": "beurre", "qty": "20 g de beurre" },
      { "key": "sirop d'érable", "qty": "sirop d'érable pour servir" }
    ],
    "steps": [
      "Bats les œufs avec le lait et la cannelle.",
      "Trempe chaque tranche de pain des deux côtés dans ce mélange.",
      "Fais-les dorer à la poêle beurrée 2-3 min par face.",
      "Sers chaud avec du sirop d'érable."
    ],
    "tip": "Astuce : utilise du pain un peu rassis, il absorbe mieux le mélange sans se déchirer."
  },
  {
    "id": "us-waffles",
    "name": "Gaufres moelleuses",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 25,
    "servings": 4,
    "ingredients": [
      { "key": "farine", "qty": "250 g de farine" },
      { "key": "levure chimique", "qty": "1 sachet de levure chimique" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "lait", "qty": "35 cl de lait" },
      { "key": "beurre", "qty": "60 g de beurre fondu" },
      { "key": "sucre", "qty": "2 c. à soupe de sucre" }
    ],
    "steps": [
      "Mélange la farine, la levure et le sucre.",
      "Ajoute les œufs, le lait et le beurre fondu, fouette jusqu'à obtenir une pâte lisse.",
      "Verse une louche de pâte dans un gaufrier bien chaud et huilé.",
      "Fais cuire 3-4 min jusqu'à ce que la gaufre soit dorée et croustillante.",
      "Sers avec du sirop d'érable ou des fruits."
    ],
    "tip": "Astuce : ne surcharge pas le gaufrier, la pâte doit pouvoir s'étaler librement."
  },
  {
    "id": "us-breakfast-burrito",
    "name": "Burrito petit-déjeuner",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 15,
    "servings": 2,
    "ingredients": [
      { "key": "tortillas", "qty": "2 grandes tortillas" },
      { "key": "œufs", "qty": "3 œufs" },
      { "key": "lardons", "qty": "3 tranches de bacon" },
      { "key": "fromage", "qty": "60 g de fromage râpé" },
      { "key": "avocat", "qty": "1/2 avocat (facultatif)" }
    ],
    "steps": [
      "Fais cuire le bacon jusqu'à ce qu'il soit croustillant, réserve.",
      "Bats les œufs et fais-les brouiller dans la même poêle.",
      "Réchauffe légèrement les tortillas.",
      "Garnis-les d'œufs, bacon, fromage et avocat.",
      "Replie les côtés et roule bien serré."
    ],
    "tip": "Astuce : laisse les œufs un peu baveux, ils finiront de cuire un peu en refroidissant dans le burrito."
  },
  {
    "id": "us-eggs-benedict",
    "name": "Œufs Benedict",
    "cuisine": "americaine",
    "difficulty": "difficile",
    "time": 35,
    "servings": 2,
    "ingredients": [
      { "key": "œufs", "qty": "4 œufs (2 pour pocher, 2 jaunes pour la sauce)" },
      { "key": "pain", "qty": "2 muffins anglais" },
      { "key": "jambon", "qty": "4 tranches de jambon" },
      { "key": "beurre", "qty": "100 g de beurre fondu" },
      { "key": "citron", "qty": "1/2 citron" },
      { "key": "vinaigre", "qty": "1 c. à soupe de vinaigre"}
    ],
    "steps": [
      "Fais chauffer de l'eau avec le vinaigre, fais-y pocher les œufs 3 min, retire délicatement.",
      "Fouette 2 jaunes d'œufs avec un filet de jus de citron au bain-marie, verse le beurre fondu petit à petit en fouettant pour obtenir une sauce hollandaise épaisse.",
      "Toaste les muffins et fais chauffer le jambon.",
      "Monte : muffin, jambon, œuf poché, puis nappe généreusement de sauce hollandaise."
    ],
    "tip": "Astuce : verse le beurre très progressivement dans les jaunes pour éviter que la sauce ne tranche."
  },
  {
    "id": "us-brownies",
    "name": "Brownies fondants",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 35,
    "servings": 9,
    "ingredients": [
      { "key": "chocolat", "qty": "200 g de chocolat noir" },
      { "key": "beurre", "qty": "150 g de beurre" },
      { "key": "sucre", "qty": "180 g de sucre" },
      { "key": "œufs", "qty": "3 œufs" },
      { "key": "farine", "qty": "90 g de farine" }
    ],
    "steps": [
      "Préchauffe le four à 180°C.",
      "Fais fondre le chocolat et le beurre ensemble doucement.",
      "Ajoute le sucre puis les œufs un à un en mélangeant bien.",
      "Incorpore la farine sans trop travailler la pâte.",
      "Verse dans un moule carré et enfourne 20-25 min, le centre doit rester un peu fondant."
    ],
    "tip": "Astuce : sors-les un peu avant la fin de cuisson pour un cœur bien fondant."
  },
  {
    "id": "us-cheesecake",
    "name": "Cheesecake new-yorkais",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 90,
    "servings": 8,
    "ingredients": [
      { "key": "biscuits secs", "qty": "200 g de biscuits secs" },
      { "key": "beurre", "qty": "80 g de beurre fondu" },
      { "key": "fromage", "qty": "500 g de fromage frais type Philadelphia" },
      { "key": "sucre", "qty": "150 g de sucre" },
      { "key": "œufs", "qty": "3 œufs" },
      { "key": "vanille", "qty": "1 c. à café de vanille" }
    ],
    "steps": [
      "Préchauffe le four à 160°C. Mixe les biscuits et mélange avec le beurre fondu, tasse dans le fond d'un moule.",
      "Fouette le fromage frais avec le sucre jusqu'à obtenir une texture lisse.",
      "Ajoute les œufs un à un puis la vanille, sans trop fouetter.",
      "Verse sur le fond biscuité et enfourne 45-50 min, le centre doit encore trembloter légèrement.",
      "Laisse refroidir puis réfrigère au moins 4h avant de démouler."
    ],
    "tip": "Astuce : laisse-le bien refroidir au frigo avant de le couper, c'est ce qui donne la texture parfaite."
  },
  {
    "id": "us-banana-bread",
    "name": "Banana bread",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 60,
    "servings": 8,
    "ingredients": [
      { "key": "bananes", "qty": "3 bananes bien mûres" },
      { "key": "farine", "qty": "200 g de farine" },
      { "key": "sucre", "qty": "120 g de sucre" },
      { "key": "beurre", "qty": "80 g de beurre fondu" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "levure chimique", "qty": "1 sachet de levure chimique" }
    ],
    "steps": [
      "Préchauffe le four à 180°C.",
      "Écrase les bananes à la fourchette.",
      "Mélange avec le sucre, le beurre fondu et les œufs.",
      "Ajoute la farine et la levure, mélange sans trop travailler la pâte.",
      "Verse dans un moule à cake et enfourne 45-50 min, jusqu'à ce qu'un couteau ressorte propre."
    ],
    "tip": "Astuce : plus les bananes sont tachetées de noir, plus le gâteau sera parfumé."
  },
  {
    "id": "us-pumpkin-pie",
    "name": "Tarte à la citrouille (pumpkin pie)",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 70,
    "servings": 8,
    "ingredients": [
      { "key": "pain", "qty": "1 pâte brisée" },
      { "key": "citrouille", "qty": "400 g de purée de citrouille" },
      { "key": "lait concentré", "qty": "1 boîte de lait concentré" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "cannelle", "qty": "1 c. à café de cannelle" },
      { "key": "sucre", "qty": "80 g de sucre" }
    ],
    "steps": [
      "Préchauffe le four à 190°C et étale la pâte dans un moule.",
      "Mélange la purée de citrouille, le lait concentré, les œufs, le sucre et la cannelle.",
      "Verse cette préparation sur le fond de pâte.",
      "Enfourne 40-45 min, jusqu'à ce que le centre soit juste pris.",
      "Laisse bien refroidir avant de découper."
    ],
    "tip": "Astuce : laisse-la refroidir complètement, la texture se raffermit en refroidissant."
  },
  {
    "id": "us-key-lime-pie",
    "name": "Key lime pie",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 45,
    "servings": 8,
    "ingredients": [
      { "key": "biscuits secs", "qty": "200 g de biscuits secs" },
      { "key": "beurre", "qty": "80 g de beurre fondu" },
      { "key": "lait concentré", "qty": "1 boîte de lait concentré sucré" },
      { "key": "citron vert", "qty": "4-5 citrons verts" },
      { "key": "œufs", "qty": "3 jaunes d'œufs" }
    ],
    "steps": [
      "Préchauffe le four à 160°C. Mixe les biscuits avec le beurre fondu et tasse dans un moule.",
      "Mélange le lait concentré, les jaunes d'œufs et le jus de citron vert.",
      "Verse sur le fond biscuité.",
      "Enfourne 15-18 min, jusqu'à ce que le centre soit juste pris.",
      "Laisse refroidir puis réfrigère au moins 2h avant de servir."
    ],
    "tip": "Astuce : zeste un peu de citron vert par-dessus avant de servir pour plus de fraîcheur."
  },
  {
    "id": "us-smores",
    "name": "S'mores au four",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 15,
    "servings": 4,
    "ingredients": [
      { "key": "biscuits secs", "qty": "8 biscuits type graham ou sablés" },
      { "key": "chocolat", "qty": "100 g de chocolat" },
      { "key": "chamallows", "qty": "8 chamallows (guimauves)" }
    ],
    "steps": [
      "Préchauffe le four en position gril.",
      "Dispose la moitié des biscuits sur une plaque, ajoute un carré de chocolat et une guimauve sur chacun.",
      "Passe au four 2-3 min jusqu'à ce que la guimauve soit bien dorée et gonflée.",
      "Recouvre avec un second biscuit et presse légèrement avant de déguster."
    ],
    "tip": "Astuce : surveille bien sous le gril, les guimauves peuvent brûler très vite."
  },
  {
    "id": "us-red-velvet-cake",
    "name": "Red velvet cake",
    "cuisine": "americaine",
    "difficulty": "difficile",
    "time": 75,
    "servings": 10,
    "ingredients": [
      { "key": "farine", "qty": "280 g de farine" },
      { "key": "sucre", "qty": "250 g de sucre" },
      { "key": "beurre", "qty": "120 g de beurre" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "fromage", "qty": "250 g de fromage frais (pour le glaçage)" },
      { "key": "cacao", "qty": "2 c. à soupe de cacao" }
    ],
    "steps": [
      "Préchauffe le four à 175°C. Fouette le beurre et le sucre jusqu'à obtenir une texture crémeuse.",
      "Ajoute les œufs un à un, puis la farine et le cacao tamisés, mélange avec un peu de lait et de colorant rouge alimentaire si tu en as.",
      "Verse dans deux moules à gâteau et enfourne 25-30 min.",
      "Laisse refroidir complètement les gâteaux.",
      "Fouette le fromage frais avec un peu de sucre glace pour le glaçage, et nappe les gâteaux empilés."
    ],
    "tip": "Astuce : laisse bien refroidir les gâteaux avant de glacer, sinon le glaçage fond."
  },
  {
    "id": "us-carrot-cake",
    "name": "Carrot cake",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 60,
    "servings": 8,
    "ingredients": [
      { "key": "carottes", "qty": "300 g de carottes râpées" },
      { "key": "farine", "qty": "250 g de farine" },
      { "key": "sucre", "qty": "180 g de sucre" },
      { "key": "œufs", "qty": "3 œufs" },
      { "key": "huile neutre", "qty": "15 cl d'huile" },
      { "key": "cannelle", "qty": "1 c. à café de cannelle" },
      { "key": "fromage", "qty": "200 g de fromage frais (pour le glaçage)" }
    ],
    "steps": [
      "Préchauffe le four à 180°C.",
      "Mélange les œufs, le sucre et l'huile, puis ajoute les carottes râpées.",
      "Incorpore la farine, la levure et la cannelle.",
      "Verse dans un moule et enfourne 40-45 min.",
      "Laisse refroidir, puis nappe d'un glaçage au fromage frais sucré."
    ],
    "tip": "Astuce : râpe les carottes finement pour qu'elles se fondent bien dans la pâte."
  },
  {
    "id": "us-snickerdoodles",
    "name": "Snickerdoodles",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 25,
    "servings": 15,
    "ingredients": [
      { "key": "farine", "qty": "280 g de farine" },
      { "key": "beurre", "qty": "150 g de beurre mou" },
      { "key": "sucre", "qty": "180 g de sucre" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "cannelle", "qty": "2 c. à café de cannelle" }
    ],
    "steps": [
      "Préchauffe le four à 180°C.",
      "Mélange le beurre mou et le sucre jusqu'à obtenir une texture crémeuse, ajoute les œufs.",
      "Incorpore la farine petit à petit.",
      "Forme des boules et roule-les dans un mélange sucre-cannelle.",
      "Dispose sur une plaque et enfourne 10-12 min."
    ],
    "tip": "Astuce : ne les aplatis pas trop, ils s'étalent bien tout seuls à la cuisson."
  },
  {
    "id": "us-blondies",
    "name": "Blondies",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 35,
    "servings": 9,
    "ingredients": [
      { "key": "beurre", "qty": "150 g de beurre fondu" },
      { "key": "sucre", "qty": "200 g de sucre roux" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "farine", "qty": "200 g de farine" },
      { "key": "chocolat blanc", "qty": "100 g de pépites de chocolat blanc" },
      { "key": "vanille", "qty": "1 c. à café de vanille" }
    ],
    "steps": [
      "Préchauffe le four à 180°C.",
      "Mélange le beurre fondu et le sucre roux, ajoute les œufs et la vanille.",
      "Incorpore la farine puis les pépites de chocolat blanc.",
      "Verse dans un moule carré et enfourne 20-25 min.",
      "Laisse tiédir avant de découper en carrés."
    ],
    "tip": "Astuce : ne les cuis pas trop longtemps, ils doivent rester moelleux au centre."
  },
  {
    "id": "us-peanut-butter-cookies",
    "name": "Cookies au beurre de cacahuète",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 25,
    "servings": 15,
    "ingredients": [
      { "key": "beurre de cacahuète", "qty": "250 g de beurre de cacahuète" },
      { "key": "sucre", "qty": "150 g de sucre" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "levure chimique", "qty": "1/2 c. à café de levure chimique" }
    ],
    "steps": [
      "Préchauffe le four à 180°C.",
      "Mélange le beurre de cacahuète, le sucre, l'œuf et la levure jusqu'à obtenir une pâte homogène.",
      "Forme des petites boules, dispose-les sur une plaque et aplatis légèrement à la fourchette (en croisillons).",
      "Enfourne 10-12 min, jusqu'à ce qu'ils soient dorés sur les bords."
    ],
    "tip": "Astuce : laisse-les refroidir sur la plaque quelques minutes, ils sont fragiles à la sortie du four."
  },
  {
    "id": "us-pecan-pie",
    "name": "Tarte aux noix de pécan",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 65,
    "servings": 8,
    "ingredients": [
      { "key": "pain", "qty": "1 pâte brisée" },
      { "key": "noix de pécan", "qty": "250 g de noix de pécan" },
      { "key": "sirop d'érable", "qty": "20 cl de sirop d'érable (ou de sirop de maïs)" },
      { "key": "œufs", "qty": "3 œufs" },
      { "key": "beurre", "qty": "50 g de beurre fondu" },
      { "key": "sucre", "qty": "100 g de sucre roux" }
    ],
    "steps": [
      "Préchauffe le four à 180°C et étale la pâte dans un moule.",
      "Fouette les œufs avec le sirop, le sucre et le beurre fondu.",
      "Répartis les noix de pécan sur le fond de pâte, verse la préparation par-dessus.",
      "Enfourne 35-40 min, jusqu'à ce que le centre soit juste pris.",
      "Laisse bien refroidir avant de découper."
    ],
    "tip": "Astuce : couvre les bords de pâte de papier aluminium s'ils dorent trop vite."
  },
  {
    "id": "us-cinnamon-rolls",
    "name": "Cinnamon rolls",
    "cuisine": "americaine",
    "difficulty": "difficile",
    "time": 120,
    "servings": 9,
    "ingredients": [
      { "key": "farine", "qty": "400 g de farine" },
      { "key": "levure boulangère", "qty": "7 g de levure boulangère" },
      { "key": "lait", "qty": "20 cl de lait tiède" },
      { "key": "beurre", "qty": "100 g de beurre mou" },
      { "key": "sucre", "qty": "100 g de sucre roux" },
      { "key": "cannelle", "qty": "2 c. à soupe de cannelle" },
      { "key": "fromage", "qty": "100 g de fromage frais (pour le glaçage)" }
    ],
    "steps": [
      "Mélange la levure dans le lait tiède, laisse reposer 5 min, puis mélange avec la farine et un peu de beurre pour former une pâte souple.",
      "Laisse lever 1h dans un endroit tiède jusqu'à ce qu'elle double de volume.",
      "Étale la pâte en rectangle, tartine de beurre mou puis saupoudre de sucre roux et de cannelle.",
      "Roule serré et découpe des tronçons, dispose-les dans un moule, laisse lever encore 30 min.",
      "Enfourne à 180°C pendant 20-25 min, puis nappe de glaçage au fromage frais une fois tiède."
    ],
    "tip": "Astuce : utilise un fil de cuisine pour découper les tronçons bien nets sans les écraser."
  },
  {
    "id": "us-potato-salad",
    "name": "Salade de pommes de terre américaine",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 30,
    "servings": 4,
    "ingredients": [
      { "key": "pommes de terre", "qty": "600 g de pommes de terre" },
      { "key": "œufs", "qty": "2 œufs durs" },
      { "key": "yaourt", "qty": "3 c. à soupe de mayonnaise ou yaourt" },
      { "key": "moutarde", "qty": "1 c. à café de moutarde" },
      { "key": "oignon", "qty": "1/2 oignon rouge"}
    ],
    "steps": [
      "Fais cuire les pommes de terre entières à l'eau bouillante jusqu'à ce qu'elles soient tendres.",
      "Laisse tiédir, épluche puis coupe en dés.",
      "Mélange la mayonnaise, la moutarde et l'oignon finement émincé.",
      "Ajoute les pommes de terre et les œufs durs coupés, mélange délicatement.",
      "Réfrigère au moins 30 min avant de servir."
    ],
    "tip": "Astuce : assaisonne les pommes de terre encore tièdes, elles absorbent mieux les saveurs."
  },
  {
    "id": "us-deviled-eggs",
    "name": "Œufs mimosa à l'américaine (deviled eggs)",
    "cuisine": "americaine",
    "difficulty": "facile",
    "time": 20,
    "servings": 6,
    "ingredients": [
      { "key": "œufs", "qty": "6 œufs" },
      { "key": "yaourt", "qty": "3 c. à soupe de mayonnaise" },
      { "key": "moutarde", "qty": "1 c. à café de moutarde" },
      { "key": "paprika", "qty": "paprika pour décorer" }
    ],
    "steps": [
      "Fais cuire les œufs durs 10 min, laisse refroidir puis écale-les.",
      "Coupe-les en deux et retire délicatement les jaunes.",
      "Écrase les jaunes avec la mayonnaise et la moutarde.",
      "Remplis les blancs d'œufs de ce mélange à l'aide d'une cuillère ou d'une poche.",
      "Saupoudre d'un peu de paprika avant de servir."
    ],
    "tip": "Astuce : plonge les œufs cuits dans l'eau froide, ça facilite beaucoup l'écalage."
  },
  {
    "id": "us-tortilla-soup",
    "name": "Soupe tortilla au poulet",
    "cuisine": "americaine",
    "difficulty": "moyen",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "poulet", "qty": "300 g de poulet" },
      { "key": "tomates", "qty": "400 g de tomates concassées" },
      { "key": "maïs", "qty": "150 g de maïs" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "bouillon de poulet", "qty": "1 L de bouillon de poulet" },
      { "key": "chips de maïs", "qty": "chips de tortilla pour servir" },
      { "key": "avocat", "qty": "1 avocat" }
    ],
    "steps": [
      "Fais revenir l'oignon, ajoute les tomates concassées et laisse mijoter 5 min.",
      "Ajoute le bouillon et le poulet, laisse cuire 20 min jusqu'à ce que le poulet soit cuit.",
      "Effiloche le poulet directement dans la soupe, ajoute le maïs.",
      "Sers avec des chips de tortilla émiettées et des dés d'avocat par-dessus."
    ],
    "tip": "Astuce : ajoute les chips de tortilla juste avant de servir pour qu'elles gardent du croquant."
  }
];
