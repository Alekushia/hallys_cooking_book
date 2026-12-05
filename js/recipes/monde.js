// Recettes monde — générées/complétées pour Hally's Cooking Book
const RECIPES_MONDE = [
  {
    "id": "houmous-maison",
    "name": "Houmous maison",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 10,
    "servings": 4,
    "ingredients": [
      { "key": "pois chiches", "qty": "400 g de pois chiches cuits" },
      { "key": "tahini", "qty": "2 c. à soupe de tahini" },
      { "key": "citron", "qty": "1 citron" },
      { "key": "ail", "qty": "1 gousse d'ail" },
      { "key": "huile d'olive", "qty": "3 c. à soupe d'huile d'olive" }
    ],
    "steps": [
      "Égoutte les pois chiches en gardant un peu du jus de la boîte.",
      "Mets tous les ingrédients dans un blender.",
      "Mixe jusqu'à obtenir une texture bien lisse, ajoute un peu de jus de pois chiches si trop épais.",
      "Goûte et ajuste le sel, le citron ou l'ail selon ton goût.",
      "Sers avec un filet d'huile d'olive et du pain pita."
    ],
    "tip": "Astuce : mixe longtemps, c'est le secret d'un houmous bien crémeux."
  },
  {
    "id": "curry-lentilles",
    "name": "Curry de lentilles (dahl)",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 35,
    "servings": 4,
    "ingredients": [
      { "key": "lentilles", "qty": "250 g de lentilles corail" },
      { "key": "lait de coco", "qty": "20 cl de lait de coco" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "gingembre", "qty": "1 cm de gingembre" },
      { "key": "curcuma", "qty": "1 c. à café de curcuma" },
      { "key": "cumin", "qty": "1 c. à café de cumin" }
    ],
    "steps": [
      "Fais revenir l'oignon, l'ail et le gingembre avec les épices 2 min.",
      "Ajoute les lentilles rincées et couvre largement d'eau.",
      "Laisse mijoter 20 min jusqu'à ce que les lentilles soient bien tendres.",
      "Ajoute le lait de coco et laisse mijoter encore 5 min.",
      "Sale, poivre et sers avec du riz ou du pain."
    ],
    "tip": "Astuce : les lentilles corail cuisent très vite et n'ont pas besoin de trempage, parfait pour débuter."
  },
  {
    "id": "falafels",
    "name": "Falafels maison",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "pois chiches", "qty": "250 g de pois chiches secs trempés la veille" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "persil", "qty": "un bouquet de persil" },
      { "key": "coriandre fraîche", "qty": "un peu de coriandre fraîche" },
      { "key": "cumin", "qty": "1 c. à café de cumin" },
      { "key": "farine", "qty": "2 c. à soupe de farine" }
    ],
    "steps": [
      "Égoutte bien les pois chiches trempés (non cuits).",
      "Mixe-les avec l'ail, les herbes, le cumin et la farine jusqu'à obtenir une texture grossière.",
      "Forme des petites boulettes avec la préparation.",
      "Fais chauffer de l'huile et fais frire les falafels 3-4 min jusqu'à ce qu'ils soient dorés.",
      "Égoutte sur du papier absorbant et sers avec une sauce au yaourt."
    ],
    "tip": "Utilise bien des pois chiches secs trempés, pas des pois chiches cuits en boîte : c'est ce qui donne la bonne texture."
  },
  {
    "id": "wd-poulet-tikka-masala",
    "name": "Poulet tikka masala",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 45,
    "servings": 4,
    "ingredients": [
      { "key": "poulet", "qty": "500 g de blanc de poulet en cubes" },
      { "key": "yaourt", "qty": "200 g de yaourt pour la marinade" },
      { "key": "garam masala", "qty": "2 c. à café de garam masala" },
      { "key": "curcuma", "qty": "1 c. à café de curcuma" },
      { "key": "tomates", "qty": "400 g de tomates concassées" },
      { "key": "crème fraîche", "qty": "10 cl de crème fraîche" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "gingembre", "qty": "1 cm de gingembre" }
    ],
    "steps": [
      "Fais mariner le poulet dans le yaourt et les épices au moins 30 min.",
      "Fais dorer le poulet mariné à la poêle 5 min puis réserve.",
      "Fais revenir l'ail et le gingembre, ajoute les tomates et le reste de garam masala, laisse mijoter 10 min.",
      "Remets le poulet et ajoute la crème, laisse mijoter encore 10 min.",
      "Sers avec du riz ou du pain naan."
    ],
    "tip": "Astuce : plus la marinade dure longtemps (idéalement une nuit), plus le poulet sera parfumé et tendre."
  },
  {
    "id": "wd-biryani-poulet",
    "name": "Biryani au poulet",
    "cuisine": "monde",
    "difficulty": "difficile",
    "time": 70,
    "servings": 4,
    "ingredients": [
      { "key": "riz basmati", "qty": "400 g de riz basmati" },
      { "key": "poulet", "qty": "500 g de hauts de cuisse de poulet" },
      { "key": "yaourt", "qty": "150 g de yaourt" },
      { "key": "curcuma", "qty": "1 c. à café de curcuma" },
      { "key": "garam masala", "qty": "2 c. à café de garam masala" },
      { "key": "oignon", "qty": "2 oignons" },
      { "key": "safran", "qty": "quelques filaments de safran" },
      { "key": "coriandre fraîche", "qty": "un peu de coriandre fraîche" }
    ],
    "steps": [
      "Fais mariner le poulet dans le yaourt et les épices 30 min.",
      "Fais revenir les oignons émincés jusqu'à bien dorés, réserve-en une partie pour le dressage.",
      "Fais cuire le riz à moitié (8 min) dans l'eau bouillante salée puis égoutte-le.",
      "Dans une cocotte, superpose le poulet mariné puis le riz mi-cuit, parsème d'oignons frits et de safran infusé dans un peu de lait chaud.",
      "Couvre hermétiquement et cuis à feu très doux 25 min.",
      "Laisse reposer 5 min, mélange délicatement avec la coriandre et sers."
    ],
    "tip": "Astuce : cuis le riz seulement à moitié avant de le superposer, il terminera sa cuisson à la vapeur avec le poulet."
  },
  {
    "id": "wd-naan-maison",
    "name": "Naan maison",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "farine", "qty": "400 g de farine" },
      { "key": "yaourt", "qty": "150 g de yaourt" },
      { "key": "levure chimique", "qty": "1 c. à café de levure chimique" },
      { "key": "huile neutre", "qty": "1 c. à soupe d'huile neutre" },
      { "key": "beurre", "qty": "30 g de beurre fondu" }
    ],
    "steps": [
      "Mélange la farine, la levure, le sel, le yaourt et un peu d'eau jusqu'à obtenir une pâte souple.",
      "Pétris 5 min puis laisse reposer 20 min sous un torchon.",
      "Divise la pâte en boules et étale-les en ovales fins.",
      "Fais cuire à la poêle bien chaude 2 min par face jusqu'à ce que des bulles dorées apparaissent.",
      "Badigeonne de beurre fondu à la sortie de la poêle."
    ],
    "tip": "Astuce : une poêle bien chaude est essentielle pour que le naan gonfle et se marque de belles taches dorées."
  },
  {
    "id": "wd-pakoras-legumes",
    "name": "Pakoras de légumes",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 25,
    "servings": 4,
    "ingredients": [
      { "key": "farine de pois chiches", "qty": "150 g de farine de pois chiches" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "curcuma", "qty": "1/2 c. à café de curcuma" },
      { "key": "cumin", "qty": "1/2 c. à café de cumin" },
      { "key": "piment", "qty": "1 pincée de piment" },
      { "key": "huile neutre", "qty": "huile neutre pour la friture" }
    ],
    "steps": [
      "Coupe les légumes en fines lamelles.",
      "Mélange la farine de pois chiches avec les épices et un peu d'eau pour obtenir une pâte épaisse.",
      "Enrobe les légumes de cette pâte.",
      "Fais chauffer l'huile et fais frire des petites portions 3-4 min jusqu'à dorées.",
      "Égoutte sur papier absorbant et sers avec du yaourt."
    ],
    "tip": "Astuce : la pâte doit être épaisse pour bien enrober les légumes sans couler dans l'huile."
  },
  {
    "id": "wd-chana-masala",
    "name": "Curry de pois chiches (chana masala)",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 30,
    "servings": 4,
    "ingredients": [
      { "key": "pois chiches", "qty": "400 g de pois chiches cuits" },
      { "key": "tomates", "qty": "400 g de tomates concassées" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "gingembre", "qty": "1 cm de gingembre" },
      { "key": "garam masala", "qty": "1 c. à café de garam masala" },
      { "key": "cumin", "qty": "1 c. à café de cumin" },
      { "key": "curcuma", "qty": "1/2 c. à café de curcuma" }
    ],
    "steps": [
      "Fais revenir l'oignon, l'ail et le gingembre.",
      "Ajoute les épices et fais revenir 1 min pour les réveiller.",
      "Ajoute les tomates et laisse mijoter 10 min.",
      "Ajoute les pois chiches et un peu d'eau, laisse mijoter 15 min jusqu'à ce que la sauce épaississe.",
      "Sers avec du riz."
    ],
    "tip": "Astuce : fais revenir les épices sèches quelques secondes avant d'ajouter les tomates, ça réveille bien leurs arômes."
  },
  {
    "id": "wd-riz-pilaf-epices",
    "name": "Riz pilaf aux épices",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 25,
    "servings": 4,
    "ingredients": [
      { "key": "riz basmati", "qty": "300 g de riz basmati" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "cannelle", "qty": "1 bâton de cannelle" },
      { "key": "cumin", "qty": "1 c. à café de cumin" },
      { "key": "bouillon de légumes", "qty": "50 cl de bouillon" },
      { "key": "beurre", "qty": "20 g de beurre" }
    ],
    "steps": [
      "Fais revenir l'oignon émincé dans le beurre.",
      "Ajoute le riz et les épices, remue 2 min pour bien enrober.",
      "Verse le bouillon chaud.",
      "Couvre et laisse cuire à feu doux 15 min sans soulever le couvercle.",
      "Laisse reposer 5 min avant de servir."
    ],
    "tip": "Astuce : ne soulève pas le couvercle pendant la cuisson, la vapeur est essentielle pour un riz bien moelleux."
  },
  {
    "id": "wd-samosas-legumes",
    "name": "Samosas aux légumes",
    "cuisine": "monde",
    "difficulty": "difficile",
    "time": 60,
    "servings": 4,
    "ingredients": [
      { "key": "pommes de terre", "qty": "3 pommes de terre" },
      { "key": "petits pois", "qty": "100 g de petits pois" },
      { "key": "feuilles de brick", "qty": "8 feuilles de brick" },
      { "key": "curcuma", "qty": "1/2 c. à café de curcuma" },
      { "key": "garam masala", "qty": "1 c. à café de garam masala" },
      { "key": "huile neutre", "qty": "huile neutre pour la friture" }
    ],
    "steps": [
      "Cuis les pommes de terre à l'eau puis écrase-les grossièrement.",
      "Fais revenir les petits pois et les épices, ajoute les pommes de terre écrasées.",
      "Découpe les feuilles de brick en bandes, dépose un peu de farce à une extrémité.",
      "Replie en triangle en suivant le bord jusqu'au bout, soude avec un peu d'eau.",
      "Fais frire les triangles 3-4 min jusqu'à bien dorés et croustillants."
    ],
    "tip": "Astuce : plie bien serré pour que la farce ne s'échappe pas à la friture."
  },
  {
    "id": "wd-raita-concombre",
    "name": "Raita au concombre",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 10,
    "servings": 4,
    "ingredients": [
      { "key": "yaourt", "qty": "300 g de yaourt" },
      { "key": "concombre", "qty": "1 concombre" },
      { "key": "cumin", "qty": "1/2 c. à café de cumin" },
      { "key": "menthe", "qty": "un peu de menthe (facultatif)" }
    ],
    "steps": [
      "Râpe le concombre et presse-le pour retirer l'excès d'eau.",
      "Mélange-le au yaourt.",
      "Ajoute le cumin et du sel.",
      "Parsème de menthe ciselée si tu en as.",
      "Sers bien frais en accompagnement d'un curry."
    ],
    "tip": "Astuce : bien égoutter le concombre évite que la raita devienne trop liquide."
  },
  {
    "id": "wd-baingan-bharta",
    "name": "Curry d'aubergines (baingan bharta)",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "aubergine", "qty": "2 aubergines" },
      { "key": "tomates", "qty": "2 tomates" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "gingembre", "qty": "1 cm de gingembre" },
      { "key": "cumin", "qty": "1 c. à café de cumin" },
      { "key": "curcuma", "qty": "1/2 c. à café de curcuma" }
    ],
    "steps": [
      "Pique les aubergines entières et fais-les cuire au four à 200°C 30 min jusqu'à ce qu'elles s'affaissent.",
      "Une fois tièdes, retire la peau et écrase la chair.",
      "Fais revenir l'oignon, l'ail et le gingembre avec les épices.",
      "Ajoute les tomates et laisse réduire 10 min.",
      "Incorpore la chair d'aubergine écrasée et laisse mijoter 10 min de plus."
    ],
    "tip": "Astuce : cuire l'aubergine entière au four lui donne un goût fumé caractéristique de ce plat."
  },
  {
    "id": "wd-poulet-beurre",
    "name": "Poulet au beurre (butter chicken)",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 45,
    "servings": 4,
    "ingredients": [
      { "key": "poulet", "qty": "500 g de poulet" },
      { "key": "yaourt", "qty": "150 g de yaourt" },
      { "key": "tomates", "qty": "400 g de tomates concassées" },
      { "key": "crème fraîche", "qty": "10 cl de crème fraîche" },
      { "key": "beurre", "qty": "30 g de beurre" },
      { "key": "garam masala", "qty": "2 c. à café de garam masala" },
      { "key": "paprika", "qty": "1 c. à café de paprika" }
    ],
    "steps": [
      "Fais mariner le poulet dans le yaourt et les épices 30 min.",
      "Fais-le dorer dans le beurre puis réserve.",
      "Dans la même poêle, ajoute les tomates et laisse mijoter 10 min.",
      "Mixe la sauce si tu veux une texture lisse.",
      "Remets le poulet et la crème, laisse mijoter 10 min, sers avec du riz ou du naan."
    ],
    "tip": "Astuce : mixer la sauce tomate donne une texture bien lisse et onctueuse typique de ce plat."
  },
  {
    "id": "wd-taboule-libanais",
    "name": "Taboulé libanais",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 25,
    "servings": 4,
    "ingredients": [
      { "key": "boulgour", "qty": "150 g de boulgour fin" },
      { "key": "persil", "qty": "2 bouquets de persil" },
      { "key": "menthe", "qty": "1 bouquet de menthe" },
      { "key": "tomates", "qty": "3 tomates" },
      { "key": "citron", "qty": "2 citrons" },
      { "key": "huile d'olive", "qty": "4 c. à soupe d'huile d'olive" }
    ],
    "steps": [
      "Fais tremper le boulgour dans l'eau chaude 15 min puis égoutte-le bien.",
      "Hache finement le persil, la menthe et les tomates.",
      "Mélange le boulgour avec les herbes et les tomates.",
      "Assaisonne avec le jus de citron, l'huile d'olive, sel et poivre.",
      "Laisse reposer 10 min au frais avant de servir."
    ],
    "tip": "Astuce : dans un vrai taboulé libanais, les herbes dominent largement le boulgour, ne sois pas timide sur le persil."
  },
  {
    "id": "wd-baba-ganoush",
    "name": "Baba ganoush",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 35,
    "servings": 4,
    "ingredients": [
      { "key": "aubergine", "qty": "2 aubergines" },
      { "key": "tahini", "qty": "2 c. à soupe de tahini" },
      { "key": "citron", "qty": "1 citron" },
      { "key": "ail", "qty": "1 gousse d'ail" },
      { "key": "huile d'olive", "qty": "un filet d'huile d'olive" }
    ],
    "steps": [
      "Pique les aubergines et fais-les cuire au four ou sur une flamme jusqu'à ce qu'elles soient bien molles et la peau noircie.",
      "Laisse tiédir puis retire la peau.",
      "Écrase la chair à la fourchette ou au mixeur avec le tahini, le jus de citron et l'ail.",
      "Assaisonne de sel.",
      "Arrose d'huile d'olive avant de servir."
    ],
    "tip": "Astuce : une peau bien noircie donne ce goût fumé caractéristique du baba ganoush."
  },
  {
    "id": "wd-brochettes-kebab-poulet",
    "name": "Brochettes de poulet kebab",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 35,
    "servings": 4,
    "ingredients": [
      { "key": "poulet", "qty": "500 g de poulet en cubes" },
      { "key": "yaourt", "qty": "100 g de yaourt" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "paprika", "qty": "1 c. à café de paprika" },
      { "key": "cumin", "qty": "1 c. à café de cumin" },
      { "key": "citron", "qty": "1 citron" }
    ],
    "steps": [
      "Mélange le yaourt, l'ail écrasé, les épices et le jus de citron.",
      "Fais mariner le poulet au moins 30 min.",
      "Enfile les morceaux sur des piques.",
      "Fais griller à la poêle ou au barbecue 10-12 min en retournant régulièrement.",
      "Sers avec du pain pita et une salade."
    ],
    "tip": "Astuce : le yaourt dans la marinade attendrit la viande en plus de la parfumer."
  },
  {
    "id": "wd-manakish-zaatar",
    "name": "Manakish au za'atar",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "farine", "qty": "300 g de farine" },
      { "key": "yaourt", "qty": "100 g de yaourt" },
      { "key": "huile d'olive", "qty": "4 c. à soupe d'huile d'olive" },
      { "key": "za'atar", "qty": "3 c. à soupe de za'atar" }
    ],
    "steps": [
      "Mélange la farine, le yaourt, un peu d'huile d'olive, le sel et un peu d'eau jusqu'à obtenir une pâte souple.",
      "Laisse reposer 20 min.",
      "Étale la pâte en disques.",
      "Mélange le za'atar avec de l'huile d'olive et étale généreusement sur chaque disque.",
      "Fais cuire au four à 220°C 8-10 min jusqu'à ce que les bords soient dorés."
    ],
    "tip": "Astuce : n'hésite pas à doubler la couche de za'atar, c'est elle qui fait tout le goût."
  },
  {
    "id": "wd-riz-vermicelles-libanais",
    "name": "Riz à la libanaise aux vermicelles",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 25,
    "servings": 4,
    "ingredients": [
      { "key": "riz", "qty": "300 g de riz" },
      { "key": "vermicelles", "qty": "50 g de vermicelles" },
      { "key": "beurre", "qty": "20 g de beurre" },
      { "key": "bouillon de légumes", "qty": "50 cl de bouillon" }
    ],
    "steps": [
      "Fais dorer les vermicelles cassées en petits morceaux dans le beurre jusqu'à ce qu'elles soient bien brunes.",
      "Ajoute le riz et remue 1 min.",
      "Verse le bouillon chaud.",
      "Couvre et laisse cuire à feu doux 15 min.",
      "Laisse reposer 5 min avant de servir."
    ],
    "tip": "Astuce : bien dorer les vermicelles avant d'ajouter le riz leur donne un goût grillé irremplaçable."
  },
  {
    "id": "wd-fattoush",
    "name": "Fattoush",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 20,
    "servings": 4,
    "ingredients": [
      { "key": "pain", "qty": "2 pains pita" },
      { "key": "tomates", "qty": "3 tomates" },
      { "key": "concombre", "qty": "1 concombre" },
      { "key": "oignon", "qty": "1/2 oignon" },
      { "key": "menthe", "qty": "quelques feuilles de menthe" },
      { "key": "citron", "qty": "1 citron" },
      { "key": "huile d'olive", "qty": "3 c. à soupe d'huile d'olive" }
    ],
    "steps": [
      "Fais griller ou toaster le pain pita jusqu'à ce qu'il soit bien croustillant, puis casse-le en morceaux.",
      "Coupe les tomates, le concombre et l'oignon en morceaux.",
      "Mélange tous les légumes et la menthe ciselée.",
      "Assaisonne avec le jus de citron, l'huile d'olive, sel et poivre.",
      "Ajoute le pain croustillant juste avant de servir."
    ],
    "tip": "Astuce : ajoute le pain au tout dernier moment pour qu'il reste bien croustillant."
  },
  {
    "id": "wd-kefta-agneau",
    "name": "Kefta d'agneau grillées",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 30,
    "servings": 4,
    "ingredients": [
      { "key": "agneau", "qty": "400 g d'agneau haché" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "persil", "qty": "un peu de persil" },
      { "key": "cumin", "qty": "1 c. à café de cumin" },
      { "key": "paprika", "qty": "1 c. à café de paprika" },
      { "key": "ail", "qty": "1 gousse d'ail" }
    ],
    "steps": [
      "Mélange l'agneau haché avec l'oignon râpé, les épices et le persil ciselé.",
      "Forme des boulettes allongées autour de piques ou à la main.",
      "Fais griller à la poêle bien chaude 8-10 min en retournant régulièrement.",
      "Sers avec du pain pita et une sauce au yaourt."
    ],
    "tip": "Astuce : laisse reposer la viande assaisonnée 15 min avant de la cuire pour que les saveurs se diffusent bien."
  },
  {
    "id": "wd-baklava-simplifie",
    "name": "Baklava simplifié",
    "cuisine": "monde",
    "difficulty": "difficile",
    "time": 60,
    "servings": 8,
    "ingredients": [
      { "key": "feuilles de brick", "qty": "12 feuilles de brick" },
      { "key": "noix", "qty": "200 g de noix décortiquées" },
      { "key": "beurre", "qty": "100 g de beurre fondu" },
      { "key": "miel", "qty": "150 g de miel" },
      { "key": "cannelle", "qty": "1 c. à café de cannelle" }
    ],
    "steps": [
      "Mixe grossièrement les noix avec la cannelle et un peu de sucre.",
      "Beurre chaque feuille de brick et empile-les par couches de 3-4 en parsemant de mélange de noix entre chaque couche.",
      "Découpe en carrés ou losanges avant cuisson.",
      "Enfourne à 180°C 25-30 min jusqu'à bien doré et croustillant.",
      "Arrose de miel tiède dès la sortie du four et laisse imbiber avant de déguster."
    ],
    "tip": "Astuce : verse le miel tiède sur la pâtisserie encore chaude, l'imbibage n'en sera que meilleur."
  },
  {
    "id": "wd-salade-grecque",
    "name": "Salade grecque",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 15,
    "servings": 4,
    "ingredients": [
      { "key": "tomates", "qty": "4 tomates" },
      { "key": "concombre", "qty": "1 concombre" },
      { "key": "feta", "qty": "200 g de feta" },
      { "key": "olives", "qty": "100 g d'olives" },
      { "key": "oignon", "qty": "1/2 oignon rouge" },
      { "key": "huile d'olive", "qty": "4 c. à soupe d'huile d'olive" }
    ],
    "steps": [
      "Coupe les tomates et le concombre en gros morceaux.",
      "Émince finement l'oignon.",
      "Mélange les légumes avec les olives dans un saladier.",
      "Dépose la feta en un seul bloc ou émiettée sur le dessus.",
      "Arrose généreusement d'huile d'olive et d'origan avant de servir."
    ],
    "tip": "Astuce : une bonne salade grecque se mange sans vinaigre, seulement avec de l'huile d'olive et du sel."
  },
  {
    "id": "wd-tzatziki",
    "name": "Tzatziki",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 15,
    "servings": 4,
    "ingredients": [
      { "key": "yaourt", "qty": "300 g de yaourt grec si possible" },
      { "key": "concombre", "qty": "1 concombre" },
      { "key": "ail", "qty": "1 gousse d'ail" },
      { "key": "huile d'olive", "qty": "1 c. à soupe d'huile d'olive" }
    ],
    "steps": [
      "Râpe le concombre et presse-le bien pour retirer l'eau.",
      "Mélange-le au yaourt grec.",
      "Ajoute l'ail écrasé et un filet d'huile d'olive.",
      "Assaisonne de sel.",
      "Laisse reposer 20 min au frais avant de servir pour que les saveurs se mêlent."
    ],
    "tip": "Astuce : utilise un yaourt grec bien épais pour une texture crémeuse qui ne devient pas liquide."
  },
  {
    "id": "wd-moussaka",
    "name": "Moussaka",
    "cuisine": "monde",
    "difficulty": "difficile",
    "time": 90,
    "servings": 6,
    "ingredients": [
      { "key": "aubergine", "qty": "3 aubergines" },
      { "key": "bœuf", "qty": "400 g de bœuf haché" },
      { "key": "tomates", "qty": "400 g de tomates concassées" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "lait", "qty": "40 cl de lait" },
      { "key": "beurre", "qty": "40 g de beurre" },
      { "key": "farine", "qty": "30 g de farine" },
      { "key": "parmesan", "qty": "50 g de parmesan" }
    ],
    "steps": [
      "Coupe les aubergines en tranches, fais-les griller ou dorer à la poêle.",
      "Fais revenir l'oignon puis le bœuf haché jusqu'à coloration.",
      "Ajoute les tomates et laisse mijoter 20 min pour la sauce à la viande.",
      "Prépare une béchamel en fondant le beurre, ajoutant la farine puis le lait petit à petit en fouettant.",
      "Dans un plat, alterne couches d'aubergines et de sauce à la viande.",
      "Termine par la béchamel et le parmesan, enfourne à 180°C 30-35 min jusqu'à bien doré."
    ],
    "tip": "Astuce : laisse reposer la moussaka 10 min à la sortie du four, elle se tiendra beaucoup mieux au moment de servir."
  },
  {
    "id": "wd-souvlaki-poulet",
    "name": "Souvlaki de poulet",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 35,
    "servings": 4,
    "ingredients": [
      { "key": "poulet", "qty": "500 g de poulet en cubes" },
      { "key": "citron", "qty": "1 citron" },
      { "key": "huile d'olive", "qty": "3 c. à soupe d'huile d'olive" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "oignon", "qty": "1 oignon pour servir" }
    ],
    "steps": [
      "Mélange le jus de citron, l'huile d'olive, l'ail écrasé, le sel et le poivre.",
      "Fais mariner le poulet au moins 30 min.",
      "Enfile sur des piques et fais griller 10-12 min en retournant régulièrement.",
      "Sers avec du pain pita, de l'oignon émincé et du tzatziki."
    ],
    "tip": "Astuce : coupe les morceaux de poulet de taille égale pour une cuisson uniforme."
  },
  {
    "id": "wd-riz-four-grecque",
    "name": "Riz au four à la grecque",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 50,
    "servings": 4,
    "ingredients": [
      { "key": "riz", "qty": "300 g de riz" },
      { "key": "tomates", "qty": "400 g de tomates concassées" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "huile d'olive", "qty": "3 c. à soupe d'huile d'olive" },
      { "key": "feta", "qty": "100 g de feta (facultatif)" }
    ],
    "steps": [
      "Fais revenir l'oignon et le poivron dans l'huile d'olive.",
      "Ajoute le riz et remue 1 min.",
      "Ajoute les tomates concassées et un peu d'eau.",
      "Verse dans un plat allant au four, enfourne à 180°C 35-40 min jusqu'à ce que le riz ait absorbé le liquide.",
      "Émiette un peu de feta par-dessus avant de servir."
    ],
    "tip": "Astuce : vérifie la cuisson du riz à mi-parcours et ajoute un peu d'eau s'il semble trop sec."
  },
  {
    "id": "wd-spanakopita",
    "name": "Spanakopita (épinards et feta)",
    "cuisine": "monde",
    "difficulty": "difficile",
    "time": 55,
    "servings": 6,
    "ingredients": [
      { "key": "épinards", "qty": "500 g d'épinards" },
      { "key": "feta", "qty": "200 g de feta" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "feuilles de brick", "qty": "10 feuilles de brick" },
      { "key": "beurre", "qty": "50 g de beurre fondu" },
      { "key": "œufs", "qty": "1 œuf" }
    ],
    "steps": [
      "Fais fondre les épinards à la poêle puis presse-les pour enlever l'excès d'eau.",
      "Mélange-les avec la feta émiettée, l'oignon finement haché et l'œuf.",
      "Beurre chaque feuille de brick et empile-les par 4-5 dans un plat.",
      "Verse la farce aux épinards et à la feta, recouvre d'autant de feuilles de brick beurrées.",
      "Enfourne à 180°C 30-35 min jusqu'à bien doré et croustillant."
    ],
    "tip": "Astuce : bien essorer les épinards est essentiel pour éviter une pâte détrempée."
  },
  {
    "id": "wd-pates-carbonara",
    "name": "Pâtes à la carbonara",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 20,
    "servings": 3,
    "ingredients": [
      { "key": "pâtes", "qty": "300 g de pâtes" },
      { "key": "lardons", "qty": "150 g de lardons" },
      { "key": "œufs", "qty": "3 œufs" },
      { "key": "parmesan", "qty": "60 g de parmesan" }
    ],
    "steps": [
      "Fais cuire les pâtes selon le paquet.",
      "Pendant ce temps, fais dorer les lardons à la poêle sans matière grasse.",
      "Bats les œufs avec le parmesan râpé et du poivre.",
      "Égoutte les pâtes en gardant un peu d'eau de cuisson.",
      "Hors du feu, mélange rapidement les pâtes chaudes avec les lardons puis le mélange œufs-parmesan."
    ],
    "tip": "Astuce : mélange toujours hors du feu, sinon les œufs cuisent en grumeaux au lieu de former une sauce lisse."
  },
  {
    "id": "wd-risotto-champignons",
    "name": "Risotto aux champignons",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "riz", "qty": "300 g de riz à risotto" },
      { "key": "champignons", "qty": "300 g de champignons" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "vin blanc", "qty": "10 cl de vin blanc" },
      { "key": "bouillon de légumes", "qty": "1 L de bouillon" },
      { "key": "parmesan", "qty": "60 g de parmesan" },
      { "key": "beurre", "qty": "30 g de beurre" }
    ],
    "steps": [
      "Fais revenir l'oignon haché dans le beurre.",
      "Ajoute le riz et nacre-le 2 min en remuant.",
      "Verse le vin blanc et laisse évaporer.",
      "Ajoute le bouillon chaud louche par louche en remuant régulièrement, en attendant que chaque louche soit absorbée.",
      "Fais revenir les champignons séparément et incorpore-les en fin de cuisson.",
      "Termine avec le parmesan hors du feu pour une texture bien crémeuse."
    ],
    "tip": "Astuce : ajoute le bouillon petit à petit en remuant souvent, c'est ce geste qui crée le crémeux du risotto."
  },
  {
    "id": "wd-lasagnes-maison",
    "name": "Lasagnes maison",
    "cuisine": "monde",
    "difficulty": "difficile",
    "time": 80,
    "servings": 6,
    "ingredients": [
      { "key": "pâtes", "qty": "12 feuilles de lasagne" },
      { "key": "bœuf", "qty": "400 g de bœuf haché" },
      { "key": "tomates", "qty": "400 g de tomates concassées" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "lait", "qty": "40 cl de lait" },
      { "key": "beurre", "qty": "40 g de beurre" },
      { "key": "farine", "qty": "30 g de farine" },
      { "key": "parmesan", "qty": "60 g de parmesan" }
    ],
    "steps": [
      "Fais revenir l'oignon puis le bœuf haché.",
      "Ajoute les tomates et laisse mijoter 20 min pour la sauce bolognaise.",
      "Prépare une béchamel en fondant le beurre, ajoutant la farine puis le lait petit à petit.",
      "Dans un plat, alterne couches de feuilles de lasagne, sauce bolognaise et béchamel.",
      "Termine par une couche de béchamel et de parmesan.",
      "Enfourne à 180°C 35-40 min jusqu'à bien doré."
    ],
    "tip": "Astuce : laisse reposer les lasagnes 10 min à la sortie du four pour qu'elles se tiennent bien à la découpe."
  },
  {
    "id": "wd-pates-pesto-maison",
    "name": "Pâtes au pesto maison",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 20,
    "servings": 3,
    "ingredients": [
      { "key": "pâtes", "qty": "300 g de pâtes" },
      { "key": "basilic", "qty": "1 gros bouquet de basilic" },
      { "key": "parmesan", "qty": "50 g de parmesan" },
      { "key": "huile d'olive", "qty": "8 c. à soupe d'huile d'olive" },
      { "key": "ail", "qty": "1 gousse d'ail" },
      { "key": "pignons de pin", "qty": "30 g de pignons de pin" }
    ],
    "steps": [
      "Fais cuire les pâtes selon le paquet.",
      "Mixe le basilic, l'ail, les pignons et le parmesan avec un filet d'huile d'olive jusqu'à obtenir une pâte lisse.",
      "Ajoute de l'huile petit à petit pour la bonne consistance.",
      "Égoutte les pâtes et mélange-les avec le pesto hors du feu.",
      "Sers aussitôt avec un peu de parmesan en plus."
    ],
    "tip": "Astuce : ajoute un peu d'eau de cuisson des pâtes au pesto, ça l'aide à bien enrober chaque pâte."
  },
  {
    "id": "wd-bruschetta-tomates-basilic",
    "name": "Bruschetta tomates basilic",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 15,
    "servings": 4,
    "ingredients": [
      { "key": "pain", "qty": "1 baguette ou pain de campagne" },
      { "key": "tomates", "qty": "4 tomates" },
      { "key": "basilic", "qty": "quelques feuilles de basilic" },
      { "key": "ail", "qty": "1 gousse d'ail" },
      { "key": "huile d'olive", "qty": "3 c. à soupe d'huile d'olive" }
    ],
    "steps": [
      "Coupe le pain en tranches et fais-les griller ou toaster.",
      "Frotte chaque tranche avec la gousse d'ail coupée en deux.",
      "Coupe les tomates en petits dés et mélange-les avec le basilic ciselé et l'huile d'olive.",
      "Sale, poivre et dépose généreusement sur les tranches de pain grillé juste avant de servir."
    ],
    "tip": "Astuce : prépare la garniture de tomates juste avant de servir pour que le pain reste croustillant."
  },
  {
    "id": "wd-osso-bucco",
    "name": "Osso bucco",
    "cuisine": "monde",
    "difficulty": "difficile",
    "time": 120,
    "servings": 4,
    "ingredients": [
      { "key": "veau", "qty": "4 tranches de jarret de veau" },
      { "key": "carottes", "qty": "2 carottes" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "tomates", "qty": "400 g de tomates concassées" },
      { "key": "vin blanc", "qty": "20 cl de vin blanc" },
      { "key": "bouillon de légumes", "qty": "30 cl de bouillon" },
      { "key": "persil", "qty": "un peu de persil" },
      { "key": "citron", "qty": "zeste d'1 citron" }
    ],
    "steps": [
      "Fais dorer les tranches de veau de chaque côté dans une cocotte, réserve.",
      "Fais revenir l'oignon et les carottes dans la même cocotte.",
      "Déglace au vin blanc et laisse réduire.",
      "Ajoute les tomates et le bouillon, remets la viande.",
      "Couvre et laisse mijoter à feu doux 1h30 à 2h jusqu'à ce que la viande se détache facilement.",
      "Parsème de persil et de zeste de citron avant de servir."
    ],
    "tip": "Astuce : une cuisson longue et douce est la clé pour une viande qui se détache toute seule de l'os."
  },
  {
    "id": "wd-minestrone",
    "name": "Minestrone",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "carottes", "qty": "2 carottes" },
      { "key": "courgette", "qty": "1 courgette" },
      { "key": "haricots rouges", "qty": "200 g de haricots rouges" },
      { "key": "tomates", "qty": "400 g de tomates concassées" },
      { "key": "pâtes", "qty": "100 g de petites pâtes" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "bouillon de légumes", "qty": "1 L de bouillon" }
    ],
    "steps": [
      "Fais revenir l'oignon, les carottes et la courgette coupés en dés.",
      "Ajoute les tomates et le bouillon, porte à ébullition.",
      "Laisse mijoter 15 min.",
      "Ajoute les pâtes et les haricots rouges, poursuis la cuisson 10 min jusqu'à ce que les pâtes soient cuites.",
      "Sale, poivre et sers avec un filet d'huile d'olive et du parmesan."
    ],
    "tip": "Astuce : cette soupe est encore meilleure réchauffée le lendemain, n'hésite pas à en faire une grande quantité."
  },
  {
    "id": "wd-tiramisu",
    "name": "Tiramisu",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 30,
    "servings": 6,
    "ingredients": [
      { "key": "mascarpone", "qty": "250 g de mascarpone" },
      { "key": "œufs", "qty": "3 œufs" },
      { "key": "sucre", "qty": "80 g de sucre" },
      { "key": "biscuits à la cuillère", "qty": "200 g de biscuits à la cuillère" },
      { "key": "café", "qty": "20 cl de café fort refroidi" },
      { "key": "cacao en poudre", "qty": "cacao en poudre pour saupoudrer" }
    ],
    "steps": [
      "Sépare les blancs des jaunes d'œufs.",
      "Fouette les jaunes avec le sucre jusqu'à blanchir, puis incorpore le mascarpone.",
      "Monte les blancs en neige ferme et incorpore-les délicatement à la préparation.",
      "Trempe rapidement chaque biscuit dans le café froid et range-les dans un plat.",
      "Recouvre d'une couche de crème au mascarpone, répète les couches.",
      "Saupoudre de cacao et place au frais au moins 4h avant de servir."
    ],
    "tip": "Astuce : plus le tiramisu repose au frais (une nuit si possible), meilleur il est."
  },
  {
    "id": "wd-paella-poulet-chorizo",
    "name": "Paella au poulet et chorizo",
    "cuisine": "monde",
    "difficulty": "difficile",
    "time": 55,
    "servings": 4,
    "ingredients": [
      { "key": "riz", "qty": "350 g de riz" },
      { "key": "poulet", "qty": "300 g de poulet" },
      { "key": "chorizo", "qty": "150 g de chorizo" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "tomates", "qty": "2 tomates" },
      { "key": "safran", "qty": "quelques filaments de safran" },
      { "key": "bouillon de légumes", "qty": "75 cl de bouillon" },
      { "key": "petits pois", "qty": "100 g de petits pois" }
    ],
    "steps": [
      "Fais dorer le poulet et le chorizo coupés en morceaux dans une grande poêle.",
      "Ajoute le poivron et les tomates, fais revenir 5 min.",
      "Ajoute le riz et remue pour bien l'enrober.",
      "Verse le bouillon chaud infusé au safran.",
      "Laisse cuire sans remuer 18-20 min à feu moyen puis doux, ajoute les petits pois en fin de cuisson.",
      "Laisse reposer 5 min avant de servir."
    ],
    "tip": "Astuce : ne remue plus le riz une fois le bouillon versé, c'est ce qui permet la fameuse croûte dorée au fond."
  },
  {
    "id": "wd-tortilla-espagnole",
    "name": "Tortilla espagnole",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "pommes de terre", "qty": "4 pommes de terre" },
      { "key": "œufs", "qty": "6 œufs" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "huile d'olive", "qty": "10 cl d'huile d'olive" }
    ],
    "steps": [
      "Coupe les pommes de terre et l'oignon en fines tranches.",
      "Fais-les cuire doucement dans l'huile d'olive 20 min jusqu'à tendres sans coloration.",
      "Égoutte l'excès d'huile et mélange aux œufs battus salés.",
      "Verse dans une poêle chaude et fais cuire 5 min à feu doux.",
      "Retourne la tortilla à l'aide d'une assiette et poursuis la cuisson 5 min de l'autre côté."
    ],
    "tip": "Astuce : cuis les pommes de terre doucement et sans les faire dorer, c'est le secret d'une tortilla bien fondante."
  },
  {
    "id": "wd-gaspacho",
    "name": "Gaspacho",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 15,
    "servings": 4,
    "ingredients": [
      { "key": "tomates", "qty": "6 tomates" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "concombre", "qty": "1 concombre" },
      { "key": "ail", "qty": "1 gousse d'ail" },
      { "key": "huile d'olive", "qty": "3 c. à soupe d'huile d'olive" },
      { "key": "vinaigre", "qty": "1 c. à soupe de vinaigre" }
    ],
    "steps": [
      "Coupe grossièrement tous les légumes.",
      "Mixe-les ensemble avec l'ail, l'huile d'olive et le vinaigre jusqu'à obtenir une texture bien lisse.",
      "Passe au tamis si tu veux une texture plus fine.",
      "Assaisonne de sel et poivre.",
      "Laisse refroidir au moins 1h au réfrigérateur avant de servir bien frais."
    ],
    "tip": "Astuce : sers le gaspacho très froid, c'est ce qui en fait tout le rafraîchissement en été."
  },
  {
    "id": "wd-patatas-bravas",
    "name": "Patatas bravas",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 35,
    "servings": 4,
    "ingredients": [
      { "key": "pommes de terre", "qty": "4 pommes de terre" },
      { "key": "tomates", "qty": "400 g de tomates concassées" },
      { "key": "paprika", "qty": "1 c. à café de paprika" },
      { "key": "ail", "qty": "1 gousse d'ail" },
      { "key": "huile neutre", "qty": "huile neutre pour la friture" },
      { "key": "piment", "qty": "1 pincée de piment" }
    ],
    "steps": [
      "Coupe les pommes de terre en cubes et fais-les frire ou dorer au four jusqu'à bien croustillantes.",
      "Pendant ce temps, fais revenir l'ail avec le paprika et le piment.",
      "Ajoute les tomates et laisse mijoter 10 min jusqu'à une sauce épaisse.",
      "Nappe les pommes de terre croustillantes de cette sauce bien chaude avant de servir."
    ],
    "tip": "Astuce : des pommes de terre bien croustillantes à l'extérieur sont essentielles pour ce plat."
  },
  {
    "id": "wd-albondigas",
    "name": "Albóndigas (boulettes en sauce tomate)",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "bœuf", "qty": "400 g de bœuf haché" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "persil", "qty": "un peu de persil" },
      { "key": "tomates", "qty": "400 g de tomates concassées" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "paprika", "qty": "1 c. à café de paprika" }
    ],
    "steps": [
      "Mélange le bœuf haché avec l'ail et le persil hachés, sale et poivre.",
      "Forme des petites boulettes.",
      "Fais-les dorer à la poêle puis réserve.",
      "Fais revenir l'oignon dans la même poêle, ajoute les tomates et le paprika, laisse mijoter 10 min.",
      "Remets les boulettes dans la sauce et laisse mijoter encore 15 min."
    ],
    "tip": "Astuce : ne travaille pas trop la viande en formant les boulettes, elles resteront plus moelleuses."
  },
  {
    "id": "wd-tacos-al-pastor",
    "name": "Tacos al pastor",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "porc", "qty": "500 g de porc émincé" },
      { "key": "ananas", "qty": "100 g d'ananas" },
      { "key": "paprika", "qty": "1 c. à café de paprika" },
      { "key": "piment", "qty": "1 pincée de piment" },
      { "key": "citron vert", "qty": "1 citron vert" },
      { "key": "tortillas", "qty": "8 tortillas" },
      { "key": "coriandre fraîche", "qty": "un peu de coriandre fraîche" },
      { "key": "oignon", "qty": "1/2 oignon" }
    ],
    "steps": [
      "Mélange le porc émincé avec le paprika, le piment et le jus de citron vert, laisse mariner 20 min.",
      "Fais-le dorer à feu vif 8-10 min avec des morceaux d'ananas.",
      "Réchauffe les tortillas.",
      "Garnis-les de viande, d'ananas, d'oignon et de coriandre ciselée.",
      "Arrose d'un filet de citron vert avant de servir."
    ],
    "tip": "Astuce : fais cuire la viande à feu bien vif pour qu'elle dore sans rendre trop de jus."
  },
  {
    "id": "wd-guacamole-maison",
    "name": "Guacamole maison",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 10,
    "servings": 4,
    "ingredients": [
      { "key": "avocat", "qty": "3 avocats" },
      { "key": "citron vert", "qty": "1 citron vert" },
      { "key": "oignon", "qty": "1/2 oignon" },
      { "key": "coriandre fraîche", "qty": "un peu de coriandre fraîche" },
      { "key": "tomates", "qty": "1 tomate" },
      { "key": "piment", "qty": "1 pincée de piment (facultatif)" }
    ],
    "steps": [
      "Écrase la chair des avocats à la fourchette, pas trop finement pour garder du caractère.",
      "Ajoute le jus de citron vert pour éviter l'oxydation.",
      "Mélange avec l'oignon, la tomate et la coriandre finement hachés.",
      "Assaisonne de sel et d'un peu de piment si tu aimes relevé.",
      "Sers immédiatement avec des tortillas ou des chips de maïs."
    ],
    "tip": "Astuce : le jus de citron vert empêche l'avocat de noircir, n'hésite pas à bien en mettre si tu ne sers pas tout de suite."
  },
  {
    "id": "wd-enchiladas-poulet",
    "name": "Enchiladas au poulet",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 45,
    "servings": 4,
    "ingredients": [
      { "key": "poulet", "qty": "300 g de poulet cuit effiloché" },
      { "key": "tortillas", "qty": "8 tortillas" },
      { "key": "tomates", "qty": "400 g de tomates concassées" },
      { "key": "fromage", "qty": "150 g de fromage râpé" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "piment", "qty": "1 pincée de piment" },
      { "key": "cumin", "qty": "1 c. à café de cumin" }
    ],
    "steps": [
      "Prépare une sauce en faisant revenir l'oignon puis en ajoutant les tomates, le cumin et le piment, laisse mijoter 10 min.",
      "Garnis chaque tortilla de poulet effiloché puis roule-la.",
      "Range les rouleaux serrés dans un plat allant au four.",
      "Nappe de sauce tomate et parsème de fromage râpé.",
      "Enfourne à 200°C 15-20 min jusqu'à ce que le fromage soit bien fondu et doré."
    ],
    "tip": "Astuce : range les tortillas bien serrées les unes contre les autres pour qu'elles ne se déroulent pas à la cuisson."
  },
  {
    "id": "wd-quesadillas",
    "name": "Quesadillas",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 15,
    "servings": 2,
    "ingredients": [
      { "key": "tortillas", "qty": "4 tortillas" },
      { "key": "fromage", "qty": "150 g de fromage râpé" },
      { "key": "poulet", "qty": "100 g de poulet cuit (facultatif)" }
    ],
    "steps": [
      "Dépose du fromage râpé (et du poulet si tu en utilises) sur une moitié de chaque tortilla.",
      "Replie l'autre moitié par-dessus.",
      "Fais cuire à la poêle sèche 2-3 min par face jusqu'à ce que le fromage soit fondu et la tortilla dorée.",
      "Coupe en triangles et sers avec de la sauce tomate ou du guacamole."
    ],
    "tip": "Astuce : une poêle à feu moyen laisse le temps au fromage de fondre sans brûler la tortilla."
  },
  {
    "id": "wd-pico-de-gallo",
    "name": "Pico de gallo",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 10,
    "servings": 4,
    "ingredients": [
      { "key": "tomates", "qty": "4 tomates" },
      { "key": "oignon", "qty": "1/2 oignon" },
      { "key": "coriandre fraîche", "qty": "un peu de coriandre fraîche" },
      { "key": "citron vert", "qty": "1 citron vert" },
      { "key": "piment", "qty": "1 pincée de piment (facultatif)" }
    ],
    "steps": [
      "Coupe les tomates et l'oignon en tout petits dés.",
      "Ajoute la coriandre ciselée et le piment finement haché si tu en utilises.",
      "Arrose de jus de citron vert.",
      "Sale et mélange bien.",
      "Laisse reposer 10 min au frais avant de servir."
    ],
    "tip": "Astuce : égoutte un peu les tomates épépinées avant de les couper, ta sauce sera moins liquide."
  },
  {
    "id": "wd-mole-poulet",
    "name": "Mole poblano au poulet",
    "cuisine": "monde",
    "difficulty": "difficile",
    "time": 70,
    "servings": 4,
    "ingredients": [
      { "key": "poulet", "qty": "4 morceaux de poulet" },
      { "key": "tomates", "qty": "3 tomates" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "chocolat", "qty": "30 g de chocolat noir" },
      { "key": "piment", "qty": "1 c. à café de piment" },
      { "key": "cumin", "qty": "1 c. à café de cumin" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "cacahuètes", "qty": "50 g de cacahuètes" }
    ],
    "steps": [
      "Fais dorer le poulet dans une cocotte, réserve.",
      "Fais revenir l'oignon et l'ail.",
      "Mixe les tomates, les cacahuètes, le piment et le cumin ensemble pour former une pâte.",
      "Verse cette pâte dans la cocotte et laisse mijoter 10 min.",
      "Ajoute le chocolat et un peu d'eau, mélange jusqu'à ce qu'il soit fondu dans la sauce.",
      "Remets le poulet et laisse mijoter à couvert 30-40 min jusqu'à bien tendre."
    ],
    "tip": "Astuce : le chocolat n'apporte pas de sucre perceptible, il donne surtout de la profondeur et du corps à la sauce."
  },
  {
    "id": "wd-ceviche-poisson",
    "name": "Ceviche de poisson",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 20,
    "servings": 4,
    "ingredients": [
      { "key": "saumon", "qty": "400 g de poisson blanc très frais ou saumon" },
      { "key": "citron vert", "qty": "4 citrons verts" },
      { "key": "oignon", "qty": "1/2 oignon rouge" },
      { "key": "coriandre fraîche", "qty": "un peu de coriandre fraîche" },
      { "key": "piment", "qty": "1 pincée de piment (facultatif)" }
    ],
    "steps": [
      "Coupe le poisson bien frais en petits dés.",
      "Arrose généreusement de jus de citron vert pour qu'il soit bien recouvert.",
      "Laisse mariner au frais 15-20 min, la chair doit devenir opaque.",
      "Ajoute l'oignon finement émincé, la coriandre ciselée et un peu de piment.",
      "Sale et sers bien frais."
    ],
    "tip": "Astuce : utilise impérativement un poisson très frais, c'est le jus de citron qui va le \"cuire\"."
  },
  {
    "id": "wd-empanadas-argentines",
    "name": "Empanadas argentines",
    "cuisine": "monde",
    "difficulty": "difficile",
    "time": 60,
    "servings": 6,
    "ingredients": [
      { "key": "farine", "qty": "300 g de farine (ou disques de pâte à empanadas tout prêts)" },
      { "key": "bœuf", "qty": "300 g de bœuf haché" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "œufs", "qty": "1 œuf dur (facultatif)" },
      { "key": "olives", "qty": "50 g d'olives" },
      { "key": "paprika", "qty": "1 c. à café de paprika" },
      { "key": "cumin", "qty": "1 c. à café de cumin" }
    ],
    "steps": [
      "Fais revenir l'oignon puis le bœuf haché avec le paprika et le cumin.",
      "Ajoute les olives et l'œuf dur coupé en petits morceaux si tu en utilises.",
      "Laisse refroidir la farce.",
      "Dépose une cuillère de farce sur chaque disque de pâte, replie en demi-lune et scelle les bords.",
      "Enfourne à 200°C 20-25 min jusqu'à bien dorées."
    ],
    "tip": "Astuce : laisse bien refroidir la farce avant de garnir la pâte, sinon elle ramollit trop vite."
  },
  {
    "id": "wd-feijoada-simplifiee",
    "name": "Feijoada simplifiée",
    "cuisine": "monde",
    "difficulty": "difficile",
    "time": 90,
    "servings": 6,
    "ingredients": [
      { "key": "haricots noirs", "qty": "500 g de haricots noirs" },
      { "key": "porc", "qty": "300 g de porc" },
      { "key": "lardons", "qty": "150 g de lardons" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "laurier", "qty": "2 feuilles de laurier" }
    ],
    "steps": [
      "Fais tremper les haricots noirs la veille si tu pars de haricots secs (ou utilise des haricots en boîte pour aller plus vite).",
      "Fais revenir l'oignon, l'ail et les lardons.",
      "Ajoute le porc coupé en morceaux et fais-le dorer.",
      "Ajoute les haricots noirs, le laurier et couvre largement d'eau.",
      "Laisse mijoter à couvert 1h à 1h30 jusqu'à ce que tout soit bien tendre et la sauce épaisse.",
      "Sers avec du riz blanc."
    ],
    "tip": "Astuce : plus ce plat mijote longtemps à feu doux, plus les saveurs se développent."
  },
  {
    "id": "wd-riz-haricots-noirs-bresilien",
    "name": "Riz aux haricots noirs à la brésilienne",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 30,
    "servings": 4,
    "ingredients": [
      { "key": "riz", "qty": "300 g de riz" },
      { "key": "haricots noirs", "qty": "400 g de haricots noirs cuits" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "laurier", "qty": "1 feuille de laurier" }
    ],
    "steps": [
      "Fais revenir l'oignon et l'ail.",
      "Ajoute le riz et remue 1 min.",
      "Verse de l'eau à hauteur et ajoute le laurier, laisse cuire 15 min à couvert.",
      "Dans une autre casserole, réchauffe les haricots noirs avec un peu de leur jus de cuisson.",
      "Sers le riz accompagné des haricots noirs."
    ],
    "tip": "Astuce : ce duo riz-haricots noirs est la base de nombreux repas brésiliens du quotidien, simple et nourrissant."
  },
  {
    "id": "wd-arepas-colombiennes",
    "name": "Arepas colombiennes",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 30,
    "servings": 4,
    "ingredients": [
      { "key": "farine de maïs", "qty": "250 g de farine de maïs précuite" },
      { "key": "fromage", "qty": "100 g de fromage" },
      { "key": "beurre", "qty": "20 g de beurre" }
    ],
    "steps": [
      "Mélange la farine de maïs avec de l'eau tiède, du sel et un peu de beurre jusqu'à obtenir une pâte souple qui ne colle pas.",
      "Incorpore le fromage râpé si tu veux des arepas fourrées.",
      "Forme des petites galettes épaisses.",
      "Fais-les cuire à la poêle 5-6 min par face jusqu'à bien dorées.",
      "Termine éventuellement 5 min au four pour qu'elles soient bien cuites à cœur."
    ],
    "tip": "Astuce : si la pâte colle trop aux mains, mouille-les légèrement d'eau pour façonner les galettes."
  },
  {
    "id": "wd-pierogi-maison",
    "name": "Pierogi maison",
    "cuisine": "monde",
    "difficulty": "difficile",
    "time": 70,
    "servings": 4,
    "ingredients": [
      { "key": "farine", "qty": "400 g de farine" },
      { "key": "pommes de terre", "qty": "3 pommes de terre" },
      { "key": "fromage", "qty": "150 g de fromage blanc ou tome" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "beurre", "qty": "30 g de beurre" },
      { "key": "œufs", "qty": "1 œuf" }
    ],
    "steps": [
      "Prépare une pâte avec la farine, l'œuf, de l'eau tiède et une pincée de sel, pétris jusqu'à souple puis laisse reposer 20 min.",
      "Cuis les pommes de terre à l'eau puis écrase-les avec le fromage pour la farce.",
      "Étale la pâte finement et découpe des cercles.",
      "Dépose un peu de farce au centre de chaque cercle, replie en demi-lune et scelle bien les bords.",
      "Fais cuire les pierogi 3-4 min à l'eau bouillante jusqu'à ce qu'ils remontent à la surface.",
      "Fais-les dorer à la poêle avec de l'oignon fondu dans du beurre."
    ],
    "tip": "Astuce : scelle bien les bords de chaque pierogi, sinon la farce s'échappe à la cuisson dans l'eau."
  },
  {
    "id": "wd-bortsch",
    "name": "Bortsch",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 60,
    "servings": 4,
    "ingredients": [
      { "key": "betterave", "qty": "3 betteraves" },
      { "key": "chou", "qty": "1/4 de chou" },
      { "key": "carottes", "qty": "2 carottes" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "bœuf", "qty": "200 g de bœuf (facultatif)" },
      { "key": "crème fraîche", "qty": "crème fraîche pour servir" }
    ],
    "steps": [
      "Fais revenir l'oignon et les carottes.",
      "Ajoute les betteraves épluchées et coupées en dés, ainsi que le bœuf si tu en utilises.",
      "Couvre largement d'eau et laisse mijoter 30 min.",
      "Ajoute le chou émincé et poursuis la cuisson 15-20 min jusqu'à ce que tous les légumes soient tendres.",
      "Sers bien chaud avec une cuillère de crème fraîche."
    ],
    "tip": "Astuce : cette soupe est encore meilleure le lendemain, les couleurs et les saveurs ont le temps de bien se développer."
  },
  {
    "id": "wd-goulasch-hongrois",
    "name": "Goulasch hongrois",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 90,
    "servings": 4,
    "ingredients": [
      { "key": "bœuf", "qty": "500 g de bœuf à mijoter" },
      { "key": "oignon", "qty": "2 oignons" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "tomates", "qty": "2 tomates" },
      { "key": "paprika", "qty": "2 c. à soupe de paprika" },
      { "key": "pommes de terre", "qty": "2 pommes de terre" }
    ],
    "steps": [
      "Fais dorer le bœuf coupé en cubes dans une cocotte, réserve.",
      "Fais revenir les oignons émincés jusqu'à bien fondants.",
      "Saupoudre de paprika et mélange rapidement pour ne pas le brûler.",
      "Remets la viande, ajoute le poivron et les tomates, couvre d'eau.",
      "Laisse mijoter à couvert 1h.",
      "Ajoute les pommes de terre coupées en morceaux et poursuis la cuisson 20-25 min."
    ],
    "tip": "Astuce : ajoute le paprika hors du feu vif quelques secondes seulement, il brûle et devient amer très rapidement."
  },
  {
    "id": "wd-blinis-russes",
    "name": "Blinis russes",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 25,
    "servings": 4,
    "ingredients": [
      { "key": "farine", "qty": "150 g de farine" },
      { "key": "lait", "qty": "20 cl de lait" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "levure chimique", "qty": "1/2 sachet de levure chimique" },
      { "key": "beurre", "qty": "20 g de beurre" }
    ],
    "steps": [
      "Mélange la farine, la levure et une pincée de sel.",
      "Ajoute les œufs puis le lait petit à petit en fouettant pour une pâte lisse et assez épaisse.",
      "Laisse reposer 15 min.",
      "Fais cuire des petites louches de pâte dans une poêle beurrée, 1-2 min par face jusqu'à dorés.",
      "Sers avec de la crème fraîche, du saumon fumé ou de la confiture."
    ],
    "tip": "Astuce : une pâte à blinis est plus épaisse qu'une pâte à crêpes classique, ça leur donne leur texture moelleuse."
  },
  {
    "id": "wd-curry-legumes-coco",
    "name": "Curry de légumes au lait de coco",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 30,
    "servings": 4,
    "ingredients": [
      { "key": "courgette", "qty": "1 courgette" },
      { "key": "carottes", "qty": "2 carottes" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "lait de coco", "qty": "40 cl de lait de coco" },
      { "key": "curcuma", "qty": "1 c. à café de curcuma" },
      { "key": "cumin", "qty": "1 c. à café de cumin" },
      { "key": "oignon", "qty": "1 oignon" }
    ],
    "steps": [
      "Fais revenir l'oignon puis ajoute les légumes coupés en morceaux.",
      "Fais-les revenir 5 min.",
      "Ajoute les épices et mélange 1 min.",
      "Verse le lait de coco et laisse mijoter 15-20 min jusqu'à ce que les légumes soient tendres.",
      "Sers avec du riz."
    ],
    "tip": "Astuce : coupe les légumes à taille égale pour qu'ils cuisent tous en même temps."
  },
  {
    "id": "wd-buddha-bowl-quinoa",
    "name": "Buddha bowl quinoa et légumes rôtis",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 35,
    "servings": 2,
    "ingredients": [
      { "key": "quinoa", "qty": "150 g de quinoa" },
      { "key": "courge butternut", "qty": "1/2 courge butternut ou patate douce" },
      { "key": "avocat", "qty": "1 avocat" },
      { "key": "pois chiches", "qty": "200 g de pois chiches cuits" },
      { "key": "huile d'olive", "qty": "2 c. à soupe d'huile d'olive" },
      { "key": "citron", "qty": "1 citron" }
    ],
    "steps": [
      "Fais cuire le quinoa selon le paquet.",
      "Coupe la courge ou la patate douce en dés et fais-la rôtir au four 25 min avec un filet d'huile d'olive.",
      "Égoutte et réchauffe les pois chiches, assaisonne-les d'épices si tu veux.",
      "Dispose dans un bol le quinoa, les légumes rôtis, les pois chiches et l'avocat en tranches.",
      "Arrose de jus de citron et d'huile d'olive avant de servir."
    ],
    "tip": "Astuce : varie les légumes rôtis selon la saison, ce plat s'adapte à ce que tu as sous la main."
  },
  {
    "id": "wd-galettes-quinoa",
    "name": "Galettes de quinoa",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 35,
    "servings": 3,
    "ingredients": [
      { "key": "quinoa", "qty": "200 g de quinoa cuit" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "fromage", "qty": "80 g de fromage râpé" },
      { "key": "persil", "qty": "un peu de persil" },
      { "key": "farine", "qty": "2 c. à soupe de farine" }
    ],
    "steps": [
      "Mélange le quinoa cuit et refroidi avec les œufs battus, le fromage râpé et le persil ciselé.",
      "Ajoute la farine pour bien lier la préparation.",
      "Forme des petites galettes avec les mains.",
      "Fais-les dorer à la poêle 3-4 min par face jusqu'à bien fermes et dorées.",
      "Sers avec une salade."
    ],
    "tip": "Astuce : laisse bien refroidir le quinoa avant de former les galettes, la préparation se tient mieux."
  },
  {
    "id": "wd-soupe-courge-butternut",
    "name": "Soupe de courge butternut",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 35,
    "servings": 4,
    "ingredients": [
      { "key": "courge butternut", "qty": "1 courge butternut" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "bouillon de légumes", "qty": "75 cl de bouillon" },
      { "key": "crème fraîche", "qty": "un peu de crème fraîche" },
      { "key": "cumin", "qty": "1 c. à café de cumin" }
    ],
    "steps": [
      "Coupe la courge en gros morceaux après l'avoir épluchée.",
      "Fais revenir l'oignon puis ajoute la courge et les épices.",
      "Verse le bouillon et laisse mijoter 25 min jusqu'à ce que la courge soit bien tendre.",
      "Mixe jusqu'à obtenir une texture bien lisse.",
      "Ajoute une touche de crème fraîche avant de servir."
    ],
    "tip": "Astuce : un trait de crème fraîche juste avant de servir adoucit bien le velouté."
  },
  {
    "id": "wd-burger-haricots-noirs",
    "name": "Burger de haricots noirs",
    "cuisine": "monde",
    "difficulty": "moyen",
    "time": 35,
    "servings": 4,
    "ingredients": [
      { "key": "haricots noirs", "qty": "400 g de haricots noirs cuits" },
      { "key": "oignon", "qty": "1/2 oignon" },
      { "key": "cumin", "qty": "1 c. à café de cumin" },
      { "key": "paprika", "qty": "1 c. à café de paprika" },
      { "key": "farine", "qty": "3 c. à soupe de farine" },
      { "key": "pain à burger", "qty": "4 pains à burger" }
    ],
    "steps": [
      "Écrase les haricots noirs à la fourchette en laissant un peu de texture.",
      "Ajoute l'oignon finement haché, les épices et la farine pour bien lier.",
      "Forme des steaks et laisse reposer 10 min au frais.",
      "Fais-les dorer à la poêle 4-5 min par face jusqu'à bien fermes.",
      "Sers dans un pain à burger avec tes garnitures préférées."
    ],
    "tip": "Astuce : laisse bien reposer les steaks avant cuisson, ça évite qu'ils ne se délitent dans la poêle."
  },
  {
    "id": "wd-salade-lentilles-tiede",
    "name": "Salade de lentilles tiède",
    "cuisine": "monde",
    "difficulty": "facile",
    "time": 30,
    "servings": 4,
    "ingredients": [
      { "key": "lentilles", "qty": "250 g de lentilles vertes" },
      { "key": "carottes", "qty": "2 carottes" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "vinaigre", "qty": "2 c. à soupe de vinaigre" },
      { "key": "huile d'olive", "qty": "3 c. à soupe d'huile d'olive" },
      { "key": "persil", "qty": "un peu de persil" }
    ],
    "steps": [
      "Fais cuire les lentilles dans l'eau avec les carottes coupées en dés, environ 20 min jusqu'à tendres mais encore fermes.",
      "Égoutte et laisse tiédir.",
      "Prépare une vinaigrette avec l'huile d'olive, le vinaigre, sel et poivre.",
      "Mélange les lentilles tièdes avec l'oignon finement émincé, le persil et la vinaigrette.",
      "Sers tiède ou froid."
    ],
    "tip": "Astuce : assaisonne les lentilles pendant qu'elles sont encore tièdes, elles absorbent beaucoup mieux la vinaigrette."
  }
];
