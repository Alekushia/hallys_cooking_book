// Recettes africaine — générées/complétées pour Hally's Cooking Book
const RECIPES_AFRICAINE = [
  {
    "id": "mafe",
    "name": "Mafé (ragoût à la pâte d'arachide)",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 60,
    "servings": 4,
    "ingredients": [
      {"key": "bœuf", "qty": "500 g de bœuf à mijoter"},
      {"key": "cacahuètes", "qty": "200 g de pâte d'arachide"},
      {"key": "tomates", "qty": "3 tomates (ou 400g concassées)"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "patate douce", "qty": "2 patates douces"},
      {"key": "carottes", "qty": "2 carottes"},
      {"key": "ail", "qty": "2 gousses d'ail"}
    ],
    "steps": [
      "Fais dorer la viande dans une cocotte avec l'oignon et l'ail.",
      "Ajoute les tomates et laisse mijoter 10 min.",
      "Délaye la pâte d'arachide avec un peu d'eau chaude, puis ajoute-la dans la cocotte.",
      "Ajoute les carottes et patates douces coupées en morceaux, couvre d'eau.",
      "Laisse mijoter 40 min à feu doux jusqu'à ce que la viande et les légumes soient fondants."
    ],
    "tip": "Astuce : un plat riche et réconfortant, sers avec du riz blanc pour bien profiter de la sauce."
  },
  {
    "id": "tajine-poulet-citron",
    "name": "Tajine de poulet aux citrons confits",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 55,
    "servings": 4,
    "ingredients": [
      {"key": "poulet", "qty": "4 morceaux de poulet"},
      {"key": "citron confit", "qty": "2 citrons confits"},
      {"key": "oignon", "qty": "2 oignons"},
      {"key": "ail", "qty": "2 gousses d'ail"},
      {"key": "curcuma", "qty": "1 c. à café de curcuma"},
      {"key": "gingembre", "qty": "1 c. à café de gingembre en poudre"}
    ],
    "steps": [
      "Fais dorer les morceaux de poulet dans un peu d'huile.",
      "Ajoute les oignons émincés, l'ail, le curcuma et le gingembre.",
      "Couvre à moitié d'eau, laisse mijoter à couvert 30 min.",
      "Ajoute les citrons confits coupés en quartiers.",
      "Laisse mijoter encore 10-15 min jusqu'à ce que la sauce ait réduit."
    ],
    "tip": "Si tu n'as pas de vrai tajine en terre cuite, une cocotte à fond épais fonctionne très bien aussi."
  },
  {
    "id": "poulet-yassa",
    "name": "Poulet yassa",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 50,
    "servings": 4,
    "ingredients": [
      {"key": "poulet", "qty": "4 morceaux de poulet"},
      {"key": "oignon", "qty": "4 oignons"},
      {"key": "citron", "qty": "3 citrons"},
      {"key": "moutarde", "qty": "1 c. à soupe de moutarde"},
      {"key": "ail", "qty": "2 gousses d'ail"}
    ],
    "steps": [
      "Mélange le jus de citron, la moutarde, l'ail et un peu de sel : fais-y mariner le poulet au moins 1h.",
      "Fais griller ou dorer le poulet à la poêle quelques minutes, réserve.",
      "Fais revenir les oignons émincés dans la même poêle jusqu'à ce qu'ils soient bien fondants et dorés.",
      "Ajoute la marinade restante et un peu d'eau, laisse réduire 10 min.",
      "Remets le poulet dans la sauce aux oignons et laisse mijoter 15 min."
    ],
    "tip": "Plus la marinade est longue, plus le poulet sera parfumé : idéalement, prépare-la la veille."
  },
  {
    "id": "couscous-legumes",
    "name": "Couscous aux légumes",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 45,
    "servings": 4,
    "ingredients": [
      {"key": "couscous", "qty": "300 g de semoule de couscous"},
      {"key": "carottes", "qty": "2 carottes"},
      {"key": "courgette", "qty": "1 courgette"},
      {"key": "pois chiches", "qty": "200 g de pois chiches"},
      {"key": "tomates", "qty": "2 tomates"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "cumin", "qty": "1 c. à café de cumin"}
    ],
    "steps": [
      "Fais revenir l'oignon, ajoute les légumes coupés en morceaux et le cumin.",
      "Couvre d'eau et laisse mijoter 25-30 min jusqu'à ce que les légumes soient tendres.",
      "Ajoute les pois chiches en fin de cuisson pour les réchauffer.",
      "Pendant ce temps, prépare la semoule selon les instructions du paquet (eau chaude + un peu d'huile).",
      "Sers la semoule avec les légumes et un peu de bouillon de cuisson par-dessus."
    ],
    "tip": "N'hésite pas à varier les légumes selon ce que tu as : c'est un plat très adaptable."
  },
  {
    "id": "chakchouka",
    "name": "Chakchouka (œufs aux poivrons et tomates)",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 30,
    "servings": 2,
    "ingredients": [
      {"key": "poivron", "qty": "2 poivrons"},
      {"key": "tomates", "qty": "4 tomates (ou 400g concassées)"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "ail", "qty": "2 gousses d'ail"},
      {"key": "œufs", "qty": "4 œufs"},
      {"key": "cumin", "qty": "1 c. à café de cumin"},
      {"key": "paprika", "qty": "1 c. à café de paprika"}
    ],
    "steps": [
      "Fais revenir l'oignon et l'ail dans un peu d'huile.",
      "Ajoute les poivrons coupés en lanières, fais revenir 5 min.",
      "Ajoute les tomates, le cumin et le paprika, laisse mijoter 15 min jusqu'à obtenir une sauce épaisse.",
      "Creuse des petits puits dans la sauce et casse un œuf dans chacun.",
      "Couvre et laisse cuire 5-8 min jusqu'à ce que les blancs soient cuits mais les jaunes encore coulants."
    ],
    "tip": "Un plat tout-en-un parfait pour un brunch ou un dîner léger, et très facile à adapter pour deux ou six personnes."
  },
  {
    "id": "af-thieboudienne",
    "name": "Thiéboudienne (riz au poisson sénégalais)",
    "cuisine": "africaine",
    "difficulty": "difficile",
    "time": 90,
    "servings": 6,
    "ingredients": [
      {"key": "poisson blanc", "qty": "1 kg de darnes de poisson blanc"},
      {"key": "riz", "qty": "500 g de riz cassé (ou riz long)"},
      {"key": "tomates", "qty": "3 tomates + 2 c. à soupe de concentré"},
      {"key": "oignon", "qty": "2 oignons"},
      {"key": "ail", "qty": "3 gousses d'ail"},
      {"key": "carottes", "qty": "2 carottes"},
      {"key": "chou", "qty": "1/4 de chou"},
      {"key": "gombo", "qty": "8 gombos"},
      {"key": "piment", "qty": "1 piment"},
      {"key": "persil", "qty": "un bouquet de persil"},
      {"key": "huile neutre", "qty": "4 c. à soupe d'huile"}
    ],
    "steps": [
      "Farcis le poisson d'un mélange d'ail, de persil et de piment pilés, puis fais-le dorer dans l'huile. Réserve.",
      "Dans la même cocotte, fais revenir l'oignon, ajoute le concentré de tomates et les tomates fraîches.",
      "Couvre largement d'eau, ajoute les légumes (carottes, chou, gombo) et laisse mijoter 25 min.",
      "Retire les légumes et le poisson, réserve-les au chaud.",
      "Fais cuire le riz directement dans ce bouillon parfumé jusqu'à ce qu'il soit tendre.",
      "Dresse le riz avec le poisson et les légumes par-dessus."
    ],
    "tip": "Astuce : prépare la farce la veille, ça permet aux saveurs de bien infuser le poisson."
  },
  {
    "id": "af-jollof-rice",
    "name": "Riz jollof",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 50,
    "servings": 4,
    "ingredients": [
      {"key": "riz", "qty": "400 g de riz long"},
      {"key": "tomates", "qty": "400 g de tomates concassées"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "ail", "qty": "2 gousses d'ail"},
      {"key": "poivron", "qty": "1 poivron rouge"},
      {"key": "piment", "qty": "1 piment"},
      {"key": "paprika", "qty": "1 c. à café de paprika"},
      {"key": "bouillon de poulet", "qty": "50 cl de bouillon de poulet"}
    ],
    "steps": [
      "Mixe l'oignon, le poivron, l'ail et le piment avec un peu d'eau pour obtenir une base liquide.",
      "Fais revenir cette base dans l'huile avec les tomates concassées et le paprika, 10 min.",
      "Ajoute le riz et mélange pour bien l'enrober de sauce.",
      "Verse le bouillon chaud, couvre et laisse cuire à feu doux 25-30 min sans trop remuer.",
      "Laisse reposer 5 min à couvert avant de servir."
    ],
    "tip": "Astuce : ne soulève pas le couvercle trop souvent, le riz cuit mieux à la vapeur sans être dérangé."
  },
  {
    "id": "af-attieke-poisson",
    "name": "Attiéké au poisson grillé",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 40,
    "servings": 4,
    "ingredients": [
      {"key": "poisson blanc", "qty": "4 filets de poisson blanc"},
      {"key": "attiéké", "qty": "300 g d'attiéké (semoule de manioc)"},
      {"key": "citron", "qty": "1 citron"},
      {"key": "ail", "qty": "2 gousses d'ail"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "tomates", "qty": "2 tomates"},
      {"key": "piment", "qty": "1 piment"},
      {"key": "huile d'olive", "qty": "2 c. à soupe d'huile"}
    ],
    "steps": [
      "Marine le poisson avec le jus de citron, l'ail écrasé et un peu de sel, 20 min.",
      "Fais griller le poisson au four ou à la poêle jusqu'à ce qu'il soit bien doré.",
      "Prépare une sauce rapide en mélangeant oignon, tomates et piment finement coupés avec l'huile.",
      "Réhydrate l'attiéké à la vapeur ou selon les instructions du paquet.",
      "Sers le poisson sur l'attiéké avec la sauce par-dessus."
    ],
    "tip": "Astuce : si tu ne trouves pas d'attiéké, du couscous ou du riz blanc font aussi très bien l'affaire."
  },
  {
    "id": "af-alloco",
    "name": "Alloco (bananes plantain frites, sauce tomate pimentée)",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 20,
    "servings": 3,
    "ingredients": [
      {"key": "bananes plantain", "qty": "3 bananes plantain bien mûres"},
      {"key": "huile neutre", "qty": "huile pour friture"},
      {"key": "tomates", "qty": "2 tomates"},
      {"key": "oignon", "qty": "1/2 oignon"},
      {"key": "piment", "qty": "1 piment"},
      {"key": "ail", "qty": "1 gousse d'ail"}
    ],
    "steps": [
      "Épluche les bananes plantain et coupe-les en biais.",
      "Fais-les frire dans l'huile chaude jusqu'à ce qu'elles soient bien dorées, puis égoutte sur papier absorbant.",
      "Pendant ce temps, mixe tomates, oignon, piment et ail pour la sauce.",
      "Fais chauffer cette sauce 5 min à la poêle.",
      "Sers les bananes plantain chaudes avec la sauce à côté."
    ],
    "tip": "Astuce : choisis des plantains bien noirs et mûrs, ils seront plus sucrés et plus faciles à frire."
  },
  {
    "id": "af-sauce-graine",
    "name": "Sauce graine (ragoût à la noix de palme)",
    "cuisine": "africaine",
    "difficulty": "difficile",
    "time": 90,
    "servings": 6,
    "ingredients": [
      {"key": "bœuf", "qty": "500 g de bœuf à mijoter"},
      {"key": "huile de palme", "qty": "30 cl de crème ou huile de palme"},
      {"key": "tomates", "qty": "3 tomates"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "ail", "qty": "2 gousses d'ail"},
      {"key": "piment", "qty": "1 piment"},
      {"key": "aubergine", "qty": "1 aubergine africaine (ou aubergine classique)"}
    ],
    "steps": [
      "Fais dorer la viande avec l'oignon et l'ail dans une grande cocotte.",
      "Ajoute les tomates et laisse mijoter 10 min.",
      "Verse la crème de palme et un peu d'eau, mélange bien.",
      "Ajoute l'aubergine coupée en morceaux et le piment entier.",
      "Laisse mijoter à feu doux 1h à 1h15 en remuant de temps en temps, jusqu'à ce que la sauce ait épaissi.",
      "Sers avec du riz blanc ou de l'attiéké."
    ],
    "tip": "Astuce : laisse mijoter longtemps et à feu doux, c'est ce qui développe tout le goût de cette sauce."
  },
  {
    "id": "af-akara",
    "name": "Akara (beignets de pois à vache)",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 40,
    "servings": 4,
    "ingredients": [
      {"key": "pois à vache", "qty": "250 g de pois à vache (niébé) trempés la veille"},
      {"key": "oignon", "qty": "1/2 oignon"},
      {"key": "piment", "qty": "1 piment"},
      {"key": "sel", "qty": "sel"},
      {"key": "huile neutre", "qty": "huile pour friture"}
    ],
    "steps": [
      "Égoutte les pois à vache trempés et frotte-les entre tes mains pour retirer les peaux.",
      "Mixe les pois avec l'oignon et le piment jusqu'à obtenir une pâte épaisse et aérée.",
      "Sale et fouette un peu la pâte pour l'alléger.",
      "Forme des petites boulettes et fais-les frire dans l'huile chaude jusqu'à ce qu'elles soient dorées.",
      "Égoutte sur du papier absorbant avant de servir."
    ],
    "tip": "Astuce : bien retirer les peaux des pois donne des beignets plus légers et aérés."
  },
  {
    "id": "af-suya",
    "name": "Suya (brochettes de bœuf épicées)",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 25,
    "servings": 4,
    "ingredients": [
      {"key": "bœuf", "qty": "500 g de bœuf tendre coupé en lamelles"},
      {"key": "cacahuètes", "qty": "3 c. à soupe de cacahuètes moulues"},
      {"key": "paprika", "qty": "1 c. à café de paprika"},
      {"key": "piment", "qty": "1 c. à café de piment en poudre"},
      {"key": "gingembre", "qty": "1 c. à café de gingembre en poudre"},
      {"key": "huile neutre", "qty": "2 c. à soupe d'huile"}
    ],
    "steps": [
      "Mélange les cacahuètes moulues avec le paprika, le piment et le gingembre.",
      "Enrobe la viande d'huile puis de ce mélange d'épices.",
      "Enfile la viande sur des brochettes.",
      "Fais griller au barbecue ou à la poêle bien chaude quelques minutes de chaque côté.",
      "Sers immédiatement avec des oignons crus."
    ],
    "tip": "Astuce : les cacahuètes moulues forment une croûte croustillante, ne les remplace pas par de la pâte d'arachide liquide."
  },
  {
    "id": "af-fufu-sauce-arachide",
    "name": "Fufu et sauce arachide",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 50,
    "servings": 4,
    "ingredients": [
      {"key": "igname", "qty": "600 g d'igname ou de patate douce"},
      {"key": "cacahuètes", "qty": "150 g de pâte d'arachide"},
      {"key": "tomates", "qty": "2 tomates"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "piment", "qty": "1 piment"},
      {"key": "poulet", "qty": "300 g de poulet"}
    ],
    "steps": [
      "Fais cuire l'igname à l'eau jusqu'à ce qu'elle soit bien tendre.",
      "Écrase et pile l'igname jusqu'à obtenir une boule lisse et élastique : c'est le fufu.",
      "Pendant ce temps, fais dorer le poulet avec l'oignon et le piment.",
      "Ajoute les tomates et la pâte d'arachide délayée dans un peu d'eau.",
      "Laisse mijoter 20 min, puis sers la sauce avec des boules de fufu."
    ],
    "tip": "Astuce : mouille-toi les mains pour façonner le fufu, la pâte est très collante."
  },
  {
    "id": "af-moin-moin",
    "name": "Moin moin (gâteau de haricots à la vapeur)",
    "cuisine": "africaine",
    "difficulty": "difficile",
    "time": 70,
    "servings": 6,
    "ingredients": [
      {"key": "pois à vache", "qty": "300 g de pois à vache trempés et épluchés"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "poivron", "qty": "1 poivron rouge"},
      {"key": "huile de palme", "qty": "4 c. à soupe d'huile de palme"},
      {"key": "œufs", "qty": "2 œufs durs (facultatif)"},
      {"key": "piment", "qty": "1 piment"}
    ],
    "steps": [
      "Mixe les pois à vache égouttés avec l'oignon, le poivron et le piment jusqu'à obtenir une pâte lisse.",
      "Incorpore l'huile de palme et un peu d'eau pour assouplir la pâte.",
      "Verse la préparation dans des petits ramequins ou moules, ajoute un morceau d'œuf dur si tu en utilises.",
      "Couvre et fais cuire à la vapeur 40-45 min jusqu'à ce que le gâteau soit ferme.",
      "Laisse tiédir avant de démouler."
    ],
    "tip": "Astuce : vérifie la cuisson avec un couteau, il doit ressortir propre comme pour un gâteau classique."
  },
  {
    "id": "af-riz-gras-senegalais",
    "name": "Riz gras sénégalais",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 55,
    "servings": 5,
    "ingredients": [
      {"key": "riz", "qty": "400 g de riz"},
      {"key": "bœuf", "qty": "400 g de bœuf (ou poulet)"},
      {"key": "tomates", "qty": "3 tomates + concentré"},
      {"key": "oignon", "qty": "2 oignons"},
      {"key": "ail", "qty": "2 gousses d'ail"},
      {"key": "carottes", "qty": "2 carottes"},
      {"key": "chou", "qty": "1/4 de chou"},
      {"key": "huile neutre", "qty": "3 c. à soupe d'huile"}
    ],
    "steps": [
      "Fais dorer la viande avec l'oignon et l'ail dans l'huile.",
      "Ajoute le concentré et les tomates, laisse mijoter 10 min.",
      "Couvre largement d'eau, ajoute les carottes et le chou, laisse mijoter 25 min.",
      "Retire la viande et les légumes, garde le bouillon.",
      "Fais cuire le riz dans ce bouillon jusqu'à absorption complète.",
      "Sers le riz avec la viande et les légumes par-dessus."
    ],
    "tip": "Astuce : goûte et resale le bouillon avant d'y cuire le riz, c'est lui qui donne tout le goût au plat."
  },
  {
    "id": "af-fataya",
    "name": "Fataya (chaussons frits à la viande)",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 45,
    "servings": 4,
    "ingredients": [
      {"key": "farine", "qty": "300 g de farine"},
      {"key": "bœuf", "qty": "250 g de bœuf haché"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "piment", "qty": "1 piment"},
      {"key": "huile neutre", "qty": "huile pour friture"}
    ],
    "steps": [
      "Prépare une pâte avec la farine, de l'eau tiède, du sel et un peu d'huile. Laisse reposer 20 min.",
      "Fais revenir le bœuf haché avec l'oignon et le piment, assaisonne bien.",
      "Étale la pâte et découpe des cercles.",
      "Dépose une cuillère de farce sur chaque cercle, replie en chausson et scelle les bords.",
      "Fais frire les chaussons dans l'huile chaude jusqu'à ce qu'ils soient bien dorés."
    ],
    "tip": "Astuce : scelle bien les bords avec un peu d'eau pour que la farce ne s'échappe pas à la friture."
  },
  {
    "id": "af-bissap",
    "name": "Bissap glacé (boisson à l'hibiscus)",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 15,
    "servings": 4,
    "ingredients": [
      {"key": "fleurs d'hibiscus", "qty": "50 g de fleurs d'hibiscus séchées"},
      {"key": "sucre", "qty": "100 g de sucre"},
      {"key": "menthe fraîche", "qty": "quelques feuilles de menthe"}
    ],
    "steps": [
      "Porte 1 L d'eau à ébullition.",
      "Ajoute les fleurs d'hibiscus et laisse infuser 10 min hors du feu.",
      "Filtre l'infusion et ajoute le sucre pendant qu'elle est encore chaude pour bien le dissoudre.",
      "Laisse refroidir puis réfrigère.",
      "Sers bien frais avec quelques feuilles de menthe."
    ],
    "tip": "Astuce : ajuste la quantité de sucre à ton goût, cette boisson est naturellement assez acidulée."
  },
  {
    "id": "af-poulet-braise",
    "name": "Poulet braisé à l'africaine",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 40,
    "servings": 4,
    "ingredients": [
      {"key": "poulet", "qty": "4 morceaux de poulet"},
      {"key": "ail", "qty": "3 gousses d'ail"},
      {"key": "gingembre", "qty": "1 c. à café de gingembre"},
      {"key": "paprika", "qty": "1 c. à café de paprika"},
      {"key": "citron", "qty": "1 citron"},
      {"key": "huile neutre", "qty": "2 c. à soupe d'huile"}
    ],
    "steps": [
      "Mélange ail écrasé, gingembre, paprika, jus de citron, sel et huile.",
      "Enrobe bien le poulet de cette marinade, laisse reposer 20 min si possible.",
      "Fais dorer le poulet à la poêle ou au four 25-30 min en retournant à mi-cuisson.",
      "Vérifie que le jus qui s'écoule est clair avant de servir."
    ],
    "tip": "Astuce : plus tu laisses mariner le poulet, plus il sera parfumé en profondeur."
  },
  {
    "id": "af-kelewele",
    "name": "Kelewele (bananes plantain épicées)",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 20,
    "servings": 3,
    "ingredients": [
      {"key": "bananes plantain", "qty": "3 bananes plantain mûres"},
      {"key": "gingembre", "qty": "1 c. à café de gingembre râpé"},
      {"key": "piment", "qty": "1/2 c. à café de piment en poudre"},
      {"key": "huile neutre", "qty": "huile pour friture"}
    ],
    "steps": [
      "Coupe les bananes plantain en dés.",
      "Mélange-les avec le gingembre râpé, le piment et une pincée de sel.",
      "Laisse mariner 10 min.",
      "Fais frire les dés dans l'huile chaude jusqu'à ce qu'ils soient bien dorés.",
      "Égoutte et sers aussitôt."
    ],
    "tip": "Astuce : coupe les dés de taille régulière pour une cuisson uniforme."
  },
  {
    "id": "af-egusi",
    "name": "Soupe egusi",
    "cuisine": "africaine",
    "difficulty": "difficile",
    "time": 70,
    "servings": 5,
    "ingredients": [
      {"key": "graines de courge moulues", "qty": "200 g de graines de courge moulues (egusi)"},
      {"key": "huile de palme", "qty": "4 c. à soupe d'huile de palme"},
      {"key": "épinards", "qty": "200 g d'épinards"},
      {"key": "poisson fumé", "qty": "150 g de poisson fumé"},
      {"key": "bœuf", "qty": "200 g de bœuf"},
      {"key": "piment", "qty": "1 piment"},
      {"key": "oignon", "qty": "1 oignon"}
    ],
    "steps": [
      "Fais revenir l'oignon et le piment dans l'huile de palme.",
      "Ajoute le bœuf et fais-le dorer.",
      "Ajoute un peu d'eau et laisse mijoter 15 min.",
      "Mélange les graines de courge moulues avec un peu d'eau pour former une pâte, ajoute-la dans la marmite par petites boules.",
      "Ajoute le poisson fumé émietté et laisse mijoter 20 min.",
      "Termine par les épinards et laisse cuire 5 min de plus."
    ],
    "tip": "Astuce : ajoute les graines de courge en petites boules plutôt qu'en une seule fois, ça épaissit mieux la soupe."
  },
  {
    "id": "af-mafe-poulet",
    "name": "Mafé au poulet",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 45,
    "servings": 4,
    "ingredients": [
      {"key": "poulet", "qty": "4 morceaux de poulet"},
      {"key": "cacahuètes", "qty": "150 g de pâte d'arachide"},
      {"key": "tomates", "qty": "2 tomates"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "patate douce", "qty": "1 patate douce"},
      {"key": "ail", "qty": "2 gousses d'ail"}
    ],
    "steps": [
      "Fais dorer le poulet avec l'oignon et l'ail.",
      "Ajoute les tomates, laisse mijoter 10 min.",
      "Délaye la pâte d'arachide dans un peu d'eau chaude et ajoute-la à la cocotte.",
      "Ajoute la patate douce en morceaux et couvre d'eau.",
      "Laisse mijoter 25 min jusqu'à ce que la sauce ait épaissi et le poulet soit tendre."
    ],
    "tip": "Astuce : version plus rapide que le mafé au bœuf, idéale pour un soir de semaine."
  },
  {
    "id": "af-riz-gras-legumes",
    "name": "Riz au gras aux légumes",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 35,
    "servings": 4,
    "ingredients": [
      {"key": "riz", "qty": "300 g de riz"},
      {"key": "tomates", "qty": "2 tomates"},
      {"key": "carottes", "qty": "1 carotte"},
      {"key": "chou", "qty": "1/4 de chou"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "huile neutre", "qty": "2 c. à soupe d'huile"},
      {"key": "bouillon de légumes", "qty": "60 cl de bouillon de légumes"}
    ],
    "steps": [
      "Fais revenir l'oignon dans l'huile, ajoute les tomates concassées.",
      "Ajoute les carottes et le chou coupés en petits morceaux.",
      "Ajoute le riz et mélange bien pour l'enrober.",
      "Verse le bouillon chaud, couvre et laisse cuire 20 min à feu doux.",
      "Laisse reposer 5 min avant de servir."
    ],
    "tip": "Astuce : un bon moyen d'utiliser les légumes qu'il te reste au frigo."
  },
  {
    "id": "af-couscous-agneau-7-legumes",
    "name": "Couscous royal à l'agneau et aux sept légumes",
    "cuisine": "africaine",
    "difficulty": "difficile",
    "time": 100,
    "servings": 6,
    "ingredients": [
      {"key": "couscous", "qty": "400 g de semoule de couscous"},
      {"key": "agneau", "qty": "600 g d'agneau à mijoter"},
      {"key": "carottes", "qty": "2 carottes"},
      {"key": "navets", "qty": "2 navets"},
      {"key": "courgette", "qty": "2 courgettes"},
      {"key": "pois chiches", "qty": "200 g de pois chiches"},
      {"key": "chou", "qty": "1/4 de chou"},
      {"key": "tomates", "qty": "2 tomates"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "cannelle", "qty": "1 bâton de cannelle"}
    ],
    "steps": [
      "Fais dorer l'agneau avec l'oignon dans une grande cocotte.",
      "Ajoute les tomates, la cannelle, sale et poivre, couvre d'eau et laisse mijoter 40 min.",
      "Ajoute les carottes et navets, poursuis la cuisson 15 min.",
      "Ajoute le chou, la courgette et les pois chiches, laisse mijoter encore 20 min.",
      "Pendant ce temps, prépare la semoule selon les instructions du paquet.",
      "Sers la semoule avec la viande, les légumes et un peu de bouillon."
    ],
    "tip": "Astuce : ajoute les légumes progressivement selon leur temps de cuisson pour qu'ils soient tous tendres en même temps."
  },
  {
    "id": "af-pastilla-poulet",
    "name": "Pastilla au poulet",
    "cuisine": "africaine",
    "difficulty": "difficile",
    "time": 90,
    "servings": 6,
    "ingredients": [
      {"key": "poulet", "qty": "500 g de blanc de poulet"},
      {"key": "pâte filo", "qty": "8 feuilles de pâte filo (ou warka)"},
      {"key": "amandes", "qty": "100 g d'amandes"},
      {"key": "œufs", "qty": "3 œufs"},
      {"key": "cannelle", "qty": "1 c. à café de cannelle"},
      {"key": "sucre", "qty": "2 c. à soupe de sucre"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "persil", "qty": "un peu de persil"}
    ],
    "steps": [
      "Fais cuire le poulet avec l'oignon, le persil et les épices dans un peu d'eau, puis effiloche-le.",
      "Fais réduire le jus de cuisson avec les œufs battus pour obtenir une sorte d'omelette crémeuse.",
      "Fais griller les amandes et concasse-les avec le sucre et la cannelle.",
      "Superpose les feuilles de pâte filo beurrées dans un moule, en gardant de quoi refermer le dessus.",
      "Garnis de poulet, de l'omelette crémeuse puis des amandes sucrées, puis replie les feuilles.",
      "Fais dorer au four 20-25 min jusqu'à ce que la pâte soit bien croustillante."
    ],
    "tip": "Astuce : le mélange sucré-salé est la signature de ce plat, ne saute pas les amandes au sucre."
  },
  {
    "id": "af-harira",
    "name": "Harira (soupe marocaine)",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 60,
    "servings": 6,
    "ingredients": [
      {"key": "lentilles", "qty": "100 g de lentilles"},
      {"key": "pois chiches", "qty": "100 g de pois chiches"},
      {"key": "tomates", "qty": "400 g de tomates concassées"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "céleri", "qty": "2 branches de céleri"},
      {"key": "persil", "qty": "un bouquet de persil"},
      {"key": "coriandre fraîche", "qty": "un bouquet de coriandre fraîche"},
      {"key": "cannelle", "qty": "1/2 c. à café de cannelle"},
      {"key": "farine", "qty": "2 c. à soupe de farine"}
    ],
    "steps": [
      "Fais revenir l'oignon et le céleri, ajoute les tomates et les épices.",
      "Ajoute les lentilles, les pois chiches et beaucoup d'eau, laisse mijoter 35-40 min.",
      "Ajoute les herbes fraîches hachées.",
      "Délaye la farine dans un peu d'eau froide et verse-la dans la soupe en remuant pour l'épaissir légèrement.",
      "Laisse encore mijoter 5 min avant de servir bien chaud."
    ],
    "tip": "Astuce : cette soupe est encore meilleure le lendemain, les saveurs ont le temps de bien se mélanger."
  },
  {
    "id": "af-brick-oeuf",
    "name": "Brick à l'œuf tunisienne",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 20,
    "servings": 2,
    "ingredients": [
      {"key": "feuilles de brick", "qty": "2 feuilles de brick"},
      {"key": "œufs", "qty": "2 œufs"},
      {"key": "thon", "qty": "1 petite boîte de thon"},
      {"key": "persil", "qty": "un peu de persil haché"},
      {"key": "huile neutre", "qty": "huile pour friture"}
    ],
    "steps": [
      "Dépose un peu de thon émietté et de persil au centre d'une feuille de brick.",
      "Creuse un petit puits au centre et casse-y un œuf.",
      "Replie la feuille en triangle rapidement sans casser le jaune.",
      "Fais frire des deux côtés dans l'huile chaude jusqu'à ce que la feuille soit bien dorée.",
      "Sers immédiatement avec un quartier de citron."
    ],
    "tip": "Astuce : travaille vite une fois l'œuf cassé pour que la feuille ne s'imbibe pas trop."
  },
  {
    "id": "af-tajine-kefta-oeufs",
    "name": "Tajine de kefta aux œufs",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 40,
    "servings": 4,
    "ingredients": [
      {"key": "bœuf", "qty": "400 g de bœuf haché"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "persil", "qty": "un bouquet de persil"},
      {"key": "cumin", "qty": "1 c. à café de cumin"},
      {"key": "paprika", "qty": "1 c. à café de paprika"},
      {"key": "tomates", "qty": "400 g de tomates concassées"},
      {"key": "œufs", "qty": "4 œufs"}
    ],
    "steps": [
      "Mélange le bœuf haché avec la moitié de l'oignon, le persil, le cumin et le paprika, forme des petites boulettes.",
      "Fais revenir le reste de l'oignon puis ajoute les tomates concassées, laisse mijoter 10 min.",
      "Dépose les boulettes dans la sauce et laisse cuire 15 min à couvert.",
      "Creuse des puits dans la sauce et casse-y les œufs.",
      "Couvre et laisse cuire encore 5-6 min jusqu'à ce que les œufs soient pris."
    ],
    "tip": "Astuce : ne mélange pas trop la viande hachée pour garder des boulettes moelleuses."
  },
  {
    "id": "af-tajine-agneau-pruneaux",
    "name": "Tajine d'agneau aux pruneaux et amandes",
    "cuisine": "africaine",
    "difficulty": "difficile",
    "time": 100,
    "servings": 6,
    "ingredients": [
      {"key": "agneau", "qty": "800 g d'agneau à mijoter"},
      {"key": "pruneaux", "qty": "200 g de pruneaux"},
      {"key": "amandes", "qty": "80 g d'amandes"},
      {"key": "oignon", "qty": "2 oignons"},
      {"key": "cannelle", "qty": "1 bâton de cannelle"},
      {"key": "miel", "qty": "2 c. à soupe de miel"},
      {"key": "gingembre", "qty": "1 c. à café de gingembre en poudre"}
    ],
    "steps": [
      "Fais dorer l'agneau avec l'oignon émincé, la cannelle et le gingembre.",
      "Couvre d'eau et laisse mijoter à couvert 1h15 à feu doux, jusqu'à ce que la viande soit très tendre.",
      "Ajoute les pruneaux et le miel, laisse mijoter encore 15 min pour que la sauce devienne sirupeuse.",
      "Fais griller les amandes à sec dans une poêle.",
      "Parsème d'amandes grillées juste avant de servir."
    ],
    "tip": "Astuce : la cuisson longue et douce est ce qui rend la viande fondante, ne presse pas les choses."
  },
  {
    "id": "af-salade-mechouia",
    "name": "Salade méchouia tunisienne",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 25,
    "servings": 4,
    "ingredients": [
      {"key": "poivron", "qty": "3 poivrons"},
      {"key": "tomates", "qty": "3 tomates"},
      {"key": "ail", "qty": "1 gousse d'ail"},
      {"key": "huile d'olive", "qty": "3 c. à soupe d'huile d'olive"},
      {"key": "thon", "qty": "1 boîte de thon"},
      {"key": "œufs", "qty": "2 œufs durs"}
    ],
    "steps": [
      "Fais griller les poivrons et les tomates au four ou directement à la flamme jusqu'à ce que la peau noircisse.",
      "Laisse tiédir puis retire les peaux et les pépins.",
      "Coupe la chair en petits morceaux et mélange avec l'ail écrasé et l'huile d'olive.",
      "Dresse dans une assiette et garnis de thon émietté et d'œufs durs coupés en quartiers."
    ],
    "tip": "Astuce : laisse les légumes grillés refroidir sous un torchon, la peau s'enlèvera beaucoup plus facilement."
  },
  {
    "id": "af-ojja",
    "name": "Ojja tunisienne aux merguez",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 25,
    "servings": 3,
    "ingredients": [
      {"key": "merguez", "qty": "4 merguez"},
      {"key": "tomates", "qty": "400 g de tomates concassées"},
      {"key": "poivron", "qty": "1 poivron"},
      {"key": "ail", "qty": "2 gousses d'ail"},
      {"key": "œufs", "qty": "3 œufs"},
      {"key": "harissa", "qty": "1 c. à café de harissa"}
    ],
    "steps": [
      "Coupe les merguez en tronçons et fais-les dorer à la poêle.",
      "Ajoute le poivron émincé et l'ail, fais revenir 5 min.",
      "Ajoute les tomates concassées et la harissa, laisse mijoter 10 min.",
      "Creuse des puits dans la sauce et casse-y les œufs.",
      "Couvre et laisse cuire 5 min jusqu'à ce que les blancs soient pris."
    ],
    "tip": "Astuce : adapte la quantité de harissa selon ton goût, ce plat est traditionnellement assez relevé."
  },
  {
    "id": "af-loubia",
    "name": "Loubia (ragoût de haricots blancs)",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 50,
    "servings": 4,
    "ingredients": [
      {"key": "haricots blancs", "qty": "400 g de haricots blancs cuits"},
      {"key": "tomates", "qty": "400 g de tomates concassées"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "ail", "qty": "2 gousses d'ail"},
      {"key": "cumin", "qty": "1 c. à café de cumin"},
      {"key": "huile d'olive", "qty": "2 c. à soupe d'huile d'olive"}
    ],
    "steps": [
      "Fais revenir l'oignon et l'ail dans l'huile d'olive.",
      "Ajoute les tomates concassées et le cumin, laisse mijoter 10 min.",
      "Ajoute les haricots blancs égouttés et un peu d'eau.",
      "Laisse mijoter à couvert 25-30 min en remuant de temps en temps.",
      "Rectifie l'assaisonnement avant de servir."
    ],
    "tip": "Astuce : avec des haricots en boîte déjà cuits, ce plat devient très rapide à préparer."
  },
  {
    "id": "af-msemen",
    "name": "Msemen (crêpes feuilletées marocaines)",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 40,
    "servings": 6,
    "ingredients": [
      {"key": "farine", "qty": "300 g de farine"},
      {"key": "semoule fine", "qty": "100 g de semoule fine"},
      {"key": "beurre", "qty": "80 g de beurre fondu"},
      {"key": "miel", "qty": "miel pour servir"}
    ],
    "steps": [
      "Mélange la farine, la semoule, du sel et de l'eau tiède pour former une pâte souple.",
      "Pétris 10 min puis divise en boules, laisse reposer 20 min sous un linge.",
      "Huile le plan de travail et tes mains, étale chaque boule très finement avec les doigts.",
      "Badigeonne de beurre fondu, plie en portefeuille plusieurs fois pour créer des couches.",
      "Fais cuire à la poêle chaude 2-3 min de chaque côté jusqu'à coloration dorée.",
      "Sers chaud avec du miel."
    ],
    "tip": "Astuce : étale la pâte le plus finement possible, c'est ce qui crée les belles couches feuilletées."
  },
  {
    "id": "af-chorba-frik",
    "name": "Chorba frik (soupe algérienne au blé concassé)",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 55,
    "servings": 5,
    "ingredients": [
      {"key": "agneau", "qty": "300 g d'agneau (ou bœuf) à mijoter"},
      {"key": "blé concassé (frik)", "qty": "100 g de frik (blé concassé)"},
      {"key": "tomates", "qty": "3 tomates"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "céleri", "qty": "1 branche de céleri"},
      {"key": "coriandre fraîche", "qty": "un bouquet de coriandre fraîche"},
      {"key": "menthe fraîche", "qty": "quelques feuilles de menthe"}
    ],
    "steps": [
      "Fais dorer la viande avec l'oignon et le céleri.",
      "Ajoute les tomates mixées et beaucoup d'eau, laisse mijoter 30 min.",
      "Ajoute le frik rincé et laisse cuire encore 15-20 min jusqu'à ce qu'il soit tendre.",
      "Ajoute la coriandre fraîche hachée en fin de cuisson.",
      "Sers bien chaud avec quelques feuilles de menthe."
    ],
    "tip": "Astuce : rince bien le frik avant cuisson pour retirer l'excès d'amidon."
  },
  {
    "id": "af-couscous-tunisien-poisson",
    "name": "Couscous tunisien aux poissons",
    "cuisine": "africaine",
    "difficulty": "difficile",
    "time": 75,
    "servings": 5,
    "ingredients": [
      {"key": "poisson blanc", "qty": "800 g de poisson blanc (darnes)"},
      {"key": "couscous", "qty": "350 g de semoule de couscous"},
      {"key": "tomates", "qty": "3 tomates + concentré"},
      {"key": "harissa", "qty": "1 c. à soupe de harissa"},
      {"key": "ail", "qty": "3 gousses d'ail"},
      {"key": "carottes", "qty": "2 carottes"},
      {"key": "pois chiches", "qty": "200 g de pois chiches"}
    ],
    "steps": [
      "Fais revenir l'ail et le concentré de tomates dans l'huile, ajoute la harissa.",
      "Ajoute les tomates fraîches et beaucoup d'eau, laisse mijoter 15 min.",
      "Ajoute les carottes et les pois chiches, laisse mijoter 20 min.",
      "Ajoute délicatement le poisson et poche-le 10-12 min dans ce bouillon sans trop remuer.",
      "Pendant ce temps, prépare la semoule selon les instructions du paquet.",
      "Sers la semoule avec le poisson, les légumes et un peu de bouillon."
    ],
    "tip": "Astuce : ajoute le poisson en dernier et laisse-le juste pocher pour qu'il reste bien moelleux."
  },
  {
    "id": "af-makroudh",
    "name": "Makroudh (losanges de semoule aux dattes)",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 60,
    "servings": 10,
    "ingredients": [
      {"key": "semoule fine", "qty": "300 g de semoule fine"},
      {"key": "dattes", "qty": "250 g de dattes dénoyautées"},
      {"key": "beurre", "qty": "100 g de beurre fondu"},
      {"key": "miel", "qty": "100 g de miel"},
      {"key": "huile neutre", "qty": "huile pour friture"}
    ],
    "steps": [
      "Mélange la semoule avec le beurre fondu et un peu d'eau tiède pour former une pâte souple, laisse reposer 30 min.",
      "Mixe les dattes avec un peu d'eau chaude pour obtenir une pâte lisse.",
      "Étale la pâte de semoule, dépose un boudin de pâte de dattes au centre et replie pour former un long boudin fourré.",
      "Découpe en losanges.",
      "Fais frire les losanges dans l'huile chaude jusqu'à coloration dorée.",
      "Trempe-les encore chauds dans le miel tiédi."
    ],
    "tip": "Astuce : fais tiédir le miel avant de tremper les makroudh, ils l'absorberont beaucoup mieux."
  },
  {
    "id": "af-baklava-maison",
    "name": "Baklava maison",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 60,
    "servings": 10,
    "ingredients": [
      {"key": "pâte filo", "qty": "10 feuilles de pâte filo"},
      {"key": "amandes", "qty": "200 g d'amandes concassées (ou noix)"},
      {"key": "beurre", "qty": "100 g de beurre fondu"},
      {"key": "miel", "qty": "150 g de miel"},
      {"key": "cannelle", "qty": "1 c. à café de cannelle"}
    ],
    "steps": [
      "Préchauffe le four à 180°C.",
      "Mélange les amandes concassées avec la cannelle.",
      "Superpose les feuilles de pâte filo dans un plat en beurrant chaque feuille, en répartissant le mélange d'amandes entre les couches.",
      "Découpe en losanges avant la cuisson.",
      "Enfourne 25-30 min jusqu'à ce que le dessus soit bien doré.",
      "Verse le miel tiède sur le baklava encore chaud en sortant du four."
    ],
    "tip": "Astuce : découpe toujours le baklava avant la cuisson, ce sera impossible proprement une fois cuit."
  },
  {
    "id": "af-taktouka",
    "name": "Taktouka (poivrons et tomates confits)",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 30,
    "servings": 4,
    "ingredients": [
      {"key": "poivron", "qty": "3 poivrons"},
      {"key": "tomates", "qty": "3 tomates"},
      {"key": "ail", "qty": "2 gousses d'ail"},
      {"key": "paprika", "qty": "1 c. à café de paprika"},
      {"key": "cumin", "qty": "1/2 c. à café de cumin"},
      {"key": "huile d'olive", "qty": "2 c. à soupe d'huile d'olive"}
    ],
    "steps": [
      "Fais griller les poivrons jusqu'à ce que la peau noircisse, puis épluche-les et coupe-les en lanières.",
      "Fais revenir l'ail dans l'huile d'olive.",
      "Ajoute les tomates coupées, le paprika et le cumin.",
      "Ajoute les poivrons et laisse mijoter 15 min à feu doux jusqu'à obtenir une texture confite.",
      "Sers tiède ou froid en accompagnement."
    ],
    "tip": "Astuce : laisse mijoter doucement et à couvert pour que les légumes confisent sans attacher."
  },
  {
    "id": "af-zaalouk",
    "name": "Zaalouk (caviar d'aubergines marocain)",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 35,
    "servings": 4,
    "ingredients": [
      {"key": "aubergine", "qty": "2 aubergines"},
      {"key": "tomates", "qty": "3 tomates"},
      {"key": "ail", "qty": "2 gousses d'ail"},
      {"key": "cumin", "qty": "1 c. à café de cumin"},
      {"key": "paprika", "qty": "1 c. à café de paprika"},
      {"key": "huile d'olive", "qty": "3 c. à soupe d'huile d'olive"}
    ],
    "steps": [
      "Fais cuire les aubergines entières au four ou à la vapeur jusqu'à ce qu'elles soient bien tendres.",
      "Écrase la chair à la fourchette.",
      "Fais revenir l'ail dans l'huile d'olive, ajoute les tomates concassées, le cumin et le paprika.",
      "Ajoute la chair d'aubergine écrasée et laisse mijoter 15 min en écrasant encore un peu à la fourchette.",
      "Sers tiède ou froid avec du pain."
    ],
    "tip": "Astuce : écrase les aubergines à la fourchette plutôt qu'au mixeur, pour garder un peu de texture."
  },
  {
    "id": "af-doro-wat",
    "name": "Doro wat (ragoût de poulet éthiopien épicé)",
    "cuisine": "africaine",
    "difficulty": "difficile",
    "time": 90,
    "servings": 5,
    "ingredients": [
      {"key": "poulet", "qty": "6 morceaux de poulet"},
      {"key": "oignon", "qty": "4 oignons"},
      {"key": "épices berbéré", "qty": "3 c. à soupe d'épices berbéré"},
      {"key": "beurre", "qty": "60 g de beurre"},
      {"key": "œufs", "qty": "4 œufs durs"},
      {"key": "gingembre", "qty": "1 c. à café de gingembre"},
      {"key": "ail", "qty": "3 gousses d'ail"}
    ],
    "steps": [
      "Fais cuire les oignons émincés à sec dans une cocotte jusqu'à ce qu'ils soient bien réduits et fondants, environ 20 min.",
      "Ajoute le beurre, l'ail, le gingembre et les épices berbéré, fais revenir 5 min.",
      "Ajoute un peu d'eau et laisse mijoter 10 min pour bien développer les saveurs.",
      "Ajoute le poulet et laisse mijoter à couvert 40-45 min jusqu'à ce qu'il soit très tendre.",
      "Ajoute les œufs durs entiers en fin de cuisson pour les réchauffer dans la sauce."
    ],
    "tip": "Astuce : la cuisson longue des oignons seuls est l'étape clé de ce plat, ne la raccourcis pas."
  },
  {
    "id": "af-misir-wat",
    "name": "Misir wat (lentilles épicées éthiopiennes)",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 35,
    "servings": 4,
    "ingredients": [
      {"key": "lentilles", "qty": "250 g de lentilles corail"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "épices berbéré", "qty": "2 c. à soupe d'épices berbéré"},
      {"key": "ail", "qty": "2 gousses d'ail"},
      {"key": "gingembre", "qty": "1 c. à café de gingembre"},
      {"key": "huile neutre", "qty": "2 c. à soupe d'huile"}
    ],
    "steps": [
      "Fais revenir l'oignon dans l'huile jusqu'à ce qu'il soit bien doré.",
      "Ajoute l'ail, le gingembre et les épices berbéré, fais revenir 2 min.",
      "Ajoute les lentilles rincées et couvre largement d'eau.",
      "Laisse mijoter 20-25 min jusqu'à ce que les lentilles soient tendres et la sauce épaissie.",
      "Sers avec du pain ou de l'injera."
    ],
    "tip": "Astuce : les épices berbéré sont assez relevées, ajuste la quantité selon ta tolérance au piquant."
  },
  {
    "id": "af-sambusa",
    "name": "Sambusa (samoussas est-africains à la viande)",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 50,
    "servings": 6,
    "ingredients": [
      {"key": "feuilles de brick", "qty": "10 feuilles de brick"},
      {"key": "bœuf", "qty": "300 g de bœuf haché"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "piment", "qty": "1 piment"},
      {"key": "cumin", "qty": "1 c. à café de cumin"},
      {"key": "huile neutre", "qty": "huile pour friture"}
    ],
    "steps": [
      "Fais revenir le bœuf haché avec l'oignon, le piment et le cumin jusqu'à ce que la viande soit bien cuite.",
      "Laisse refroidir la farce.",
      "Coupe les feuilles de brick en bandes, dépose un peu de farce à une extrémité.",
      "Replie en triangle jusqu'au bout de la bande en scellant les bords avec un peu d'eau.",
      "Fais frire les samoussas dans l'huile chaude jusqu'à ce qu'ils soient bien dorés et croustillants."
    ],
    "tip": "Astuce : laisse bien refroidir la farce avant de garnir, sinon elle détrempe la pâte."
  },
  {
    "id": "af-pilau-kenyan",
    "name": "Pilau kenyan (riz épicé)",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 45,
    "servings": 4,
    "ingredients": [
      {"key": "riz", "qty": "400 g de riz basmati"},
      {"key": "bœuf", "qty": "300 g de bœuf (ou poulet)"},
      {"key": "oignon", "qty": "2 oignons"},
      {"key": "cannelle", "qty": "1 bâton de cannelle"},
      {"key": "cumin", "qty": "1 c. à café de cumin"},
      {"key": "curry en poudre", "qty": "1 c. à café de curry en poudre"},
      {"key": "bouillon de poulet", "qty": "60 cl de bouillon"}
    ],
    "steps": [
      "Fais revenir les oignons jusqu'à ce qu'ils soient bien dorés.",
      "Ajoute la viande et fais-la dorer avec les épices.",
      "Ajoute le riz et mélange pour bien l'enrober d'épices.",
      "Verse le bouillon chaud, couvre et laisse cuire à feu doux 20-25 min.",
      "Laisse reposer 5 min à couvert avant de servir."
    ],
    "tip": "Astuce : fais bien dorer les oignons, c'est ce qui donne sa couleur et son goût caractéristique au pilau."
  },
  {
    "id": "af-ugali-sukuma",
    "name": "Ugali et sukuma wiki",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 30,
    "servings": 4,
    "ingredients": [
      {"key": "farine de maïs", "qty": "300 g de farine de maïs"},
      {"key": "chou", "qty": "1/2 chou (ou chou vert)"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "tomates", "qty": "1 tomate"},
      {"key": "huile neutre", "qty": "2 c. à soupe d'huile"}
    ],
    "steps": [
      "Porte de l'eau salée à ébullition, verse la farine de maïs en pluie en fouettant.",
      "Remue énergiquement jusqu'à obtenir une pâte ferme et homogène, 8-10 min.",
      "Pendant ce temps, fais revenir l'oignon dans l'huile, ajoute la tomate.",
      "Ajoute le chou émincé finement et fais cuire 10 min jusqu'à ce qu'il soit tendre.",
      "Sers l'ugali chaud façonné en boule avec le chou à côté."
    ],
    "tip": "Astuce : remue sans t'arrêter en ajoutant la farine, sinon des grumeaux se forment vite."
  },
  {
    "id": "af-nyama-choma",
    "name": "Nyama choma (grillade kenyane épicée)",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 30,
    "servings": 4,
    "ingredients": [
      {"key": "bœuf", "qty": "600 g de bœuf (ou agneau) à griller"},
      {"key": "ail", "qty": "3 gousses d'ail"},
      {"key": "gingembre", "qty": "1 c. à café de gingembre"},
      {"key": "citron", "qty": "1 citron"},
      {"key": "huile neutre", "qty": "2 c. à soupe d'huile"}
    ],
    "steps": [
      "Mélange l'ail écrasé, le gingembre, le jus de citron, l'huile, sel et poivre.",
      "Enrobe la viande de cette marinade, laisse reposer 15-20 min.",
      "Fais griller la viande au barbecue ou à la poêle bien chaude.",
      "Retourne régulièrement jusqu'à la cuisson désirée.",
      "Sers avec des quartiers de citron et un peu de salade crue."
    ],
    "tip": "Astuce : laisse reposer la viande quelques minutes après cuisson avant de la découper, elle sera plus juteuse."
  },
  {
    "id": "af-mandazi",
    "name": "Mandazi (beignets est-africains)",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 40,
    "servings": 8,
    "ingredients": [
      {"key": "farine", "qty": "400 g de farine"},
      {"key": "levure boulangère", "qty": "1 sachet de levure boulangère"},
      {"key": "lait de coco", "qty": "15 cl de lait de coco"},
      {"key": "sucre", "qty": "60 g de sucre"},
      {"key": "cannelle", "qty": "1/2 c. à café de cannelle"},
      {"key": "huile neutre", "qty": "huile pour friture"}
    ],
    "steps": [
      "Mélange la farine, la levure, le sucre et la cannelle.",
      "Ajoute le lait de coco tiède et pétris jusqu'à obtenir une pâte souple.",
      "Laisse reposer la pâte 1h sous un linge, elle doit lever un peu.",
      "Étale la pâte et découpe des triangles ou des losanges.",
      "Fais frire dans l'huile chaude jusqu'à ce qu'ils soient bien dorés et gonflés."
    ],
    "tip": "Astuce : fais frire à feu moyen, pas trop fort, pour que l'intérieur ait le temps de cuire aussi."
  },
  {
    "id": "af-bobotie",
    "name": "Bobotie sud-africain",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 60,
    "servings": 5,
    "ingredients": [
      {"key": "bœuf", "qty": "500 g de bœuf haché"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "pain", "qty": "1 tranche de pain trempée dans du lait"},
      {"key": "lait", "qty": "20 cl de lait"},
      {"key": "œufs", "qty": "2 œufs"},
      {"key": "curry en poudre", "qty": "1 c. à soupe de curry en poudre"},
      {"key": "raisins secs", "qty": "50 g de raisins secs"}
    ],
    "steps": [
      "Préchauffe le four à 180°C.",
      "Fais revenir l'oignon, ajoute le bœuf haché et le curry, fais bien dorer.",
      "Ajoute la tranche de pain essorée et émiettée, et les raisins secs.",
      "Verse la préparation dans un plat à gratin.",
      "Mélange les œufs avec le reste du lait et verse sur la viande.",
      "Enfourne 30-35 min jusqu'à ce que le dessus soit pris et doré."
    ],
    "tip": "Astuce : les raisins secs apportent une touche sucrée typique de ce plat, ne les saute pas."
  },
  {
    "id": "af-bunny-chow",
    "name": "Bunny chow (curry dans un pain)",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 50,
    "servings": 4,
    "ingredients": [
      {"key": "pain", "qty": "4 petits pains ronds"},
      {"key": "agneau", "qty": "400 g d'agneau (ou poulet) en morceaux"},
      {"key": "curry en poudre", "qty": "2 c. à soupe de curry en poudre"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "tomates", "qty": "2 tomates"},
      {"key": "pommes de terre", "qty": "2 pommes de terre"}
    ],
    "steps": [
      "Fais revenir l'oignon, ajoute la viande et le curry, fais bien dorer.",
      "Ajoute les tomates et un peu d'eau, laisse mijoter 20 min.",
      "Ajoute les pommes de terre en morceaux, laisse mijoter encore 20 min jusqu'à ce que tout soit tendre.",
      "Creuse l'intérieur des petits pains pour faire de la place.",
      "Verse le curry directement dans le pain creusé et sers avec la mie retirée à côté."
    ],
    "tip": "Astuce : laisse le curry réduire pour qu'il soit bien épais, il ne doit pas détremper le pain trop vite."
  },
  {
    "id": "af-pap-sauce-tomate",
    "name": "Pap et sauce tomate",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 30,
    "servings": 4,
    "ingredients": [
      {"key": "farine de maïs", "qty": "300 g de farine de maïs"},
      {"key": "tomates", "qty": "400 g de tomates concassées"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "piment", "qty": "1 piment"},
      {"key": "huile neutre", "qty": "2 c. à soupe d'huile"}
    ],
    "steps": [
      "Porte de l'eau salée à ébullition, verse la farine de maïs en pluie en remuant.",
      "Laisse cuire 10 min à feu doux en remuant régulièrement jusqu'à texture ferme.",
      "Pendant ce temps, fais revenir l'oignon et le piment dans l'huile.",
      "Ajoute les tomates concassées et laisse mijoter 15 min.",
      "Sers le pap chaud avec la sauce tomate par-dessus."
    ],
    "tip": "Astuce : remue sans t'arrêter pendant la cuisson du pap pour éviter les grumeaux."
  },
  {
    "id": "af-piri-piri-poulet",
    "name": "Poulet piri-piri",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 45,
    "servings": 4,
    "ingredients": [
      {"key": "poulet", "qty": "4 morceaux de poulet"},
      {"key": "piment", "qty": "2 piments"},
      {"key": "ail", "qty": "3 gousses d'ail"},
      {"key": "citron", "qty": "1 citron"},
      {"key": "paprika", "qty": "1 c. à café de paprika"},
      {"key": "huile d'olive", "qty": "3 c. à soupe d'huile d'olive"}
    ],
    "steps": [
      "Mixe les piments, l'ail, le jus de citron, le paprika et l'huile d'olive pour obtenir la marinade piri-piri.",
      "Enrobe bien le poulet de cette marinade, laisse reposer 30 min si possible.",
      "Fais cuire au four ou au barbecue 30-35 min en retournant à mi-cuisson.",
      "Badigeonne encore de marinade pendant la cuisson pour plus de goût."
    ],
    "tip": "Astuce : adapte le nombre de piments selon ton niveau de tolérance au piquant."
  },
  {
    "id": "af-samoosas-sud-africains",
    "name": "Samoosas sud-africains aux légumes",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 50,
    "servings": 6,
    "ingredients": [
      {"key": "feuilles de brick", "qty": "10 feuilles de brick"},
      {"key": "pommes de terre", "qty": "2 pommes de terre"},
      {"key": "petits pois", "qty": "100 g de petits pois"},
      {"key": "curry en poudre", "qty": "1 c. à soupe de curry en poudre"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "huile neutre", "qty": "huile pour friture"}
    ],
    "steps": [
      "Fais cuire les pommes de terre, écrase-les grossièrement.",
      "Fais revenir l'oignon avec le curry, ajoute les petits pois et les pommes de terre écrasées.",
      "Laisse refroidir la farce.",
      "Coupe les feuilles de brick en bandes et garnis-les, replie en triangle en scellant les bords.",
      "Fais frire dans l'huile chaude jusqu'à ce qu'ils soient bien dorés."
    ],
    "tip": "Astuce : une bonne option végétarienne à préparer à l'avance et à frire au dernier moment."
  },
  {
    "id": "af-poulet-moambe",
    "name": "Poulet moambe (sauce à la noix de palme)",
    "cuisine": "africaine",
    "difficulty": "difficile",
    "time": 80,
    "servings": 5,
    "ingredients": [
      {"key": "poulet", "qty": "6 morceaux de poulet"},
      {"key": "huile de palme", "qty": "30 cl de crème de noix de palme"},
      {"key": "tomates", "qty": "2 tomates"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "ail", "qty": "3 gousses d'ail"},
      {"key": "piment", "qty": "1 piment"},
      {"key": "gombo", "qty": "6 gombos"}
    ],
    "steps": [
      "Fais dorer le poulet avec l'oignon et l'ail dans une cocotte.",
      "Ajoute les tomates et laisse mijoter 10 min.",
      "Verse la crème de noix de palme et un peu d'eau.",
      "Ajoute le piment entier et laisse mijoter à couvert 40 min.",
      "Ajoute les gombos et laisse cuire encore 10-15 min jusqu'à ce que la sauce soit onctueuse.",
      "Sers avec du riz blanc."
    ],
    "tip": "Astuce : remue de temps en temps pour éviter que la sauce n'attache au fond de la cocotte."
  },
  {
    "id": "af-saka-saka",
    "name": "Saka saka (feuilles de manioc mijotées)",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 60,
    "servings": 4,
    "ingredients": [
      {"key": "feuilles de manioc", "qty": "400 g de feuilles de manioc pilées (ou épinards)"},
      {"key": "huile de palme", "qty": "4 c. à soupe d'huile de palme"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "ail", "qty": "2 gousses d'ail"},
      {"key": "cacahuètes", "qty": "3 c. à soupe de pâte d'arachide"},
      {"key": "poisson fumé", "qty": "100 g de poisson fumé"}
    ],
    "steps": [
      "Fais revenir l'oignon et l'ail dans l'huile de palme.",
      "Ajoute les feuilles de manioc (ou épinards) et un peu d'eau.",
      "Laisse mijoter 30 min à couvert en remuant de temps en temps.",
      "Délaye la pâte d'arachide dans un peu d'eau chaude et ajoute-la.",
      "Ajoute le poisson fumé émietté et laisse mijoter encore 15 min."
    ],
    "tip": "Astuce : si tu ne trouves pas de feuilles de manioc, des épinards bien égouttés sont un bon substitut."
  },
  {
    "id": "af-riz-congolaise",
    "name": "Riz à la congolaise aux légumes",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 30,
    "servings": 4,
    "ingredients": [
      {"key": "riz", "qty": "300 g de riz"},
      {"key": "carottes", "qty": "1 carotte"},
      {"key": "poivron", "qty": "1 poivron"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "tomates", "qty": "2 tomates"},
      {"key": "huile neutre", "qty": "2 c. à soupe d'huile"}
    ],
    "steps": [
      "Fais revenir l'oignon et le poivron dans l'huile.",
      "Ajoute les tomates et la carotte râpée, fais revenir 5 min.",
      "Ajoute le riz et mélange bien pour l'enrober.",
      "Couvre d'eau à hauteur et laisse cuire à couvert 18-20 min.",
      "Laisse reposer 5 min avant de servir."
    ],
    "tip": "Astuce : adapte les légumes selon ce que tu as sous la main, ce plat est très flexible."
  },
  {
    "id": "af-degue",
    "name": "Dégué (dessert au mil et au yaourt)",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 15,
    "servings": 4,
    "ingredients": [
      {"key": "couscous de mil", "qty": "150 g de couscous de mil cuit"},
      {"key": "yaourt", "qty": "400 g de yaourt"},
      {"key": "lait", "qty": "10 cl de lait"},
      {"key": "sucre", "qty": "2 c. à soupe de sucre"},
      {"key": "vanille", "qty": "1 c. à café d'extrait de vanille"}
    ],
    "steps": [
      "Fais cuire le couscous de mil à la vapeur selon les instructions du paquet, laisse refroidir.",
      "Mélange le yaourt, le lait, le sucre et la vanille.",
      "Incorpore le couscous de mil refroidi à cette préparation.",
      "Réfrigère au moins 1h avant de servir bien frais."
    ],
    "tip": "Astuce : un dessert frais et léger, parfait pour finir un repas copieux."
  },
  {
    "id": "af-thiof-grille",
    "name": "Thiof grillé sauce tomate",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 40,
    "servings": 4,
    "ingredients": [
      {"key": "poisson blanc", "qty": "4 darnes de thiof (ou poisson blanc)"},
      {"key": "tomates", "qty": "3 tomates"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "ail", "qty": "2 gousses d'ail"},
      {"key": "citron", "qty": "1 citron"},
      {"key": "persil", "qty": "un peu de persil"},
      {"key": "huile d'olive", "qty": "3 c. à soupe d'huile d'olive"}
    ],
    "steps": [
      "Marine le poisson avec le jus de citron, l'ail écrasé et un peu de sel, 15 min.",
      "Fais griller le poisson à la poêle ou au four jusqu'à ce qu'il soit bien cuit.",
      "Pendant ce temps, fais revenir l'oignon dans l'huile d'olive, ajoute les tomates concassées.",
      "Laisse mijoter la sauce 15 min jusqu'à ce qu'elle épaississe.",
      "Nappe le poisson grillé de sauce tomate et parsème de persil."
    ],
    "tip": "Astuce : ne fais pas trop cuire le poisson, il doit rester moelleux à l'intérieur."
  },
  {
    "id": "af-soupe-kandia",
    "name": "Soupe kandia (sauce gombo)",
    "cuisine": "africaine",
    "difficulty": "difficile",
    "time": 80,
    "servings": 5,
    "ingredients": [
      {"key": "gombo", "qty": "400 g de gombos"},
      {"key": "poisson fumé", "qty": "200 g de poisson fumé"},
      {"key": "huile de palme", "qty": "4 c. à soupe d'huile de palme"},
      {"key": "oignon", "qty": "1 oignon"},
      {"key": "ail", "qty": "2 gousses d'ail"},
      {"key": "piment", "qty": "1 piment"},
      {"key": "riz", "qty": "riz blanc pour servir"}
    ],
    "steps": [
      "Mixe ou hache finement les gombos.",
      "Fais revenir l'oignon et l'ail dans l'huile de palme.",
      "Ajoute les gombos et un peu d'eau, laisse mijoter à feu doux 40 min en remuant souvent.",
      "Ajoute le poisson fumé émietté et le piment entier.",
      "Laisse mijoter encore 20 min jusqu'à obtenir une texture épaisse et filante.",
      "Sers avec du riz blanc."
    ],
    "tip": "Astuce : remue souvent pendant la cuisson des gombos, c'est ce qui donne cette texture filante typique."
  },
  {
    "id": "af-yassa-poisson",
    "name": "Yassa au poisson",
    "cuisine": "africaine",
    "difficulty": "moyen",
    "time": 45,
    "servings": 4,
    "ingredients": [
      {"key": "poisson blanc", "qty": "4 filets de poisson blanc"},
      {"key": "oignon", "qty": "4 oignons"},
      {"key": "citron", "qty": "2 citrons"},
      {"key": "moutarde", "qty": "1 c. à soupe de moutarde"},
      {"key": "ail", "qty": "2 gousses d'ail"},
      {"key": "huile neutre", "qty": "2 c. à soupe d'huile"}
    ],
    "steps": [
      "Mélange le jus de citron, la moutarde, l'ail et un peu de sel, fais-y mariner le poisson 20-30 min.",
      "Fais dorer le poisson rapidement à la poêle, réserve.",
      "Fais revenir les oignons émincés jusqu'à ce qu'ils soient bien fondants et dorés.",
      "Ajoute la marinade restante et un peu d'eau, laisse réduire 10 min.",
      "Remets le poisson dans la sauce aux oignons juste pour le réchauffer."
    ],
    "tip": "Astuce : ajoute le poisson en tout dernier pour qu'il ne se défasse pas dans la sauce."
  },
  {
    "id": "af-beignets-plantain-sucres",
    "name": "Beignets de bananes plantain sucrés",
    "cuisine": "africaine",
    "difficulty": "facile",
    "time": 20,
    "servings": 4,
    "ingredients": [
      {"key": "bananes plantain", "qty": "3 bananes plantain bien mûres"},
      {"key": "sucre", "qty": "2 c. à soupe de sucre"},
      {"key": "cannelle", "qty": "1/2 c. à café de cannelle"},
      {"key": "huile neutre", "qty": "huile pour friture"}
    ],
    "steps": [
      "Écrase les bananes plantain à la fourchette.",
      "Mélange avec le sucre et la cannelle.",
      "Forme des petites galettes avec la préparation.",
      "Fais-les frire dans l'huile chaude jusqu'à ce qu'elles soient bien dorées des deux côtés.",
      "Égoutte sur papier absorbant avant de servir."
    ],
    "tip": "Astuce : utilise des plantains très mûrs, presque noirs, pour un maximum de douceur naturelle."
  }
];
