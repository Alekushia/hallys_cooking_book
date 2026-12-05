// Recettes japonaise — générées/complétées pour Hally's Cooking Book
const RECIPES_JAPONAISE = [
  {
    "id": "onigiri",
    "name": "Onigiri (boulettes de riz)",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 20,
    "servings": 4,
    "ingredients": [
      { "key": "riz à sushi", "qty": "400 g de riz à sushi cuit" },
      { "key": "nori", "qty": "2 feuilles de nori" },
      { "key": "thon", "qty": "1 boîte de thon (ou saumon)" },
      { "key": "sel", "qty": "sel" }
    ],
    "steps": [
      "Fais cuire le riz à sushi et laisse-le tiédir légèrement.",
      "Mouille-toi les mains avec de l'eau salée pour éviter que le riz colle.",
      "Prends une poignée de riz, forme un creux, ajoute un peu de thon au centre.",
      "Referme le riz en boule ou en triangle bien tassé.",
      "Enroule une bande de nori autour de chaque onigiri."
    ],
    "tip": "Astuce : mouille-toi bien les mains, c'est la clé pour que le riz ne colle pas partout."
  },
  {
    "id": "poulet-teriyaki",
    "name": "Poulet teriyaki",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 25,
    "servings": 3,
    "ingredients": [
      { "key": "poulet", "qty": "400 g de hauts de cuisse de poulet" },
      { "key": "sauce soja", "qty": "4 c. à soupe de sauce soja" },
      { "key": "mirin", "qty": "3 c. à soupe de mirin" },
      { "key": "sucre", "qty": "2 c. à soupe de sucre" },
      { "key": "gingembre", "qty": "1 cm de gingembre" }
    ],
    "steps": [
      "Mélange la sauce soja, le mirin, le sucre et le gingembre râpé.",
      "Fais dorer le poulet côté peau dans une poêle chaude, 5 min.",
      "Retourne, baisse le feu et laisse cuire encore 5 min.",
      "Verse la sauce dans la poêle et laisse réduire 5 min en retournant le poulet.",
      "Tranche et nappe avec la sauce restante, sers avec du riz."
    ],
    "tip": "La sauce doit devenir brillante et sirupeuse : c'est le signal qu'elle est prête."
  },
  {
    "id": "ramen-maison",
    "name": "Ramen maison express",
    "cuisine": "japonaise",
    "difficulty": "moyen",
    "time": 35,
    "servings": 2,
    "ingredients": [
      { "key": "nouilles udon", "qty": "2 portions de nouilles (udon ou ramen)" },
      { "key": "bouillon de poulet", "qty": "1 L de bouillon de poulet" },
      { "key": "pâte miso", "qty": "2 c. à soupe de pâte miso" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "champignons", "qty": "une poignée de champignons" }
    ],
    "steps": [
      "Fais cuire les œufs 6-7 min dans l'eau bouillante pour qu'ils restent mollets, puis écale-les.",
      "Fais chauffer le bouillon et délaye la pâte miso dedans.",
      "Ajoute les champignons émincés et laisse mijoter 5 min.",
      "Fais cuire les nouilles séparément selon le paquet.",
      "Dresse les nouilles dans un bol, verse le bouillon, ajoute l'œuf coupé en deux et les oignons verts."
    ],
    "tip": "Astuce : un jaune d'œuf encore coulant fait tout le charme du bol."
  },
  {
    "id": "gyoza",
    "name": "Gyoza (raviolis japonais)",
    "cuisine": "japonaise",
    "difficulty": "difficile",
    "time": 50,
    "servings": 4,
    "ingredients": [
      { "key": "porc", "qty": "300 g de porc haché" },
      { "key": "chou chinois", "qty": "1/4 de chou chinois" },
      { "key": "nori", "qty": "20 feuilles de gyoza" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "gingembre", "qty": "1 cm de gingembre" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "huile de sésame", "qty": "1 c. à soupe d'huile de sésame" }
    ],
    "steps": [
      "Hache finement le chou, mélange-le avec le porc, l'ail, le gingembre, la sauce soja et l'huile de sésame.",
      "Dépose une cuillère de farce au centre de chaque feuille, humidifie les bords et plisse en demi-lune.",
      "Fais chauffer un peu d'huile dans une poêle et dore les gyoza 2 min côté plat.",
      "Ajoute un fond d'eau, couvre et laisse cuire à la vapeur 5 min.",
      "Retire le couvercle et laisse l'eau s'évaporer pour que le fond redevienne croustillant."
    ],
    "tip": "Les premiers plis ne seront pas parfaits, et ce n'est pas grave : ils seront délicieux quand même."
  },
  {
    "id": "tamago-kake-gohan",
    "name": "Riz à l'œuf (tamago kake gohan)",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 10,
    "servings": 1,
    "ingredients": [
      { "key": "riz", "qty": "1 bol de riz chaud" },
      { "key": "œufs", "qty": "1 œuf très frais" },
      { "key": "sauce soja", "qty": "1 c. à café de sauce soja" },
      { "key": "oignons verts", "qty": "un peu d'oignon vert (facultatif)" }
    ],
    "steps": [
      "Fais cuire un bol de riz bien chaud.",
      "Casse l'œuf directement sur le riz chaud.",
      "Ajoute un filet de sauce soja.",
      "Mélange rapidement pour que l'œuf cuise légèrement à la chaleur du riz.",
      "Parsème d'oignon vert ciselé si tu en as."
    ],
    "tip": "Astuce : un plat réconfort ultra simple pour les jours sans grande envie de cuisiner longtemps."
  },
  {
    "id": "jp-gyudon",
    "name": "Gyudon (bol de riz au bœuf)",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 25,
    "servings": 2,
    "ingredients": [
      { "key": "bœuf", "qty": "250 g de bœuf fin (type bavette)" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "sauce soja", "qty": "3 c. à soupe de sauce soja" },
      { "key": "mirin", "qty": "2 c. à soupe de mirin" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" },
      { "key": "riz", "qty": "2 bols de riz" }
    ],
    "steps": [
      "Émince l'oignon et le bœuf en fines lamelles.",
      "Mélange la sauce soja, le mirin, le sucre et un peu d'eau dans une poêle.",
      "Porte à frémissement, ajoute l'oignon et laisse cuire 5 min.",
      "Ajoute le bœuf et laisse mijoter 5 min jusqu'à ce qu'il soit cuit et la sauce réduite.",
      "Sers sur un bol de riz chaud, sauce comprise."
    ],
    "tip": "Astuce : émince la viande bien fine, elle cuira plus vite et restera tendre."
  },
  {
    "id": "jp-katsudon",
    "name": "Katsudon (bol de riz au porc pané)",
    "cuisine": "japonaise",
    "difficulty": "moyen",
    "time": 35,
    "servings": 2,
    "ingredients": [
      { "key": "porc", "qty": "2 escalopes de porc" },
      { "key": "farine", "qty": "3 c. à soupe de farine" },
      { "key": "œufs", "qty": "3 œufs" },
      { "key": "panko", "qty": "100 g de panko (chapelure japonaise)" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "bouillon dashi", "qty": "15 cl de bouillon dashi" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "riz", "qty": "2 bols de riz" }
    ],
    "steps": [
      "Pane les escalopes : farine, un œuf battu, puis panko.",
      "Fais-les frire dans l'huile chaude jusqu'à ce qu'elles soient bien dorées, puis coupe-les en lanières.",
      "Dans une poêle, fais mijoter l'oignon émincé avec le dashi, la sauce soja et un peu de mirin.",
      "Dépose les lanières de porc pané dans la poêle.",
      "Verse 2 œufs battus par-dessus, couvre et laisse cuire 2 min jusqu'à ce qu'ils soient pris mais encore moelleux.",
      "Fais glisser le tout sur un bol de riz chaud."
    ],
    "tip": "Astuce : ne fais pas trop cuire les œufs, ils doivent rester moelleux pour lier le plat."
  },
  {
    "id": "jp-oyakodon",
    "name": "Oyakodon (poulet et œuf sur riz)",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 25,
    "servings": 2,
    "ingredients": [
      { "key": "poulet", "qty": "250 g de blanc de poulet" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "œufs", "qty": "3 œufs" },
      { "key": "bouillon dashi", "qty": "15 cl de bouillon dashi" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "mirin", "qty": "2 c. à soupe de mirin" },
      { "key": "riz", "qty": "2 bols de riz" }
    ],
    "steps": [
      "Coupe le poulet en morceaux et émince l'oignon.",
      "Fais chauffer le dashi, la sauce soja et le mirin dans une poêle, ajoute l'oignon et laisse mijoter 3 min.",
      "Ajoute le poulet et laisse cuire 5-6 min.",
      "Verse les œufs battus par-dessus, couvre et laisse prendre 2 min à feu doux.",
      "Fais glisser délicatement sur un bol de riz chaud."
    ],
    "tip": "Astuce : secoue légèrement la poêle plutôt que de mélanger, pour garder de belles couches."
  },
  {
    "id": "jp-tekkadon",
    "name": "Tekkadon (bol de riz au thon snacké)",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 15,
    "servings": 2,
    "ingredients": [
      { "key": "thon", "qty": "250 g de thon qualité tartare (ou mi-cuit saisi)" },
      { "key": "riz à sushi", "qty": "2 bols de riz à sushi" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "wasabi", "qty": "un peu de wasabi" },
      { "key": "oignons verts", "qty": "1 oignon vert" }
    ],
    "steps": [
      "Si tu préfères une version cuite, saisis le thon 30 secondes de chaque côté dans une poêle très chaude.",
      "Coupe le thon en tranches ou en cubes.",
      "Dépose le riz à sushi dans un bol.",
      "Dispose le thon par-dessus, ajoute un peu de wasabi.",
      "Arrose de sauce soja et parsème d'oignon vert ciselé."
    ],
    "tip": "Astuce : choisis du poisson bien frais chez un poissonnier de confiance si tu le sers cru."
  },
  {
    "id": "jp-soboro-don",
    "name": "Soboro-don (poulet haché, œuf et petits pois)",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 20,
    "servings": 2,
    "ingredients": [
      { "key": "poulet", "qty": "250 g de poulet haché" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "petits pois", "qty": "100 g de petits pois" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" },
      { "key": "mirin", "qty": "1 c. à soupe de mirin" },
      { "key": "riz", "qty": "2 bols de riz" }
    ],
    "steps": [
      "Fais revenir le poulet haché avec la sauce soja, le sucre et le mirin jusqu'à ce qu'il soit cuit et émietté.",
      "Dans une autre poêle, brouille les œufs avec une pincée de sucre et de sel.",
      "Fais cuire rapidement les petits pois à l'eau bouillante.",
      "Dispose le riz dans un bol.",
      "Ajoute le poulet émietté, l'œuf brouillé et les petits pois en trois zones distinctes sur le riz."
    ],
    "tip": "Astuce : ce plat tricolore est aussi joli que rapide à préparer."
  },
  {
    "id": "jp-tendon",
    "name": "Tendon (bol de riz au tempura)",
    "cuisine": "japonaise",
    "difficulty": "difficile",
    "time": 40,
    "servings": 2,
    "ingredients": [
      { "key": "crevettes", "qty": "6 crevettes" },
      { "key": "aubergine", "qty": "1/2 aubergine" },
      { "key": "courgette", "qty": "1/2 courgette" },
      { "key": "farine", "qty": "100 g de farine" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "bouillon dashi", "qty": "10 cl de bouillon dashi" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "riz", "qty": "2 bols de riz" }
    ],
    "steps": [
      "Prépare une pâte à tempura légère avec la farine, l'œuf et de l'eau très froide, sans trop mélanger.",
      "Coupe les légumes en tranches, trempe-les avec les crevettes dans la pâte.",
      "Fais-les frire dans l'huile chaude jusqu'à ce qu'ils soient dorés et légers.",
      "Mélange le dashi avec la sauce soja et un peu de mirin pour la sauce tentsuyu.",
      "Dépose les beignets sur le riz chaud et arrose de sauce."
    ],
    "tip": "Astuce : une pâte à tempura pas trop travaillée et de l'eau bien froide, c'est le secret du croustillant."
  },
  {
    "id": "jp-butadon",
    "name": "Butadon (bol de riz au porc sauté)",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 20,
    "servings": 2,
    "ingredients": [
      { "key": "porc", "qty": "250 g de porc fin (type échine)" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "sauce soja", "qty": "3 c. à soupe de sauce soja" },
      { "key": "mirin", "qty": "2 c. à soupe de mirin" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" },
      { "key": "riz", "qty": "2 bols de riz" }
    ],
    "steps": [
      "Émince l'oignon et le porc en fines lamelles.",
      "Fais revenir l'oignon dans un peu d'huile 2 min.",
      "Ajoute le porc et fais dorer 4-5 min.",
      "Ajoute la sauce soja, le mirin et le sucre, laisse réduire 3 min.",
      "Sers sur un bol de riz chaud."
    ],
    "tip": "Astuce : ce plat typique d'Hokkaido se prépare en moins de 20 minutes."
  },
  {
    "id": "jp-curry-poulet",
    "name": "Curry japonais au poulet",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "poulet", "qty": "400 g de poulet" },
      { "key": "pommes de terre", "qty": "2 pommes de terre" },
      { "key": "carottes", "qty": "2 carottes" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "pâte de curry japonais", "qty": "1/2 boîte de pâte de curry japonais (bloc)" },
      { "key": "riz", "qty": "4 bols de riz" }
    ],
    "steps": [
      "Fais revenir l'oignon, puis le poulet coupé en morceaux.",
      "Ajoute les carottes et pommes de terre coupées en cubes.",
      "Couvre d'eau et laisse mijoter 15 min.",
      "Retire du feu, ajoute le bloc de pâte de curry cassé en morceaux et mélange jusqu'à dissolution complète.",
      "Laisse épaissir à feu doux 10 min en remuant, puis sers sur du riz."
    ],
    "tip": "Astuce : retire la casserole du feu avant d'ajouter la pâte de curry pour éviter les grumeaux."
  },
  {
    "id": "jp-katsu-curry",
    "name": "Katsu curry (porc pané et curry japonais)",
    "cuisine": "japonaise",
    "difficulty": "moyen",
    "time": 45,
    "servings": 4,
    "ingredients": [
      { "key": "porc", "qty": "4 escalopes de porc" },
      { "key": "farine", "qty": "3 c. à soupe de farine" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "panko", "qty": "100 g de panko" },
      { "key": "pâte de curry japonais", "qty": "1/2 boîte de pâte de curry japonais" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "carottes", "qty": "1 carotte" },
      { "key": "riz", "qty": "4 bols de riz" }
    ],
    "steps": [
      "Prépare un curry japonais classique avec l'oignon, la carotte, de l'eau et la pâte de curry.",
      "Pendant ce temps, pane les escalopes (farine, œuf, panko).",
      "Fais-les frire jusqu'à ce qu'elles soient bien dorées et croustillantes.",
      "Coupe le porc pané en tranches.",
      "Sers le riz nappé de curry, avec les tranches de porc pané par-dessus."
    ],
    "tip": "Astuce : laisse reposer la viande panée 1 min sur du papier absorbant avant de trancher, pour qu'elle reste croustillante."
  },
  {
    "id": "jp-curry-legumes",
    "name": "Curry japonais aux légumes",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 35,
    "servings": 4,
    "ingredients": [
      { "key": "pommes de terre", "qty": "2 pommes de terre" },
      { "key": "carottes", "qty": "2 carottes" },
      { "key": "aubergine", "qty": "1 aubergine" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "pâte de curry japonais", "qty": "1/2 boîte de pâte de curry japonais" },
      { "key": "riz", "qty": "4 bols de riz" }
    ],
    "steps": [
      "Fais revenir l'oignon dans un peu d'huile.",
      "Ajoute tous les légumes coupés en cubes et fais revenir 3 min.",
      "Couvre d'eau et laisse mijoter 15 min jusqu'à ce que les légumes soient tendres.",
      "Retire du feu, ajoute la pâte de curry et mélange bien.",
      "Laisse épaissir 5-10 min à feu doux avant de servir sur du riz."
    ],
    "tip": "Astuce : varie les légumes selon la saison, ce curry s'adapte à tout ce que tu as."
  },
  {
    "id": "jp-sukiyaki",
    "name": "Sukiyaki",
    "cuisine": "japonaise",
    "difficulty": "moyen",
    "time": 35,
    "servings": 4,
    "ingredients": [
      { "key": "bœuf", "qty": "400 g de bœuf très fin" },
      { "key": "chou chinois", "qty": "1/2 chou chinois" },
      { "key": "poireaux", "qty": "2 poireaux" },
      { "key": "champignons", "qty": "une poignée de champignons" },
      { "key": "tofu", "qty": "200 g de tofu ferme" },
      { "key": "sauce soja", "qty": "5 c. à soupe de sauce soja" },
      { "key": "sucre", "qty": "3 c. à soupe de sucre" },
      { "key": "mirin", "qty": "3 c. à soupe de mirin" },
      { "key": "œufs", "qty": "4 œufs (pour tremper, facultatif)" }
    ],
    "steps": [
      "Coupe tous les légumes et le tofu en morceaux, dispose-les dans une grande poêle ou une marmite peu profonde.",
      "Mélange la sauce soja, le sucre et le mirin pour la sauce warishita.",
      "Fais revenir rapidement le bœuf dans la poêle.",
      "Ajoute les légumes, le tofu et la sauce, laisse mijoter 10-15 min à feu moyen.",
      "Sers chaud, en trempant éventuellement chaque bouchée dans un œuf battu cru très frais."
    ],
    "tip": "Astuce : ce plat se mange traditionnellement directement dans le plat de cuisson, posé sur la table."
  },
  {
    "id": "jp-shabu-shabu",
    "name": "Shabu-shabu",
    "cuisine": "japonaise",
    "difficulty": "moyen",
    "time": 30,
    "servings": 4,
    "ingredients": [
      { "key": "bœuf", "qty": "400 g de bœuf très fin" },
      { "key": "chou chinois", "qty": "1/2 chou chinois" },
      { "key": "champignons", "qty": "une poignée de champignons" },
      { "key": "tofu", "qty": "200 g de tofu" },
      { "key": "bouillon dashi", "qty": "1,5 L de bouillon dashi" },
      { "key": "sauce soja", "qty": "4 c. à soupe de sauce soja" },
      { "key": "citron", "qty": "1 citron (pour une sauce ponzu maison)" }
    ],
    "steps": [
      "Fais chauffer le bouillon dashi dans une marmite posée sur un réchaud de table (ou sur la cuisinière).",
      "Dispose les légumes, le tofu et la viande sur des assiettes autour.",
      "Mélange la sauce soja et le jus de citron pour une sauce façon ponzu.",
      "Chacun trempe une fine tranche de bœuf ou un légume dans le bouillon frémissant quelques secondes.",
      "Trempe ensuite dans la sauce avant de déguster."
    ],
    "tip": "Astuce : 'shabu-shabu' imite le bruit de la viande qu'on agite dans le bouillon."
  },
  {
    "id": "jp-yosenabe",
    "name": "Yosenabe (hot pot aux fruits de mer)",
    "cuisine": "japonaise",
    "difficulty": "moyen",
    "time": 35,
    "servings": 4,
    "ingredients": [
      { "key": "crevettes", "qty": "300 g de crevettes" },
      { "key": "saumon", "qty": "200 g de saumon" },
      { "key": "chou chinois", "qty": "1/2 chou chinois" },
      { "key": "champignons", "qty": "une poignée de champignons" },
      { "key": "tofu", "qty": "200 g de tofu" },
      { "key": "bouillon dashi", "qty": "1,5 L de bouillon dashi" },
      { "key": "sauce soja", "qty": "3 c. à soupe de sauce soja" }
    ],
    "steps": [
      "Porte le bouillon dashi à frémissement dans une grande marmite.",
      "Assaisonne avec la sauce soja et un peu de mirin.",
      "Ajoute le chou et les champignons, laisse cuire 5 min.",
      "Ajoute les fruits de mer et le tofu, laisse pocher 5-8 min jusqu'à cuisson.",
      "Sers directement dans la marmite, bien chaud."
    ],
    "tip": "Astuce : varie les fruits de mer selon ce que tu trouves de frais."
  },
  {
    "id": "jp-yakitori-poulet",
    "name": "Yakitori de poulet",
    "cuisine": "japonaise",
    "difficulty": "moyen",
    "time": 25,
    "servings": 3,
    "ingredients": [
      { "key": "poulet", "qty": "400 g de cuisses de poulet" },
      { "key": "oignons verts", "qty": "4 oignons verts" },
      { "key": "sauce soja", "qty": "4 c. à soupe de sauce soja" },
      { "key": "mirin", "qty": "3 c. à soupe de mirin" },
      { "key": "sucre", "qty": "2 c. à soupe de sucre" }
    ],
    "steps": [
      "Coupe le poulet et les oignons verts en morceaux de taille égale.",
      "Enfile-les en alternance sur des brochettes en bois (trempées dans l'eau avant).",
      "Mélange la sauce soja, le mirin et le sucre, fais réduire légèrement dans une casserole.",
      "Fais griller les brochettes à la poêle ou au grill, en badigeonnant régulièrement de sauce.",
      "Retourne régulièrement jusqu'à ce que le poulet soit bien cuit et caramélisé."
    ],
    "tip": "Astuce : badigeonne la sauce en plusieurs couches fines plutôt qu'une seule épaisse."
  },
  {
    "id": "jp-yasai-yakitori",
    "name": "Yasai yakitori (brochettes de légumes)",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 20,
    "servings": 3,
    "ingredients": [
      { "key": "poivron", "qty": "2 poivrons" },
      { "key": "champignons", "qty": "une poignée de champignons" },
      { "key": "courgette", "qty": "1 courgette" },
      { "key": "sauce soja", "qty": "3 c. à soupe de sauce soja" },
      { "key": "mirin", "qty": "2 c. à soupe de mirin" },
      { "key": "huile de sésame", "qty": "1 c. à soupe d'huile de sésame" }
    ],
    "steps": [
      "Coupe les légumes en morceaux de taille égale.",
      "Enfile-les sur des brochettes en alternant les couleurs.",
      "Mélange la sauce soja, le mirin et l'huile de sésame.",
      "Badigeonne les brochettes et fais-les griller à la poêle 8-10 min en tournant régulièrement.",
      "Badigeonne encore un peu de sauce avant de servir."
    ],
    "tip": "Astuce : coupe les légumes à peu près à la même épaisseur pour une cuisson homogène."
  },
  {
    "id": "jp-tsukune",
    "name": "Tsukune (boulettes de poulet grillées)",
    "cuisine": "japonaise",
    "difficulty": "moyen",
    "time": 30,
    "servings": 3,
    "ingredients": [
      { "key": "poulet", "qty": "400 g de poulet haché" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "farine", "qty": "2 c. à soupe de fécule de maïs" },
      { "key": "sauce soja", "qty": "3 c. à soupe de sauce soja" },
      { "key": "mirin", "qty": "2 c. à soupe de mirin" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" }
    ],
    "steps": [
      "Mélange le poulet haché, l'œuf, les oignons verts ciselés et la fécule.",
      "Forme des petites boulettes allongées et enfile-les sur des brochettes si tu veux.",
      "Fais-les dorer à la poêle 4-5 min de chaque côté.",
      "Mélange la sauce soja, le mirin et le sucre, verse dans la poêle.",
      "Laisse réduire 3-4 min en retournant les boulettes pour bien les enrober."
    ],
    "tip": "Astuce : mouille-toi légèrement les mains pour former les boulettes sans que ça colle."
  },
  {
    "id": "jp-tempura-legumes",
    "name": "Tempura de légumes",
    "cuisine": "japonaise",
    "difficulty": "difficile",
    "time": 30,
    "servings": 3,
    "ingredients": [
      { "key": "aubergine", "qty": "1 aubergine" },
      { "key": "courgette", "qty": "1 courgette" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "farine", "qty": "120 g de farine" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "sel", "qty": "sel" }
    ],
    "steps": [
      "Coupe tous les légumes en tranches fines.",
      "Mélange rapidement la farine, l'œuf et de l'eau très froide, la pâte doit rester grumeleuse.",
      "Fais chauffer un grand bain d'huile neutre.",
      "Trempe les légumes dans la pâte et fais-les frire 2-3 min jusqu'à ce qu'ils soient légers et dorés.",
      "Égoutte sur du papier absorbant, sale légèrement et sers aussitôt."
    ],
    "tip": "Astuce : ne mélange pas trop la pâte, de petits grumeaux donnent un tempura plus croustillant."
  },
  {
    "id": "jp-tempura-crevettes",
    "name": "Tempura de crevettes",
    "cuisine": "japonaise",
    "difficulty": "difficile",
    "time": 30,
    "servings": 3,
    "ingredients": [
      { "key": "crevettes", "qty": "12 grosses crevettes" },
      { "key": "farine", "qty": "120 g de farine" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "bouillon dashi", "qty": "10 cl de bouillon dashi" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" }
    ],
    "steps": [
      "Décortique les crevettes en gardant la queue, incise légèrement le ventre pour qu'elles restent droites à la cuisson.",
      "Prépare une pâte à tempura avec la farine, l'œuf et de l'eau glacée.",
      "Trempe les crevettes dans la pâte.",
      "Fais-les frire 2 min dans l'huile bien chaude jusqu'à ce qu'elles soient dorées.",
      "Prépare une sauce tentsuyu avec le dashi et la sauce soja pour tremper."
    ],
    "tip": "Astuce : de l'eau glacée pour la pâte garantit un tempura plus léger et croustillant."
  },
  {
    "id": "jp-maki-concombre-avocat",
    "name": "Maki concombre-avocat",
    "cuisine": "japonaise",
    "difficulty": "moyen",
    "time": 30,
    "servings": 3,
    "ingredients": [
      { "key": "riz à sushi", "qty": "300 g de riz à sushi cuit" },
      { "key": "nori", "qty": "4 feuilles de nori" },
      { "key": "concombre", "qty": "1 concombre" },
      { "key": "avocat", "qty": "1 avocat" },
      { "key": "vinaigre de riz", "qty": "2 c. à soupe de vinaigre de riz" }
    ],
    "steps": [
      "Assaisonne le riz cuit encore tiède avec le vinaigre de riz et un peu de sucre et de sel.",
      "Coupe le concombre et l'avocat en bâtonnets fins.",
      "Pose une feuille de nori sur une natte en bambou (ou un torchon propre), étale le riz en couche fine.",
      "Dépose les bâtonnets de concombre et d'avocat sur un bord.",
      "Roule fermement à l'aide de la natte, puis coupe en tronçons avec un couteau humide."
    ],
    "tip": "Astuce : humidifie la lame du couteau entre chaque coupe pour des tranches bien nettes."
  },
  {
    "id": "jp-california-roll",
    "name": "California roll simplifié",
    "cuisine": "japonaise",
    "difficulty": "moyen",
    "time": 35,
    "servings": 3,
    "ingredients": [
      { "key": "riz à sushi", "qty": "300 g de riz à sushi cuit" },
      { "key": "nori", "qty": "4 feuilles de nori" },
      { "key": "avocat", "qty": "1 avocat" },
      { "key": "concombre", "qty": "1 concombre" },
      { "key": "surimi", "qty": "150 g de surimi (bâtonnets de crabe)" },
      { "key": "mayonnaise", "qty": "2 c. à soupe de mayonnaise" },
      { "key": "vinaigre de riz", "qty": "2 c. à soupe de vinaigre de riz" }
    ],
    "steps": [
      "Assaisonne le riz avec le vinaigre de riz, un peu de sucre et de sel.",
      "Pose la feuille de nori sur la natte, étale le riz dessus puis retourne-la (riz à l'extérieur).",
      "Dépose l'avocat, le concombre en bâtonnets, le surimi et un filet de mayonnaise.",
      "Roule fermement à l'aide de la natte.",
      "Coupe en tronçons avec un couteau humide."
    ],
    "tip": "Astuce : pour le riz à l'extérieur, couvre la natte d'un film alimentaire avant de rouler."
  },
  {
    "id": "jp-chirashi",
    "name": "Chirashi simplifié",
    "cuisine": "japonaise",
    "difficulty": "moyen",
    "time": 30,
    "servings": 2,
    "ingredients": [
      { "key": "riz à sushi", "qty": "2 bols de riz à sushi" },
      { "key": "saumon", "qty": "200 g de saumon (fumé ou cuit)" },
      { "key": "avocat", "qty": "1 avocat" },
      { "key": "concombre", "qty": "1/2 concombre" },
      { "key": "œufs", "qty": "2 œufs (en fine omelette)" },
      { "key": "vinaigre de riz", "qty": "2 c. à soupe de vinaigre de riz" }
    ],
    "steps": [
      "Assaisonne le riz chaud avec le vinaigre de riz, un peu de sucre et de sel.",
      "Fais une fine omelette avec les œufs et coupe-la en lanières.",
      "Coupe le saumon, l'avocat et le concombre en tranches ou en dés.",
      "Répartis le riz assaisonné dans des bols.",
      "Dispose joliment tous les ingrédients par-dessus."
    ],
    "tip": "Astuce : varie les garnitures selon ce que tu as, chirashi veut dire 'éparpillé' en japonais."
  },
  {
    "id": "jp-temaki",
    "name": "Temaki maison (sushi roulé à la main)",
    "cuisine": "japonaise",
    "difficulty": "moyen",
    "time": 30,
    "servings": 4,
    "ingredients": [
      { "key": "riz à sushi", "qty": "400 g de riz à sushi cuit" },
      { "key": "nori", "qty": "8 feuilles de nori entières" },
      { "key": "saumon", "qty": "200 g de saumon" },
      { "key": "avocat", "qty": "1 avocat" },
      { "key": "concombre", "qty": "1 concombre" },
      { "key": "mayonnaise", "qty": "2 c. à soupe de mayonnaise" }
    ],
    "steps": [
      "Assaisonne le riz avec du vinaigre de riz, du sucre et du sel.",
      "Coupe le saumon, l'avocat et le concombre en bâtonnets.",
      "Dispose tous les ingrédients sur la table pour que chacun compose son temaki.",
      "Prends une demi-feuille de nori, dépose du riz et les garnitures sur un coin.",
      "Roule en forme de cône et déguste aussitôt."
    ],
    "tip": "Astuce : prépare tous les ingrédients à l'avance, c'est un plat convivial à assembler ensemble."
  },
  {
    "id": "jp-sunomono",
    "name": "Sunomono (salade de concombre vinaigrée)",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 15,
    "servings": 3,
    "ingredients": [
      { "key": "concombre", "qty": "2 concombres" },
      { "key": "vinaigre de riz", "qty": "4 c. à soupe de vinaigre de riz" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" },
      { "key": "sel", "qty": "1/2 c. à café de sel" },
      { "key": "graines de sésame", "qty": "1 c. à soupe de graines de sésame" }
    ],
    "steps": [
      "Coupe les concombres en tranches très fines.",
      "Sale-les légèrement et laisse dégorger 10 min, puis presse pour retirer l'eau.",
      "Mélange le vinaigre de riz, le sucre et une pincée de sel.",
      "Mélange le concombre avec cette sauce.",
      "Parsème de graines de sésame avant de servir bien frais."
    ],
    "tip": "Astuce : presser le concombre après dégorgeage évite une salade trop liquide."
  },
  {
    "id": "jp-goma-ae",
    "name": "Goma-ae (épinards sauce sésame)",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 15,
    "servings": 3,
    "ingredients": [
      { "key": "épinards", "qty": "300 g d'épinards frais" },
      { "key": "graines de sésame", "qty": "3 c. à soupe de graines de sésame" },
      { "key": "sauce soja", "qty": "1 c. à soupe de sauce soja" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" }
    ],
    "steps": [
      "Fais blanchir les épinards 1-2 min dans l'eau bouillante, puis passe-les sous l'eau froide.",
      "Presse-les bien pour retirer l'excès d'eau et coupe-les en tronçons.",
      "Écrase les graines de sésame grillées au mortier (ou mixe-les grossièrement).",
      "Mélange-les avec la sauce soja et le sucre pour faire la sauce.",
      "Mélange les épinards avec la sauce juste avant de servir."
    ],
    "tip": "Astuce : fais légèrement griller les graines de sésame à sec pour plus de goût."
  },
  {
    "id": "jp-salade-chou",
    "name": "Salade de chou japonaise",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 15,
    "servings": 4,
    "ingredients": [
      { "key": "chou", "qty": "1/2 chou blanc" },
      { "key": "carottes", "qty": "1 carotte" },
      { "key": "mayonnaise", "qty": "3 c. à soupe de mayonnaise" },
      { "key": "vinaigre de riz", "qty": "1 c. à soupe de vinaigre de riz" },
      { "key": "sucre", "qty": "1 c. à café de sucre" }
    ],
    "steps": [
      "Émince très finement le chou et râpe la carotte.",
      "Sale légèrement et laisse reposer 10 min, puis presse pour retirer l'eau.",
      "Mélange la mayonnaise, le vinaigre de riz et le sucre.",
      "Mélange le chou et la carotte avec la sauce.",
      "Laisse reposer 10 min au frais avant de servir."
    ],
    "tip": "Astuce : plus le chou est émincé finement, plus la salade sera agréable à manger."
  },
  {
    "id": "jp-onigiri-saumon",
    "name": "Onigiri au saumon grillé",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 25,
    "servings": 4,
    "ingredients": [
      { "key": "riz à sushi", "qty": "400 g de riz à sushi cuit" },
      { "key": "saumon", "qty": "150 g de saumon" },
      { "key": "nori", "qty": "2 feuilles de nori" },
      { "key": "sel", "qty": "sel" }
    ],
    "steps": [
      "Fais griller ou poêler le saumon jusqu'à ce qu'il soit bien cuit, puis émiette-le.",
      "Mouille-toi les mains avec de l'eau salée.",
      "Prends une poignée de riz, forme un creux et ajoute le saumon émietté.",
      "Referme en boule ou en triangle bien tassé.",
      "Enroule une bande de nori autour de chaque onigiri."
    ],
    "tip": "Astuce : laisse un peu refroidir le saumon avant de former les onigiri."
  },
  {
    "id": "jp-onigiri-umeboshi",
    "name": "Onigiri à l'umeboshi",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 15,
    "servings": 4,
    "ingredients": [
      { "key": "riz à sushi", "qty": "400 g de riz à sushi cuit" },
      { "key": "umeboshi", "qty": "4 umeboshi (prunes salées japonaises)" },
      { "key": "nori", "qty": "2 feuilles de nori" },
      { "key": "sel", "qty": "sel" }
    ],
    "steps": [
      "Mouille-toi les mains avec de l'eau salée.",
      "Prends une poignée de riz, forme un creux.",
      "Dénoyaute une umeboshi et place-la au centre.",
      "Referme le riz en boule ou en triangle bien tassé.",
      "Enroule une bande de nori autour."
    ],
    "tip": "Astuce : l'umeboshi est très acidulée et salée, une petite quantité suffit."
  },
  {
    "id": "jp-onigiri-okaka",
    "name": "Onigiri okaka (bonite séchée et soja)",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 15,
    "servings": 4,
    "ingredients": [
      { "key": "riz à sushi", "qty": "400 g de riz à sushi cuit" },
      { "key": "katsuobushi", "qty": "1 petit sachet de katsuobushi (bonite séchée)" },
      { "key": "sauce soja", "qty": "1 c. à soupe de sauce soja" },
      { "key": "nori", "qty": "2 feuilles de nori" }
    ],
    "steps": [
      "Mélange le katsuobushi avec la sauce soja dans un petit bol.",
      "Mouille-toi les mains avec de l'eau salée.",
      "Prends une poignée de riz, forme un creux, ajoute un peu de la préparation.",
      "Referme en boule ou en triangle bien tassé.",
      "Enroule une bande de nori autour."
    ],
    "tip": "Astuce : le katsuobushi donne un petit goût fumé très caractéristique."
  },
  {
    "id": "jp-yaki-udon",
    "name": "Yaki udon (udon sautées)",
    "cuisine": "japonaise",
    "difficulty": "moyen",
    "time": 25,
    "servings": 3,
    "ingredients": [
      { "key": "nouilles udon", "qty": "300 g de nouilles udon" },
      { "key": "porc", "qty": "200 g de porc émincé" },
      { "key": "chou", "qty": "1/4 de chou" },
      { "key": "carottes", "qty": "1 carotte" },
      { "key": "sauce soja", "qty": "3 c. à soupe de sauce soja" },
      { "key": "sauce huître", "qty": "1 c. à soupe de sauce d'huître" },
      { "key": "huile de sésame", "qty": "1 c. à soupe d'huile de sésame" }
    ],
    "steps": [
      "Fais cuire les nouilles udon selon le paquet, égoutte-les.",
      "Fais revenir le porc émincé à feu vif 3-4 min.",
      "Ajoute le chou et la carotte en lanières, fais sauter 3 min.",
      "Ajoute les nouilles, la sauce soja et la sauce d'huître.",
      "Mélange bien à feu vif 2 min et termine avec l'huile de sésame."
    ],
    "tip": "Astuce : les nouilles udon fraîches ou surgelées cuisent très vite, surveille bien le temps."
  },
  {
    "id": "jp-zaru-soba",
    "name": "Zaru soba (nouilles soba froides)",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 20,
    "servings": 2,
    "ingredients": [
      { "key": "nouilles soba", "qty": "200 g de nouilles soba" },
      { "key": "bouillon dashi", "qty": "15 cl de bouillon dashi" },
      { "key": "sauce soja", "qty": "4 c. à soupe de sauce soja" },
      { "key": "mirin", "qty": "2 c. à soupe de mirin" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "nori", "qty": "1 feuille de nori" }
    ],
    "steps": [
      "Fais cuire les nouilles soba selon le paquet.",
      "Égoutte-les et rince-les immédiatement à l'eau froide pour stopper la cuisson.",
      "Mélange le dashi, la sauce soja et le mirin pour la sauce de trempage.",
      "Dresse les nouilles froides sur une assiette avec des bandes de nori.",
      "Sers avec la sauce froide à part, pour y tremper les nouilles."
    ],
    "tip": "Astuce : bien rincer les nouilles à l'eau froide est indispensable pour une texture ferme."
  },
  {
    "id": "jp-nikomi-udon",
    "name": "Nikomi udon (udon mijotées)",
    "cuisine": "japonaise",
    "difficulty": "moyen",
    "time": 30,
    "servings": 2,
    "ingredients": [
      { "key": "nouilles udon", "qty": "300 g de nouilles udon" },
      { "key": "bouillon dashi", "qty": "1 L de bouillon dashi" },
      { "key": "poulet", "qty": "150 g de poulet" },
      { "key": "poireaux", "qty": "1 poireau" },
      { "key": "champignons", "qty": "une poignée de champignons" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "pâte miso", "qty": "1 c. à soupe de pâte miso" }
    ],
    "steps": [
      "Fais chauffer le dashi dans une casserole.",
      "Ajoute le poulet coupé en morceaux et laisse mijoter 10 min.",
      "Ajoute le poireau émincé et les champignons, laisse cuire 5 min.",
      "Ajoute les nouilles udon crues directement dans le bouillon et laisse mijoter selon le paquet.",
      "Casse les œufs par-dessus en fin de cuisson et laisse pocher 2-3 min avant de servir bien chaud."
    ],
    "tip": "Astuce : fais cuire les nouilles directement dans le bouillon, elles l'épaissiront légèrement."
  },
  {
    "id": "jp-soba-legumes",
    "name": "Soba sautées aux légumes",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 20,
    "servings": 2,
    "ingredients": [
      { "key": "nouilles soba", "qty": "200 g de nouilles soba" },
      { "key": "carottes", "qty": "1 carotte" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "chou", "qty": "1/4 de chou" },
      { "key": "sauce soja", "qty": "3 c. à soupe de sauce soja" },
      { "key": "huile de sésame", "qty": "1 c. à soupe d'huile de sésame" }
    ],
    "steps": [
      "Fais cuire les nouilles soba selon le paquet, égoutte-les.",
      "Fais revenir les légumes coupés en lanières 4-5 min à feu vif.",
      "Ajoute les nouilles et la sauce soja.",
      "Mélange bien 2 min à feu vif.",
      "Termine avec un filet d'huile de sésame."
    ],
    "tip": "Astuce : ne surcuis pas les soba, elles deviennent vite pâteuses."
  },
  {
    "id": "jp-yakisoba",
    "name": "Yakisoba",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 20,
    "servings": 3,
    "ingredients": [
      { "key": "nouilles yakisoba", "qty": "300 g de nouilles yakisoba (ou nouilles chinoises fines)" },
      { "key": "porc", "qty": "200 g de porc émincé" },
      { "key": "chou", "qty": "1/4 de chou" },
      { "key": "carottes", "qty": "1 carotte" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "ketchup", "qty": "1 c. à soupe de ketchup" },
      { "key": "sucre", "qty": "1 c. à café de sucre" }
    ],
    "steps": [
      "Fais cuire les nouilles rapidement dans l'eau bouillante, égoutte-les.",
      "Fais revenir le porc émincé 3-4 min.",
      "Ajoute le chou et la carotte en lanières, fais sauter 3 min.",
      "Ajoute les nouilles, la sauce soja, le ketchup et le sucre.",
      "Mélange bien à feu vif 2-3 min et sers aussitôt."
    ],
    "tip": "Astuce : le mélange sauce soja-ketchup imite bien la sauce yakisoba traditionnelle."
  },
  {
    "id": "jp-kitsune-udon",
    "name": "Kitsune udon (udon au tofu frit sucré)",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 20,
    "servings": 2,
    "ingredients": [
      { "key": "nouilles udon", "qty": "300 g de nouilles udon" },
      { "key": "bouillon dashi", "qty": "1 L de bouillon dashi" },
      { "key": "tofu frit sucré", "qty": "2 morceaux de tofu frit sucré (abura-age)" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "mirin", "qty": "2 c. à soupe de mirin" },
      { "key": "oignons verts", "qty": "2 oignons verts" }
    ],
    "steps": [
      "Fais chauffer le dashi avec la sauce soja et le mirin.",
      "Ajoute le tofu frit sucré et laisse mijoter 5 min.",
      "Fais cuire les nouilles udon selon le paquet, égoutte-les.",
      "Dresse les nouilles dans un bol, verse le bouillon chaud par-dessus.",
      "Dépose le tofu frit et parsème d'oignons verts."
    ],
    "tip": "Astuce : le tofu frit sucré se trouve en épicerie asiatique, déjà prêt à mijoter."
  },
  {
    "id": "jp-okonomiyaki",
    "name": "Okonomiyaki",
    "cuisine": "japonaise",
    "difficulty": "difficile",
    "time": 35,
    "servings": 3,
    "ingredients": [
      { "key": "chou", "qty": "1/2 chou" },
      { "key": "farine", "qty": "150 g de farine" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "lardons", "qty": "150 g de lardons" },
      { "key": "bouillon dashi", "qty": "10 cl de bouillon dashi" },
      { "key": "sauce tonkatsu", "qty": "sauce tonkatsu (ou okonomiyaki)" },
      { "key": "mayonnaise", "qty": "mayonnaise" },
      { "key": "katsuobushi", "qty": "un peu de katsuobushi" }
    ],
    "steps": [
      "Émince finement le chou.",
      "Mélange la farine, les œufs et le dashi pour obtenir une pâte, puis incorpore le chou.",
      "Verse la pâte dans une poêle bien chaude et huilée, en formant une galette épaisse.",
      "Dépose les lardons dessus, fais cuire 5-6 min puis retourne délicatement.",
      "Laisse cuire encore 5-6 min, puis nappe de sauce tonkatsu, de mayonnaise et de katsuobushi."
    ],
    "tip": "Astuce : retourne la galette avec deux grandes spatules pour éviter qu'elle se casse."
  },
  {
    "id": "jp-takoyaki",
    "name": "Takoyaki (ou boulettes façon takoyaki à la poêle)",
    "cuisine": "japonaise",
    "difficulty": "difficile",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "farine", "qty": "150 g de farine" },
      { "key": "bouillon dashi", "qty": "40 cl de bouillon dashi" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "crevettes", "qty": "150 g de petites crevettes (ou poulpe cuit)" },
      { "key": "chou", "qty": "quelques feuilles de chou émincées" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "sauce tonkatsu", "qty": "sauce tonkatsu" },
      { "key": "mayonnaise", "qty": "mayonnaise" }
    ],
    "steps": [
      "Mélange la farine, le dashi et les œufs pour obtenir une pâte liquide.",
      "Si tu as une poêle à takoyaki, huile bien les alvéoles et verse la pâte ; sinon forme des petites galettes rondes dans une poêle classique.",
      "Ajoute un petit morceau de crevette, du chou émincé et des oignons verts dans chaque portion.",
      "Fais cuire en tournant régulièrement (ou en retournant à la spatule) jusqu'à ce que ce soit doré partout.",
      "Nappe de sauce tonkatsu et de mayonnaise, parsème de katsuobushi."
    ],
    "tip": "Astuce : sans moule spécial, des petites galettes épaisses à la poêle donnent un résultat tout aussi gourmand."
  },
  {
    "id": "jp-mochi",
    "name": "Mochi maison",
    "cuisine": "japonaise",
    "difficulty": "difficile",
    "time": 40,
    "servings": 6,
    "ingredients": [
      { "key": "farine de riz gluant", "qty": "200 g de farine de riz gluant (mochiko)" },
      { "key": "sucre", "qty": "80 g de sucre" },
      { "key": "pâte de haricots rouges sucrée", "qty": "150 g de pâte de haricots rouges sucrée (anko)" },
      { "key": "fécule de maïs", "qty": "fécule de maïs pour le façonnage" }
    ],
    "steps": [
      "Mélange la farine de riz gluant, le sucre et de l'eau dans un bol résistant à la chaleur.",
      "Fais cuire au micro-ondes par tranches de 2 min en mélangeant entre chaque, jusqu'à obtenir une pâte translucide et élastique.",
      "Saupoudre un plan de travail de fécule de maïs, dépose la pâte encore chaude.",
      "Divise en petites portions, aplatis chacune et dépose une boule d'anko au centre.",
      "Referme bien la pâte autour de la garniture en pinçant les bords."
    ],
    "tip": "Astuce : travaille la pâte pendant qu'elle est encore tiède, elle devient vite difficile à manipuler en refroidissant."
  },
  {
    "id": "jp-dorayaki",
    "name": "Dorayaki",
    "cuisine": "japonaise",
    "difficulty": "moyen",
    "time": 30,
    "servings": 4,
    "ingredients": [
      { "key": "farine", "qty": "150 g de farine" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "sucre", "qty": "60 g de sucre" },
      { "key": "miel", "qty": "1 c. à soupe de miel" },
      { "key": "levure chimique", "qty": "1/2 c. à café de levure chimique" },
      { "key": "pâte de haricots rouges sucrée", "qty": "200 g de pâte de haricots rouges sucrée (anko)" }
    ],
    "steps": [
      "Fouette les œufs avec le sucre et le miel jusqu'à ce que le mélange blanchisse.",
      "Ajoute la farine et la levure, mélange jusqu'à obtenir une pâte lisse.",
      "Laisse reposer 15 min.",
      "Fais cuire de petites crêpes épaisses à la poêle, 1-2 min par face.",
      "Tartine une face d'anko et referme avec une deuxième petite crêpe."
    ],
    "tip": "Astuce : laisse reposer la pâte, les dorayaki seront plus moelleux."
  },
  {
    "id": "jp-purin",
    "name": "Purin (flan japonais)",
    "cuisine": "japonaise",
    "difficulty": "moyen",
    "time": 45,
    "servings": 4,
    "ingredients": [
      { "key": "lait", "qty": "50 cl de lait" },
      { "key": "œufs", "qty": "4 œufs" },
      { "key": "sucre", "qty": "100 g de sucre" },
      { "key": "vanille", "qty": "1 c. à café d'extrait de vanille" }
    ],
    "steps": [
      "Fais un caramel avec une partie du sucre et un peu d'eau, verse-le dans le fond de ramequins.",
      "Fouette les œufs, le reste du sucre, le lait tiède et la vanille.",
      "Verse la préparation dans les ramequins caramélisés.",
      "Fais cuire au bain-marie au four à 150°C pendant 30-35 min.",
      "Laisse refroidir puis réfrigère au moins 2h avant de démouler."
    ],
    "tip": "Astuce : le bain-marie évite que le flan ne devienne caoutchouteux à la cuisson."
  },
  {
    "id": "jp-dango",
    "name": "Dango (boulettes de riz sucrées)",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 25,
    "servings": 4,
    "ingredients": [
      { "key": "farine de riz gluant", "qty": "200 g de farine de riz gluant" },
      { "key": "sucre", "qty": "2 c. à soupe de sucre" },
      { "key": "eau", "qty": "15 cl d'eau environ" }
    ],
    "steps": [
      "Mélange la farine de riz gluant, le sucre et l'eau jusqu'à obtenir une pâte souple.",
      "Forme des petites boules de la taille d'une bille.",
      "Fais-les cuire 3-4 min dans l'eau bouillante, elles remontent à la surface une fois prêtes.",
      "Passe-les immédiatement sous l'eau froide.",
      "Enfile 3-4 boules sur des brochettes en bois."
    ],
    "tip": "Astuce : passer les dango à l'eau froide les rend bien moelleux et évite qu'ils collent entre eux."
  },
  {
    "id": "jp-mitarashi-dango",
    "name": "Mitarashi dango (dango sauce sucrée-salée)",
    "cuisine": "japonaise",
    "difficulty": "moyen",
    "time": 30,
    "servings": 4,
    "ingredients": [
      { "key": "farine de riz gluant", "qty": "200 g de farine de riz gluant" },
      { "key": "sucre", "qty": "4 c. à soupe de sucre" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "fécule de maïs", "qty": "1 c. à soupe de fécule de maïs" }
    ],
    "steps": [
      "Prépare les dango comme la recette classique et enfile-les sur des brochettes.",
      "Mélange le sucre, la sauce soja, la fécule et un peu d'eau dans une casserole.",
      "Fais chauffer en remuant jusqu'à ce que la sauce épaississe et devienne brillante.",
      "Badigeonne généreusement les brochettes de dango avec la sauce.",
      "Passe-les 1 min à la poêle bien chaude pour légèrement caraméliser la sauce."
    ],
    "tip": "Astuce : remue sans arrêt la sauce pour éviter qu'elle n'attache au fond de la casserole."
  },
  {
    "id": "jp-taiyaki",
    "name": "Taiyaki simplifié",
    "cuisine": "japonaise",
    "difficulty": "moyen",
    "time": 30,
    "servings": 4,
    "ingredients": [
      { "key": "farine", "qty": "150 g de farine" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "lait", "qty": "20 cl de lait" },
      { "key": "sucre", "qty": "40 g de sucre" },
      { "key": "levure chimique", "qty": "1/2 c. à café de levure chimique" },
      { "key": "pâte de haricots rouges sucrée", "qty": "150 g de pâte de haricots rouges sucrée (anko)" }
    ],
    "steps": [
      "Mélange la farine, la levure et le sucre.",
      "Ajoute l'œuf et le lait, fouette jusqu'à obtenir une pâte lisse.",
      "Verse une couche de pâte dans un moule à taiyaki chaud et beurré (ou une poêle à blinis si tu n'en as pas).",
      "Ajoute une cuillère d'anko au centre, recouvre d'un peu de pâte.",
      "Fais cuire 2-3 min de chaque côté jusqu'à ce que ce soit doré."
    ],
    "tip": "Astuce : sans moule en forme de poisson, des petites galettes rondes fourrées fonctionnent tout aussi bien."
  },
  {
    "id": "jp-soupe-miso",
    "name": "Soupe miso classique",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 10,
    "servings": 2,
    "ingredients": [
      { "key": "bouillon dashi", "qty": "50 cl de bouillon dashi" },
      { "key": "pâte miso", "qty": "2 c. à soupe de pâte miso" },
      { "key": "tofu", "qty": "100 g de tofu" },
      { "key": "algue wakame", "qty": "1 c. à soupe d'algue wakame séchée" },
      { "key": "oignons verts", "qty": "1 oignon vert" }
    ],
    "steps": [
      "Fais chauffer le bouillon dashi sans le faire bouillir fort.",
      "Réhydrate l'algue wakame dans un peu d'eau, puis égoutte-la.",
      "Délaye la pâte miso dans une louche de bouillon chaud, puis reverse dans la casserole.",
      "Ajoute le tofu coupé en dés et l'algue.",
      "Parsème d'oignon vert ciselé avant de servir."
    ],
    "tip": "Astuce : ne fais jamais bouillir le miso à gros bouillons, il perdrait ses arômes."
  },
  {
    "id": "jp-soupe-miso-legumes",
    "name": "Soupe miso aux légumes",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 20,
    "servings": 3,
    "ingredients": [
      { "key": "bouillon dashi", "qty": "75 cl de bouillon dashi" },
      { "key": "pâte miso", "qty": "3 c. à soupe de pâte miso" },
      { "key": "daikon", "qty": "1/4 de daikon (ou radis blanc/navet)" },
      { "key": "carottes", "qty": "1 carotte" },
      { "key": "oignons verts", "qty": "2 oignons verts" }
    ],
    "steps": [
      "Fais chauffer le dashi et ajoute le daikon et la carotte coupés en fines lamelles.",
      "Laisse mijoter 10 min jusqu'à ce que les légumes soient tendres.",
      "Délaye la pâte miso dans une louche de bouillon chaud, puis reverse dans la casserole.",
      "Ne fais plus bouillir après avoir ajouté le miso.",
      "Parsème d'oignons verts avant de servir."
    ],
    "tip": "Astuce : remplace le daikon par du navet ou du radis blanc classique si besoin."
  },
  {
    "id": "jp-tonkatsu",
    "name": "Tonkatsu (porc pané frit)",
    "cuisine": "japonaise",
    "difficulty": "difficile",
    "time": 30,
    "servings": 3,
    "ingredients": [
      { "key": "porc", "qty": "3 escalopes de porc épaisses" },
      { "key": "farine", "qty": "3 c. à soupe de farine" },
      { "key": "œufs", "qty": "1 œuf" },
      { "key": "panko", "qty": "150 g de panko" },
      { "key": "sauce tonkatsu", "qty": "sauce tonkatsu" },
      { "key": "chou", "qty": "1/4 de chou (en accompagnement)" }
    ],
    "steps": [
      "Incise légèrement les bords du gras des escalopes pour éviter qu'elles se recourbent à la cuisson.",
      "Pane-les : farine, œuf battu, puis panko, en pressant bien pour que la chapelure adhère.",
      "Fais chauffer un bain d'huile neutre à feu moyen-vif.",
      "Fais frire 3-4 min de chaque côté jusqu'à ce que ce soit doré et bien cuit.",
      "Égoutte sur du papier absorbant, tranche et sers avec du chou émincé et la sauce tonkatsu."
    ],
    "tip": "Astuce : laisse reposer la viande 1 min hors de l'huile avant de la trancher, pour une panure plus croustillante."
  },
  {
    "id": "jp-karaage",
    "name": "Chicken karaage (poulet frit japonais)",
    "cuisine": "japonaise",
    "difficulty": "moyen",
    "time": 35,
    "servings": 3,
    "ingredients": [
      { "key": "poulet", "qty": "500 g de poulet (cuisses désossées)" },
      { "key": "sauce soja", "qty": "3 c. à soupe de sauce soja" },
      { "key": "gingembre", "qty": "1 cm de gingembre" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "fécule de maïs", "qty": "100 g de fécule de maïs" },
      { "key": "citron", "qty": "quartiers de citron" }
    ],
    "steps": [
      "Coupe le poulet en morceaux et fais-le mariner avec la sauce soja, le gingembre et l'ail râpés, au moins 20 min.",
      "Égoutte légèrement le poulet et enrobe chaque morceau de fécule de maïs.",
      "Fais chauffer un bain d'huile neutre.",
      "Fais frire les morceaux 4-5 min jusqu'à ce qu'ils soient dorés et croustillants.",
      "Égoutte sur du papier absorbant et sers avec des quartiers de citron."
    ],
    "tip": "Astuce : une double friture rapide (une première fois, puis une seconde quelques minutes après) rend le karaage encore plus croustillant."
  },
  {
    "id": "jp-agedashi-tofu",
    "name": "Agedashi tofu (tofu frit en bouillon)",
    "cuisine": "japonaise",
    "difficulty": "difficile",
    "time": 25,
    "servings": 3,
    "ingredients": [
      { "key": "tofu", "qty": "300 g de tofu ferme" },
      { "key": "fécule de maïs", "qty": "4 c. à soupe de fécule de maïs" },
      { "key": "bouillon dashi", "qty": "20 cl de bouillon dashi" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "mirin", "qty": "2 c. à soupe de mirin" },
      { "key": "oignons verts", "qty": "1 oignon vert" }
    ],
    "steps": [
      "Égoutte bien le tofu en le pressant entre deux linges, puis coupe-le en cubes.",
      "Enrobe chaque cube de fécule de maïs.",
      "Fais-les frire quelques minutes dans l'huile chaude jusqu'à ce qu'ils soient dorés.",
      "Fais chauffer le dashi avec la sauce soja et le mirin.",
      "Dépose le tofu frit dans un bol, verse le bouillon chaud par-dessus et parsème d'oignon vert."
    ],
    "tip": "Astuce : bien égoutter le tofu avant de le fariner évite les projections d'huile."
  },
  {
    "id": "jp-chawanmushi",
    "name": "Chawanmushi (flan salé aux œufs)",
    "cuisine": "japonaise",
    "difficulty": "difficile",
    "time": 30,
    "servings": 3,
    "ingredients": [
      { "key": "œufs", "qty": "3 œufs" },
      { "key": "bouillon dashi", "qty": "30 cl de bouillon dashi" },
      { "key": "sauce soja", "qty": "1 c. à soupe de sauce soja" },
      { "key": "crevettes", "qty": "6 petites crevettes" },
      { "key": "champignons", "qty": "quelques champignons" }
    ],
    "steps": [
      "Bats les œufs sans trop les faire mousser.",
      "Mélange avec le dashi tiède et la sauce soja.",
      "Filtre le mélange pour une texture bien lisse.",
      "Répartis les crevettes et les champignons dans des petits bols, verse le mélange aux œufs par-dessus.",
      "Fais cuire à la vapeur à feu doux, couvert, 15 min jusqu'à ce que le flan soit juste pris."
    ],
    "tip": "Astuce : une cuisson douce et couverte évite la formation de bulles dans le flan."
  },
  {
    "id": "jp-negimaki",
    "name": "Negimaki (bœuf roulé à l'oignon vert)",
    "cuisine": "japonaise",
    "difficulty": "moyen",
    "time": 25,
    "servings": 3,
    "ingredients": [
      { "key": "bœuf", "qty": "300 g de bœuf en fines tranches" },
      { "key": "oignons verts", "qty": "6 oignons verts" },
      { "key": "sauce soja", "qty": "3 c. à soupe de sauce soja" },
      { "key": "mirin", "qty": "2 c. à soupe de mirin" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" }
    ],
    "steps": [
      "Pose un ou deux oignons verts sur chaque tranche de bœuf et roule bien serré.",
      "Fixe si besoin avec un pique en bois.",
      "Fais dorer les rouleaux à la poêle sur toutes les faces.",
      "Mélange la sauce soja, le mirin et le sucre, verse dans la poêle.",
      "Laisse réduire 3-4 min en retournant pour bien enrober."
    ],
    "tip": "Astuce : des tranches de bœuf bien fines se roulent beaucoup plus facilement."
  },
  {
    "id": "jp-saumon-teriyaki",
    "name": "Saumon teriyaki",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 20,
    "servings": 2,
    "ingredients": [
      { "key": "saumon", "qty": "2 pavés de saumon" },
      { "key": "sauce soja", "qty": "3 c. à soupe de sauce soja" },
      { "key": "mirin", "qty": "2 c. à soupe de mirin" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" }
    ],
    "steps": [
      "Fais dorer le saumon côté peau dans une poêle chaude, 4 min.",
      "Retourne et laisse cuire encore 2-3 min.",
      "Mélange la sauce soja, le mirin et le sucre, verse dans la poêle.",
      "Laisse réduire 2-3 min en arrosant le saumon avec la sauce.",
      "Sers avec la sauce restante et du riz."
    ],
    "tip": "Astuce : ne retourne pas le saumon trop souvent, laisse-le bien dorer d'un côté d'abord."
  },
  {
    "id": "jp-saba-shioyaki",
    "name": "Saba shioyaki (maquereau grillé au sel)",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 20,
    "servings": 2,
    "ingredients": [
      { "key": "maquereau", "qty": "2 filets de maquereau" },
      { "key": "sel", "qty": "sel" },
      { "key": "citron", "qty": "1 citron" },
      { "key": "daikon", "qty": "un peu de daikon râpé (facultatif)" }
    ],
    "steps": [
      "Sale généreusement les filets de maquereau et laisse reposer 15 min.",
      "Éponge l'excès d'eau avec du papier absorbant.",
      "Fais griller ou poêler côté peau d'abord, 4-5 min.",
      "Retourne et termine la cuisson 3-4 min.",
      "Sers avec un quartier de citron et un peu de daikon râpé."
    ],
    "tip": "Astuce : saler à l'avance raffermit la chair et atténue l'odeur de poisson à la cuisson."
  },
  {
    "id": "jp-nikujaga",
    "name": "Nikujaga (ragoût de bœuf et pommes de terre)",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "bœuf", "qty": "300 g de bœuf fin" },
      { "key": "pommes de terre", "qty": "4 pommes de terre" },
      { "key": "carottes", "qty": "2 carottes" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "sauce soja", "qty": "4 c. à soupe de sauce soja" },
      { "key": "mirin", "qty": "3 c. à soupe de mirin" },
      { "key": "sucre", "qty": "2 c. à soupe de sucre" }
    ],
    "steps": [
      "Fais revenir l'oignon puis le bœuf émincé dans un peu d'huile.",
      "Ajoute les pommes de terre et carottes coupées en gros morceaux.",
      "Couvre d'eau, ajoute la sauce soja, le mirin et le sucre.",
      "Laisse mijoter à couvert 25-30 min jusqu'à ce que les légumes soient fondants.",
      "Laisse réduire quelques minutes à découvert avant de servir."
    ],
    "tip": "Astuce : un plat familial classique japonais, encore meilleur réchauffé le lendemain."
  },
  {
    "id": "jp-hiyayakko",
    "name": "Hiyayakko (tofu froid)",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 10,
    "servings": 2,
    "ingredients": [
      { "key": "tofu", "qty": "300 g de tofu soyeux bien froid" },
      { "key": "oignons verts", "qty": "2 oignons verts" },
      { "key": "gingembre", "qty": "1 cm de gingembre" },
      { "key": "sauce soja", "qty": "2 c. à soupe de sauce soja" },
      { "key": "katsuobushi", "qty": "un peu de katsuobushi (facultatif)" }
    ],
    "steps": [
      "Coupe le tofu bien froid en gros cubes et dispose-le dans une assiette.",
      "Parsème d'oignons verts ciselés et de gingembre râpé.",
      "Ajoute un peu de katsuobushi par-dessus si tu en as.",
      "Arrose généreusement de sauce soja.",
      "Sers immédiatement, bien frais."
    ],
    "tip": "Astuce : un tofu de bonne qualité, bien froid, fait toute la différence dans ce plat tout simple."
  },
  {
    "id": "jp-tamagoyaki",
    "name": "Tamagoyaki (omelette roulée japonaise)",
    "cuisine": "japonaise",
    "difficulty": "moyen",
    "time": 15,
    "servings": 2,
    "ingredients": [
      { "key": "œufs", "qty": "4 œufs" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" },
      { "key": "sauce soja", "qty": "1 c. à café de sauce soja" },
      { "key": "huile neutre", "qty": "un peu d'huile neutre" }
    ],
    "steps": [
      "Bats les œufs avec le sucre et la sauce soja.",
      "Huile légèrement une poêle rectangulaire (ou une petite poêle ronde) à feu moyen.",
      "Verse une fine couche d'œuf, et dès qu'elle commence à prendre, roule-la sur elle-même vers un bord.",
      "Pousse l'omelette roulée de l'autre côté, huile à nouveau et verse une nouvelle fine couche en la collant au rouleau précédent.",
      "Répète jusqu'à épuisement de l'appareil, puis tranche en morceaux."
    ],
    "tip": "Astuce : des couches fines et un feu modéré donnent un tamagoyaki bien régulier."
  },
  {
    "id": "jp-buta-shogayaki",
    "name": "Buta no shogayaki (porc sauté au gingembre)",
    "cuisine": "japonaise",
    "difficulty": "facile",
    "time": 20,
    "servings": 2,
    "ingredients": [
      { "key": "porc", "qty": "250 g de porc fin (échine ou filet)" },
      { "key": "gingembre", "qty": "2 cm de gingembre" },
      { "key": "sauce soja", "qty": "3 c. à soupe de sauce soja" },
      { "key": "mirin", "qty": "2 c. à soupe de mirin" },
      { "key": "sucre", "qty": "1 c. à soupe de sucre" },
      { "key": "chou", "qty": "1/4 de chou émincé (en accompagnement)" }
    ],
    "steps": [
      "Mélange la sauce soja, le mirin, le sucre et le gingembre râpé.",
      "Fais mariner le porc dans ce mélange 10 min.",
      "Fais chauffer un peu d'huile dans une poêle bien chaude.",
      "Fais revenir le porc avec sa marinade 4-5 min jusqu'à ce qu'il soit bien doré.",
      "Sers avec du chou cru émincé et du riz."
    ],
    "tip": "Astuce : une poêle bien chaude permet à la sauce de caraméliser sans trop réduire en eau."
  }
];
