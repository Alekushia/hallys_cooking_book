// Recettes francaise — générées/complétées pour Hally's Cooking Book
const RECIPES_FRANCAISE = [
  {
    "id": "quiche-lorraine",
    "name": "Quiche lorraine",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 45,
    "servings": 6,
    "ingredients": [
      { "key": "pain", "qty": "1 pâte brisée (ou faite maison)" },
      { "key": "lardons", "qty": "200 g de lardons" },
      { "key": "œufs", "qty": "3 œufs" },
      { "key": "crème fraîche", "qty": "20 cl de crème fraîche" },
      { "key": "lait", "qty": "10 cl de lait" },
      { "key": "sel", "qty": "sel, poivre, muscade" }
    ],
    "steps": [
      "Préchauffe le four à 200°C et étale la pâte dans un moule.",
      "Fais revenir les lardons 3 min à la poêle sans matière grasse.",
      "Dans un bol, fouette les œufs, la crème et le lait avec sel, poivre et muscade.",
      "Répartis les lardons sur la pâte puis verse l'appareil aux œufs.",
      "Enfourne 30 min jusqu'à ce que la quiche soit bien dorée."
    ],
    "tip": "Astuce : pique le fond de pâte à la fourchette pour éviter qu'elle gonfle."
  },
  {
    "id": "ratatouille",
    "name": "Ratatouille provençale",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "aubergine", "qty": "2 aubergines" },
      { "key": "courgette", "qty": "2 courgettes" },
      { "key": "poivron", "qty": "2 poivrons" },
      { "key": "tomates", "qty": "4 tomates" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "huile d'olive", "qty": "3 c. à soupe d'huile d'olive" },
      { "key": "thym", "qty": "thym, laurier" }
    ],
    "steps": [
      "Coupe tous les légumes en dés réguliers.",
      "Fais revenir l'oignon et l'ail dans l'huile d'olive à feu moyen.",
      "Ajoute les poivrons puis les aubergines et les courgettes, fais revenir 10 min.",
      "Ajoute les tomates, le thym et le laurier, sale et poivre.",
      "Laisse mijoter 20 min à couvert en remuant de temps en temps."
    ],
    "tip": "Astuce : encore meilleure réchauffée le lendemain."
  },
  {
    "id": "gratin-dauphinois",
    "name": "Gratin dauphinois",
    "cuisine": "francaise",
    "difficulty": "moyen",
    "time": 70,
    "servings": 6,
    "ingredients": [
      { "key": "pommes de terre", "qty": "1,2 kg de pommes de terre" },
      { "key": "crème fraîche", "qty": "40 cl de crème fraîche" },
      { "key": "lait", "qty": "20 cl de lait" },
      { "key": "ail", "qty": "1 gousse d'ail" },
      { "key": "beurre", "qty": "20 g de beurre" },
      { "key": "sel", "qty": "sel, poivre, muscade" }
    ],
    "steps": [
      "Préchauffe le four à 180°C. Épluche et coupe les pommes de terre en fines rondelles.",
      "Frotte un plat beurré avec la gousse d'ail.",
      "Range les pommes de terre dans le plat en couches, sale et poivre chaque couche.",
      "Mélange la crème et le lait, verse sur les pommes de terre.",
      "Enfourne 1 h jusqu'à ce que le dessus soit bien doré et les pommes de terre fondantes."
    ],
    "tip": "Astuce : plus ça mijote doucement, plus c'est fondant."
  },
  {
    "id": "poulet-roti-herbes",
    "name": "Poulet rôti aux herbes",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 75,
    "servings": 4,
    "ingredients": [
      { "key": "poulet", "qty": "1 poulet entier" },
      { "key": "beurre", "qty": "30 g de beurre" },
      { "key": "thym", "qty": "thym et laurier" },
      { "key": "ail", "qty": "3 gousses d'ail" },
      { "key": "citron", "qty": "1 citron" }
    ],
    "steps": [
      "Préchauffe le four à 200°C.",
      "Badigeonne le poulet de beurre fondu, sale et poivre bien partout.",
      "Glisse l'ail, le thym et le demi-citron à l'intérieur du poulet.",
      "Enfourne 1 h à 1h15 en arrosant du jus toutes les 20 min.",
      "Vérifie la cuisson en piquant la cuisse : le jus doit être clair."
    ],
    "tip": "Astuce : arrose régulièrement le poulet pour une peau bien dorée et croustillante."
  },
  {
    "id": "soupe-oignon",
    "name": "Soupe à l'oignon gratinée",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 50,
    "servings": 4,
    "ingredients": [
      { "key": "oignon", "qty": "6 gros oignons" },
      { "key": "beurre", "qty": "40 g de beurre" },
      { "key": "bouillon de légumes", "qty": "1 L de bouillon" },
      { "key": "pain", "qty": "4 tranches de pain" },
      { "key": "fromage", "qty": "100 g de fromage râpé" }
    ],
    "steps": [
      "Émince finement les oignons.",
      "Fais-les fondre doucement dans le beurre 20 min, jusqu'à ce qu'ils soient bien dorés.",
      "Ajoute le bouillon, sale, poivre, et laisse mijoter 20 min.",
      "Verse dans des bols, dépose une tranche de pain et du fromage râpé.",
      "Passe au four en mode gril 5 min, jusqu'à ce que le fromage soit doré."
    ],
    "tip": "Le secret, c'est de ne pas presser les oignons : laisse-les caraméliser tranquillement."
  },
  {
    "id": "crepes",
    "name": "Crêpes maison",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 30,
    "servings": 4,
    "ingredients": [
      { "key": "farine", "qty": "250 g de farine" },
      { "key": "œufs", "qty": "3 œufs" },
      { "key": "lait", "qty": "50 cl de lait" },
      { "key": "beurre", "qty": "30 g de beurre fondu" },
      { "key": "sucre", "qty": "1 pincée de sel ou sucre selon goût" }
    ],
    "steps": [
      "Mélange la farine et les œufs dans un grand bol.",
      "Ajoute le lait petit à petit en fouettant pour éviter les grumeaux.",
      "Incorpore le beurre fondu et une pincée de sel.",
      "Laisse reposer la pâte 30 min si possible.",
      "Fais cuire à la poêle chaude et beurrée, 1-2 min par face."
    ],
    "tip": "Astuce : laisse reposer la pâte, les crêpes n'en seront que plus fines."
  },
  {
    "id": "tarte-pommes",
    "name": "Tarte fine aux pommes",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 40,
    "servings": 6,
    "ingredients": [
      { "key": "pain", "qty": "1 pâte feuilletée" },
      { "key": "pommes", "qty": "4 pommes" },
      { "key": "sucre", "qty": "3 c. à soupe de sucre" },
      { "key": "beurre", "qty": "20 g de beurre" }
    ],
    "steps": [
      "Préchauffe le four à 200°C et étale la pâte sur une plaque.",
      "Épluche les pommes et coupe-les en fines lamelles.",
      "Range les lamelles en rosace sur la pâte.",
      "Saupoudre de sucre et parsème de petits morceaux de beurre.",
      "Enfourne 25-30 min jusqu'à ce que la pâte soit bien dorée."
    ],
    "tip": "Astuce : simple et rapide, une bonne recette pour débuter en pâtisserie."
  },
  {
    "id": "blanquette-veau",
    "name": "Blanquette de veau",
    "cuisine": "francaise",
    "difficulty": "difficile",
    "time": 120,
    "servings": 6,
    "ingredients": [
      { "key": "veau", "qty": "1 kg d'épaule de veau" },
      { "key": "carottes", "qty": "3 carottes" },
      { "key": "poireaux", "qty": "2 poireaux" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "crème fraîche", "qty": "20 cl de crème fraîche" },
      { "key": "beurre", "qty": "40 g de beurre" },
      { "key": "farine", "qty": "30 g de farine" }
    ],
    "steps": [
      "Fais blanchir la viande 5 min dans l'eau bouillante puis rince-la.",
      "Mets la viande dans une cocotte avec les légumes et couvre d'eau. Laisse mijoter 1h30.",
      "Dans une casserole, fais un roux avec le beurre et la farine.",
      "Ajoute petit à petit le bouillon de cuisson en fouettant pour épaissir.",
      "Incorpore la crème, remets la viande et les légumes, laisse chauffer 10 min sans bouillir."
    ],
    "tip": "Astuce : une recette qui demande un peu de patience, mais accessible pas à pas."
  },
  {
    "id": "fr-croque-monsieur",
    "name": "Croque-monsieur",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 20,
    "servings": 4,
    "ingredients": [
      { "key": "pain", "qty": "4 tranches de pain de mie" },
      { "key": "jambon", "qty": "4 tranches de jambon blanc" },
      { "key": "fromage", "qty": "150 g de fromage râpé" },
      { "key": "beurre", "qty": "20 g de beurre" },
      { "key": "farine", "qty": "20 g de farine" },
      { "key": "lait", "qty": "20 cl de lait" }
    ],
    "steps": [
      "Prépare une béchamel : fais fondre le beurre, ajoute la farine, puis le lait petit à petit en fouettant jusqu'à épaississement.",
      "Tartine les tranches de pain de béchamel.",
      "Garnis de jambon et d'une partie du fromage, puis referme les sandwichs.",
      "Nappe le dessus de béchamel et parsème du reste de fromage.",
      "Fais gratiner au four à 200°C pendant 10 minutes jusqu'à ce que le dessus soit doré."
    ],
    "tip": "Astuce : une fine couche de béchamel sur le pain évite qu'il ramollisse trop vite."
  },
  {
    "id": "fr-salade-nicoise",
    "name": "Salade niçoise",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 20,
    "servings": 4,
    "ingredients": [
      { "key": "thon", "qty": "2 boîtes de thon" },
      { "key": "tomates", "qty": "3 tomates" },
      { "key": "œufs", "qty": "3 œufs" },
      { "key": "olives noires", "qty": "une poignée d'olives noires" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "oignon", "qty": "1/2 oignon rouge" },
      { "key": "huile d'olive", "qty": "3 c. à soupe d'huile d'olive" }
    ],
    "steps": [
      "Fais cuire les œufs durs 9 minutes puis laisse-les refroidir et écale-les.",
      "Coupe les tomates, le poivron et l'oignon en morceaux.",
      "Répartis le thon émietté et les légumes dans un plat.",
      "Ajoute les œufs coupés en quartiers et les olives noires.",
      "Arrose d'huile d'olive, sale et poivre avant de servir."
    ],
    "tip": "Astuce : utilise des tomates bien mûres, c'est la base du goût de cette salade."
  },
  {
    "id": "fr-oeufs-mayonnaise",
    "name": "Œufs mayonnaise",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 20,
    "servings": 4,
    "ingredients": [
      { "key": "œufs", "qty": "6 œufs" },
      { "key": "moutarde", "qty": "1 c. à café de moutarde" },
      { "key": "huile neutre", "qty": "15 cl d'huile neutre" },
      { "key": "vinaigre", "qty": "1 c. à café de vinaigre" }
    ],
    "steps": [
      "Fais cuire les œufs durs 9-10 minutes dans l'eau bouillante, puis refroidis-les sous l'eau froide et écale-les.",
      "Prépare la mayonnaise : fouette un jaune d'œuf avec la moutarde, puis ajoute l'huile petit à petit en fouettant sans arrêt.",
      "Ajoute une touche de vinaigre et assaisonne la mayonnaise.",
      "Coupe les œufs en deux et nappe-les généreusement de mayonnaise.",
      "Sers frais, avec un peu de salade."
    ],
    "tip": "Astuce : si la mayonnaise ne prend pas, recommence avec un nouveau jaune en ajoutant petit à petit le mélange raté."
  },
  {
    "id": "fr-potage-parmentier",
    "name": "Potage parmentier (poireaux-pommes de terre)",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 35,
    "servings": 4,
    "ingredients": [
      { "key": "poireaux", "qty": "3 poireaux" },
      { "key": "pommes de terre", "qty": "4 pommes de terre" },
      { "key": "beurre", "qty": "20 g de beurre" },
      { "key": "crème fraîche", "qty": "10 cl de crème fraîche" }
    ],
    "steps": [
      "Émince les poireaux et fais-les fondre dans le beurre 5 minutes.",
      "Ajoute les pommes de terre coupées en morceaux et couvre d'eau.",
      "Laisse cuire 25 minutes jusqu'à ce que les légumes soient très tendres.",
      "Mixe le tout jusqu'à obtenir une texture bien lisse.",
      "Ajoute la crème fraîche, rectifie l'assaisonnement et sers chaud."
    ],
    "tip": "Astuce : ce potage se prépare très bien à l'avance et se réchauffe sans problème."
  },
  {
    "id": "fr-oeufs-cocotte",
    "name": "Œufs cocotte au jambon",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 20,
    "servings": 4,
    "ingredients": [
      { "key": "œufs", "qty": "4 œufs" },
      { "key": "crème fraîche", "qty": "8 c. à soupe de crème fraîche" },
      { "key": "jambon", "qty": "2 tranches de jambon (facultatif)" },
      { "key": "fromage", "qty": "un peu de fromage râpé" }
    ],
    "steps": [
      "Préchauffe le four à 180°C.",
      "Répartis un peu de crème fraîche au fond de petits ramequins.",
      "Casse un œuf dans chaque ramequin, ajoute le jambon coupé en dés et un peu de fromage.",
      "Nappe d'un peu de crème fraîche.",
      "Enfourne 10-12 minutes jusqu'à ce que le blanc soit cuit et le jaune encore coulant."
    ],
    "tip": "Astuce : surveille bien la cuisson, le jaune continue de cuire un peu après la sortie du four."
  },
  {
    "id": "fr-salade-chevre-chaud",
    "name": "Salade de chèvre chaud",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 15,
    "servings": 4,
    "ingredients": [
      { "key": "pain", "qty": "1 baguette" },
      { "key": "fromage", "qty": "1 bûche de chèvre" },
      { "key": "salade", "qty": "1 salade verte" },
      { "key": "miel", "qty": "1 c. à soupe de miel" },
      { "key": "noix", "qty": "une poignée de noix" }
    ],
    "steps": [
      "Préchauffe le four en position gril.",
      "Coupe la baguette en tranches et dépose une rondelle de chèvre sur chacune.",
      "Arrose d'un filet de miel.",
      "Passe au four quelques minutes jusqu'à ce que le fromage soit fondant et légèrement doré.",
      "Dépose les toasts sur un lit de salade avec quelques noix."
    ],
    "tip": "Astuce : un filet de vinaigrette à l'huile de noix sublime cette salade."
  },
  {
    "id": "fr-pates-jambon-creme",
    "name": "Pâtes au jambon et à la crème",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 20,
    "servings": 3,
    "ingredients": [
      { "key": "pâtes", "qty": "300 g de pâtes" },
      { "key": "jambon", "qty": "150 g de jambon" },
      { "key": "crème fraîche", "qty": "20 cl de crème fraîche" },
      { "key": "champignons", "qty": "150 g de champignons" },
      { "key": "parmesan", "qty": "un peu de parmesan râpé" }
    ],
    "steps": [
      "Fais cuire les pâtes selon le paquet.",
      "Fais revenir les champignons émincés 5 minutes dans une poêle.",
      "Ajoute le jambon coupé en lanières et la crème fraîche.",
      "Laisse chauffer doucement 5 minutes, sale et poivre.",
      "Mélange avec les pâtes égouttées et termine avec un peu de parmesan."
    ],
    "tip": "Astuce : garde un peu d'eau de cuisson des pâtes pour assouplir la sauce si besoin."
  },
  {
    "id": "fr-riz-au-lait",
    "name": "Riz au lait",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 50,
    "servings": 4,
    "ingredients": [
      { "key": "riz", "qty": "150 g de riz rond" },
      { "key": "lait", "qty": "1 L de lait" },
      { "key": "sucre", "qty": "80 g de sucre" },
      { "key": "vanille", "qty": "1 gousse de vanille ou extrait" }
    ],
    "steps": [
      "Porte le lait à frémissement avec la vanille.",
      "Ajoute le riz et laisse cuire à feu très doux 35-40 minutes en remuant régulièrement.",
      "Ajoute le sucre en fin de cuisson et mélange bien.",
      "Laisse tiédir puis réserve au frais.",
      "Sers nature ou avec un peu de caramel."
    ],
    "tip": "Astuce : remue souvent pour éviter que le riz n'accroche au fond de la casserole."
  },
  {
    "id": "fr-compote-pommes",
    "name": "Compote de pommes maison",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 30,
    "servings": 4,
    "ingredients": [
      { "key": "pommes", "qty": "6 pommes" },
      { "key": "sucre", "qty": "2 c. à soupe de sucre" },
      { "key": "vanille", "qty": "1 gousse de vanille (facultatif)" }
    ],
    "steps": [
      "Épluche et coupe les pommes en morceaux.",
      "Mets-les dans une casserole avec un fond d'eau et la vanille.",
      "Laisse cuire à couvert 20 minutes à feu doux en remuant de temps en temps.",
      "Ajoute le sucre et écrase plus ou moins selon la texture voulue.",
      "Laisse refroidir avant de servir."
    ],
    "tip": "Astuce : varie les pommes (golden, reine des reinettes) pour une compote plus ou moins sucrée."
  },
  {
    "id": "fr-mousse-chocolat",
    "name": "Mousse au chocolat",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 20,
    "servings": 4,
    "ingredients": [
      { "key": "chocolat", "qty": "200 g de chocolat noir" },
      { "key": "œufs", "qty": "4 œufs" },
      { "key": "sucre", "qty": "30 g de sucre" }
    ],
    "steps": [
      "Fais fondre le chocolat au bain-marie.",
      "Sépare les blancs des jaunes d'œufs.",
      "Mélange les jaunes au chocolat fondu.",
      "Monte les blancs en neige ferme avec le sucre.",
      "Incorpore délicatement les blancs au chocolat, puis réserve au frais au moins 3 heures."
    ],
    "tip": "Astuce : incorpore les blancs en neige très délicatement pour garder une mousse bien aérienne."
  },
  {
    "id": "fr-far-breton",
    "name": "Far breton aux pruneaux",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 60,
    "servings": 6,
    "ingredients": [
      { "key": "farine", "qty": "150 g de farine" },
      { "key": "œufs", "qty": "4 œufs" },
      { "key": "lait", "qty": "50 cl de lait" },
      { "key": "sucre", "qty": "100 g de sucre" },
      { "key": "pruneaux", "qty": "200 g de pruneaux" }
    ],
    "steps": [
      "Préchauffe le four à 180°C.",
      "Mélange la farine et le sucre, ajoute les œufs puis le lait petit à petit en fouettant.",
      "Beurre un plat et répartis les pruneaux au fond.",
      "Verse la pâte par-dessus.",
      "Enfourne 45 minutes jusqu'à ce que le far soit bien doré et pris."
    ],
    "tip": "Astuce : laisse tiédir avant de démouler, le far se tient mieux."
  },
  {
    "id": "fr-sandwich-jambon-beurre",
    "name": "Jambon-beurre",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 10,
    "servings": 2,
    "ingredients": [
      { "key": "pain", "qty": "1 baguette" },
      { "key": "jambon", "qty": "4 tranches de jambon blanc" },
      { "key": "beurre", "qty": "40 g de beurre" }
    ],
    "steps": [
      "Coupe la baguette en deux dans la longueur.",
      "Tartine généreusement de beurre.",
      "Ajoute les tranches de jambon.",
      "Referme le sandwich et coupe-le en portions."
    ],
    "tip": "Astuce : un beurre bien mou s'étale beaucoup plus facilement."
  },
  {
    "id": "fr-salade-de-lentilles",
    "name": "Salade de lentilles à la française",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 35,
    "servings": 4,
    "ingredients": [
      { "key": "lentilles", "qty": "250 g de lentilles vertes" },
      { "key": "oignon", "qty": "1 oignon rouge" },
      { "key": "vinaigre", "qty": "2 c. à soupe de vinaigre" },
      { "key": "huile d'olive", "qty": "3 c. à soupe d'huile d'olive" },
      { "key": "persil", "qty": "un peu de persil" }
    ],
    "steps": [
      "Fais cuire les lentilles 20-25 minutes dans l'eau bouillante salée, puis égoutte-les.",
      "Émince finement l'oignon.",
      "Mélange les lentilles encore tièdes avec l'oignon, le vinaigre et l'huile d'olive.",
      "Ajoute le persil ciselé.",
      "Laisse mariner un peu avant de servir, tiède ou froid."
    ],
    "tip": "Astuce : assaisonne les lentilles pendant qu'elles sont encore tièdes, elles absorbent mieux les saveurs."
  },
  {
    "id": "fr-poireaux-vinaigrette",
    "name": "Poireaux vinaigrette",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 25,
    "servings": 4,
    "ingredients": [
      { "key": "poireaux", "qty": "6 petits poireaux" },
      { "key": "moutarde", "qty": "1 c. à café de moutarde" },
      { "key": "vinaigre", "qty": "2 c. à soupe de vinaigre" },
      { "key": "huile d'olive", "qty": "4 c. à soupe d'huile d'olive" }
    ],
    "steps": [
      "Nettoie bien les poireaux et coupe-les en tronçons.",
      "Fais-les cuire 15 minutes à la vapeur ou à l'eau bouillante jusqu'à ce qu'ils soient tendres.",
      "Égoutte-les bien et laisse-les tiédir.",
      "Prépare la vinaigrette en mélangeant moutarde, vinaigre et huile d'olive.",
      "Nappe les poireaux de vinaigrette et sers tiède ou froid."
    ],
    "tip": "Astuce : bien égoutter les poireaux est essentiel pour éviter une vinaigrette trop diluée."
  },
  {
    "id": "fr-salade-de-riz",
    "name": "Salade de riz composée",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 25,
    "servings": 4,
    "ingredients": [
      { "key": "riz", "qty": "200 g de riz" },
      { "key": "thon", "qty": "1 boîte de thon" },
      { "key": "tomates", "qty": "2 tomates" },
      { "key": "maïs", "qty": "100 g de maïs" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "huile d'olive", "qty": "2 c. à soupe d'huile d'olive" }
    ],
    "steps": [
      "Fais cuire le riz selon le paquet puis laisse-le refroidir.",
      "Coupe les tomates et le poivron en petits dés.",
      "Mélange le riz, le thon émietté, le maïs et les légumes.",
      "Arrose d'huile d'olive, sale et poivre.",
      "Réserve au frais avant de servir."
    ],
    "tip": "Astuce : idéale à préparer la veille pour un pique-nique ou une boîte à lunch."
  },
  {
    "id": "fr-croque-madame",
    "name": "Croque-madame",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 20,
    "servings": 4,
    "ingredients": [
      { "key": "pain", "qty": "4 tranches de pain de mie" },
      { "key": "jambon", "qty": "4 tranches de jambon" },
      { "key": "fromage", "qty": "150 g de fromage râpé" },
      { "key": "œufs", "qty": "4 œufs" },
      { "key": "beurre", "qty": "20 g de beurre" }
    ],
    "steps": [
      "Prépare les croques-monsieur comme d'habitude (pain, jambon, fromage) et fais-les gratiner au four.",
      "Pendant ce temps, fais cuire les œufs au plat dans un peu de beurre.",
      "Dépose un œuf au plat sur chaque croque-monsieur bien chaud.",
      "Sers immédiatement."
    ],
    "tip": "Astuce : garde le jaune bien coulant pour napper le croque en le mangeant."
  },
  {
    "id": "fr-flan-patissier",
    "name": "Flan pâtissier",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 60,
    "servings": 8,
    "ingredients": [
      { "key": "pain", "qty": "1 pâte brisée" },
      { "key": "lait", "qty": "75 cl de lait" },
      { "key": "œufs", "qty": "4 œufs" },
      { "key": "sucre", "qty": "150 g de sucre" },
      { "key": "farine", "qty": "80 g de farine ou maïzena" },
      { "key": "vanille", "qty": "1 gousse de vanille" }
    ],
    "steps": [
      "Préchauffe le four à 180°C et étale la pâte dans un moule.",
      "Porte le lait à frémissement avec la vanille.",
      "Fouette les œufs, le sucre et la farine, puis verse le lait chaud dessus en fouettant.",
      "Remets sur le feu quelques minutes jusqu'à léger épaississement.",
      "Verse sur la pâte et enfourne 45 minutes jusqu'à ce que le flan soit bien doré."
    ],
    "tip": "Astuce : laisse complètement refroidir avant de couper pour des parts bien nettes."
  },
  {
    "id": "fr-galette-saucisse",
    "name": "Galette-saucisse",
    "cuisine": "francaise",
    "difficulty": "facile",
    "time": 20,
    "servings": 4,
    "ingredients": [
      { "key": "farine", "qty": "4 galettes de sarrasin toutes prêtes ou maison" },
      { "key": "saucisse", "qty": "4 saucisses de Toulouse" },
      { "key": "moutarde", "qty": "moutarde selon le goût" }
    ],
    "steps": [
      "Fais cuire les saucisses à la poêle ou au four jusqu'à ce qu'elles soient bien dorées.",
      "Réchauffe les galettes de sarrasin quelques instants à la poêle.",
      "Dépose une saucisse sur chaque galette.",
      "Ajoute un peu de moutarde selon le goût.",
      "Roule la galette autour de la saucisse et sers aussitôt."
    ],
    "tip": "Astuce : un classique de Bretagne, parfait à manger sur le pouce."
  },
  {
    "id": "fr-coq-au-vin",
    "name": "Coq au vin",
    "cuisine": "francaise",
    "difficulty": "moyen",
    "time": 70,
    "servings": 4,
    "ingredients": [
      { "key": "poulet", "qty": "1 poulet coupé en morceaux" },
      { "key": "vin rouge", "qty": "50 cl de vin rouge" },
      { "key": "lardons", "qty": "150 g de lardons" },
      { "key": "champignons", "qty": "200 g de champignons" },
      { "key": "oignon", "qty": "2 oignons" },
      { "key": "farine", "qty": "1 c. à soupe de farine" }
    ],
    "steps": [
      "Fais dorer les morceaux de poulet dans une cocotte, réserve.",
      "Fais revenir les lardons et les oignons dans la même cocotte.",
      "Remets le poulet, saupoudre de farine et mélange.",
      "Verse le vin rouge, ajoute les champignons, sale et poivre.",
      "Laisse mijoter à couvert 45 minutes à feu doux.",
      "Sers avec des pommes de terre ou des pâtes fraîches."
    ],
    "tip": "Astuce : utilise un vin rouge que tu aimerais boire, il parfumera toute la sauce."
  },
  {
    "id": "fr-boeuf-bourguignon",
    "name": "Bœuf bourguignon",
    "cuisine": "francaise",
    "difficulty": "moyen",
    "time": 180,
    "servings": 6,
    "ingredients": [
      { "key": "bœuf", "qty": "1 kg de bœuf à bourguignon" },
      { "key": "vin rouge", "qty": "75 cl de vin rouge" },
      { "key": "lardons", "qty": "150 g de lardons" },
      { "key": "carottes", "qty": "3 carottes" },
      { "key": "champignons", "qty": "200 g de champignons" },
      { "key": "oignon", "qty": "2 oignons" },
      { "key": "farine", "qty": "2 c. à soupe de farine" }
    ],
    "steps": [
      "Fais dorer la viande dans une cocotte avec un peu d'huile, réserve.",
      "Fais revenir les lardons, l'oignon et les carottes.",
      "Remets la viande, saupoudre de farine et mélange bien.",
      "Verse le vin rouge jusqu'à couvrir la viande, ajoute un peu d'eau si besoin.",
      "Laisse mijoter à couvert environ 2h30 à feu très doux, en ajoutant les champignons 30 minutes avant la fin.",
      "Sers avec des pommes de terre vapeur ou des tagliatelles."
    ],
    "tip": "Astuce : encore meilleur préparé la veille, les saveurs ont le temps de se développer."
  },
  {
    "id": "fr-tarte-tatin",
    "name": "Tarte Tatin",
    "cuisine": "francaise",
    "difficulty": "moyen",
    "time": 55,
    "servings": 6,
    "ingredients": [
      { "key": "pommes", "qty": "8 pommes" },
      { "key": "sucre", "qty": "150 g de sucre" },
      { "key": "beurre", "qty": "80 g de beurre" },
      { "key": "pain", "qty": "1 pâte feuilletée" }
    ],
    "steps": [
      "Préchauffe le four à 190°C.",
      "Fais un caramel avec le sucre et le beurre directement dans un moule allant au four.",
      "Épluche les pommes, coupe-les en quartiers et range-les serrées sur le caramel.",
      "Recouvre de la pâte feuilletée en rentrant bien les bords à l'intérieur.",
      "Enfourne 30-35 minutes jusqu'à ce que la pâte soit bien dorée.",
      "Démoule en retournant la tarte sur un plat juste après la sortie du four."
    ],
    "tip": "Astuce : démoule la tarte pendant qu'elle est encore chaude, le caramel colle en refroidissant."
  },
  {
    "id": "fr-poulet-basquaise",
    "name": "Poulet basquaise",
    "cuisine": "francaise",
    "difficulty": "moyen",
    "time": 55,
    "servings": 4,
    "ingredients": [
      { "key": "poulet", "qty": "4 morceaux de poulet" },
      { "key": "poivron", "qty": "3 poivrons" },
      { "key": "tomates", "qty": "4 tomates" },
      { "key": "oignon", "qty": "2 oignons" },
      { "key": "ail", "qty": "2 gousses d'ail" },
      { "key": "piment d'Espelette", "qty": "1 c. à café de piment d'Espelette" }
    ],
    "steps": [
      "Fais dorer le poulet dans une cocotte, réserve.",
      "Fais revenir l'oignon, l'ail et les poivrons coupés en lanières.",
      "Ajoute les tomates concassées et le piment d'Espelette.",
      "Remets le poulet dans la cocotte.",
      "Laisse mijoter à couvert 35-40 minutes jusqu'à ce que le poulet soit bien cuit."
    ],
    "tip": "Astuce : le piment d'Espelette parfume sans trop piquer, n'hésite pas à en mettre un peu plus si tu aimes relevé."
  },
  {
    "id": "fr-moules-marinieres",
    "name": "Moules marinières",
    "cuisine": "francaise",
    "difficulty": "moyen",
    "time": 25,
    "servings": 4,
    "ingredients": [
      { "key": "moules", "qty": "2 kg de moules" },
      { "key": "échalote", "qty": "3 échalotes" },
      { "key": "vin blanc", "qty": "20 cl de vin blanc" },
      { "key": "crème fraîche", "qty": "10 cl de crème fraîche (facultatif)" },
      { "key": "persil", "qty": "un peu de persil" }
    ],
    "steps": [
      "Nettoie bien les moules sous l'eau froide.",
      "Fais revenir les échalotes émincées dans un peu de beurre.",
      "Ajoute le vin blanc et porte à ébullition.",
      "Ajoute les moules, couvre et laisse cuire 5-7 minutes en secouant la casserole, jusqu'à ce qu'elles s'ouvrent.",
      "Ajoute la crème fraîche et le persil ciselé avant de servir avec des frites."
    ],
    "tip": "Astuce : jette toute moule qui reste fermée après cuisson."
  },
  {
    "id": "fr-tarte-flambee-alsacienne",
    "name": "Tarte flambée alsacienne",
    "cuisine": "francaise",
    "difficulty": "moyen",
    "time": 30,
    "servings": 2,
    "ingredients": [
      { "key": "pain", "qty": "1 pâte à pain fine ou pâte à pizza" },
      { "key": "crème fraîche", "qty": "20 cl de crème fraîche épaisse" },
      { "key": "lardons", "qty": "150 g de lardons" },
      { "key": "oignon", "qty": "2 oignons" }
    ],
    "steps": [
      "Préchauffe le four à 240°C, le plus chaud possible.",
      "Étale la pâte très finement sur une plaque.",
      "Tartine de crème fraîche jusqu'aux bords.",
      "Répartis les lardons et les oignons émincés.",
      "Enfourne 10-12 minutes jusqu'à ce que les bords soient bien dorés et croustillants."
    ],
    "tip": "Astuce : plus le four est chaud, plus la tarte flambée sera fine et croustillante."
  },
  {
    "id": "fr-gratin-de-courgettes",
    "name": "Gratin de courgettes",
    "cuisine": "francaise",
    "difficulty": "moyen",
    "time": 45,
    "servings": 4,
    "ingredients": [
      { "key": "courgette", "qty": "4 courgettes" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "crème fraîche", "qty": "15 cl de crème fraîche" },
      { "key": "fromage", "qty": "100 g de fromage râpé" },
      { "key": "ail", "qty": "1 gousse d'ail" }
    ],
    "steps": [
      "Préchauffe le four à 180°C.",
      "Coupe les courgettes en rondelles et fais-les revenir 10 minutes à la poêle avec l'ail.",
      "Mélange les œufs et la crème fraîche dans un bol.",
      "Dispose les courgettes dans un plat à gratin et verse le mélange œufs-crème par-dessus.",
      "Parsème de fromage râpé et enfourne 25-30 minutes jusqu'à ce que le dessus soit doré."
    ],
    "tip": "Astuce : égoutte bien les courgettes après cuisson pour éviter un gratin trop liquide."
  },
  {
    "id": "fr-veloute-potimarron",
    "name": "Velouté de potimarron",
    "cuisine": "francaise",
    "difficulty": "moyen",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "potimarron", "qty": "1 potimarron" },
      { "key": "oignon", "qty": "1 oignon" },
      { "key": "bouillon de légumes", "qty": "75 cl de bouillon de légumes" },
      { "key": "crème fraîche", "qty": "10 cl de crème fraîche" }
    ],
    "steps": [
      "Coupe le potimarron en morceaux (pas besoin de l'éplucher s'il est bio).",
      "Fais revenir l'oignon émincé puis ajoute le potimarron.",
      "Couvre de bouillon et laisse cuire 25 minutes jusqu'à ce que le potimarron soit bien tendre.",
      "Mixe le tout jusqu'à obtenir une texture lisse.",
      "Ajoute la crème fraîche et rectifie l'assaisonnement avant de servir."
    ],
    "tip": "Astuce : la peau du potimarron est comestible, inutile de l'éplucher."
  },
  {
    "id": "fr-clafoutis-cerises",
    "name": "Clafoutis aux cerises",
    "cuisine": "francaise",
    "difficulty": "moyen",
    "time": 50,
    "servings": 6,
    "ingredients": [
      { "key": "cerises", "qty": "500 g de cerises" },
      { "key": "œufs", "qty": "3 œufs" },
      { "key": "farine", "qty": "80 g de farine" },
      { "key": "lait", "qty": "25 cl de lait" },
      { "key": "sucre", "qty": "80 g de sucre" }
    ],
    "steps": [
      "Préchauffe le four à 180°C et beurre un plat à gratin.",
      "Dispose les cerises (dénoyautées ou non, selon la tradition) dans le plat.",
      "Fouette les œufs avec le sucre, ajoute la farine puis le lait petit à petit.",
      "Verse la pâte sur les cerises.",
      "Enfourne 35-40 minutes jusqu'à ce que le clafoutis soit doré et pris."
    ],
    "tip": "Astuce : avec les noyaux, le clafoutis est plus parfumé, mais préviens tes convives."
  },
  {
    "id": "fr-profiteroles",
    "name": "Profiteroles au chocolat",
    "cuisine": "francaise",
    "difficulty": "moyen",
    "time": 60,
    "servings": 6,
    "ingredients": [
      { "key": "farine", "qty": "125 g de farine" },
      { "key": "beurre", "qty": "80 g de beurre" },
      { "key": "œufs", "qty": "4 œufs" },
      { "key": "lait", "qty": "glace vanille (ou glace du commerce)" },
      { "key": "chocolat", "qty": "150 g de chocolat noir pour la sauce" }
    ],
    "steps": [
      "Prépare une pâte à choux : porte à ébullition de l'eau avec le beurre, ajoute la farine hors du feu et mélange bien.",
      "Remets sur le feu pour dessécher la pâte, puis incorpore les œufs un à un.",
      "Forme des petits tas sur une plaque et enfourne 25 minutes à 180°C sans ouvrir la porte.",
      "Laisse refroidir, puis garnis chaque chou d'une boule de glace vanille.",
      "Fais fondre le chocolat et nappe les choux de sauce chaude juste avant de servir."
    ],
    "tip": "Astuce : n'ouvre jamais la porte du four pendant la cuisson des choux, ils retomberaient."
  },
  {
    "id": "fr-gougeres",
    "name": "Gougères au fromage",
    "cuisine": "francaise",
    "difficulty": "moyen",
    "time": 45,
    "servings": 6,
    "ingredients": [
      { "key": "farine", "qty": "125 g de farine" },
      { "key": "beurre", "qty": "80 g de beurre" },
      { "key": "œufs", "qty": "4 œufs" },
      { "key": "fromage", "qty": "100 g de fromage râpé (comté ou gruyère)" }
    ],
    "steps": [
      "Porte à ébullition de l'eau avec le beurre et une pincée de sel.",
      "Hors du feu, ajoute la farine d'un coup et mélange énergiquement.",
      "Remets sur le feu pour dessécher la pâte quelques instants.",
      "Incorpore les œufs un à un puis la moitié du fromage.",
      "Forme des petits tas sur une plaque, parsème du reste de fromage et enfourne 25 minutes à 190°C."
    ],
    "tip": "Astuce : sers-les tièdes à l'apéritif, elles perdent un peu de leur charme une fois froides."
  },
  {
    "id": "fr-riz-camarguais-poulet",
    "name": "Riz de Camargue au poulet",
    "cuisine": "francaise",
    "difficulty": "moyen",
    "time": 45,
    "servings": 4,
    "ingredients": [
      { "key": "riz", "qty": "300 g de riz de Camargue (ou riz long)" },
      { "key": "poulet", "qty": "4 hauts de cuisse de poulet" },
      { "key": "poivron", "qty": "1 poivron" },
      { "key": "tomates", "qty": "2 tomates" },
      { "key": "bouillon de légumes", "qty": "60 cl de bouillon" }
    ],
    "steps": [
      "Fais dorer le poulet dans une cocotte, réserve.",
      "Fais revenir le poivron et les tomates coupés en morceaux.",
      "Ajoute le riz et mélange pour l'enrober.",
      "Remets le poulet, couvre de bouillon.",
      "Laisse mijoter à couvert 20-25 minutes jusqu'à ce que le riz ait absorbé le liquide."
    ],
    "tip": "Astuce : ne remue pas trop le riz en cours de cuisson pour qu'il reste bien en grain."
  },
  {
    "id": "fr-salade-landaise",
    "name": "Salade landaise",
    "cuisine": "francaise",
    "difficulty": "moyen",
    "time": 20,
    "servings": 4,
    "ingredients": [
      { "key": "salade", "qty": "1 salade frisée" },
      { "key": "gésiers confits", "qty": "150 g de gésiers confits" },
      { "key": "tomates", "qty": "2 tomates" },
      { "key": "noix", "qty": "une poignée de noix" },
      { "key": "vinaigre", "qty": "2 c. à soupe de vinaigre" },
      { "key": "huile d'olive", "qty": "3 c. à soupe d'huile d'olive" }
    ],
    "steps": [
      "Lave et essore la salade.",
      "Fais réchauffer les gésiers confits quelques minutes à la poêle.",
      "Dispose la salade dans un saladier avec les tomates coupées.",
      "Ajoute les gésiers encore tièdes et les noix.",
      "Arrose d'une vinaigrette à l'huile d'olive et au vinaigre."
    ],
    "tip": "Astuce : on trouve les gésiers confits tout prêts en conserve, ça simplifie bien cette recette."
  },
  {
    "id": "fr-poisson-papillote",
    "name": "Poisson en papillote et petits légumes",
    "cuisine": "francaise",
    "difficulty": "moyen",
    "time": 30,
    "servings": 4,
    "ingredients": [
      { "key": "saumon", "qty": "4 pavés de saumon (ou autre poisson blanc)" },
      { "key": "citron", "qty": "1 citron" },
      { "key": "courgette", "qty": "1 courgette" },
      { "key": "carottes", "qty": "1 carotte" },
      { "key": "huile d'olive", "qty": "2 c. à soupe d'huile d'olive" }
    ],
    "steps": [
      "Préchauffe le four à 200°C.",
      "Coupe les légumes en fines lanières.",
      "Dépose chaque pavé de poisson sur une feuille de papier cuisson avec des légumes et une rondelle de citron.",
      "Arrose d'un filet d'huile d'olive, sale et poivre, puis referme bien les papillotes.",
      "Enfourne 18-20 minutes."
    ],
    "tip": "Astuce : bien fermer les papillotes permet à la vapeur de cuire le poisson tout en le gardant moelleux."
  },
  {
    "id": "fr-souffle-fromage",
    "name": "Soufflé au fromage",
    "cuisine": "francaise",
    "difficulty": "moyen",
    "time": 45,
    "servings": 4,
    "ingredients": [
      { "key": "beurre", "qty": "40 g de beurre" },
      { "key": "farine", "qty": "40 g de farine" },
      { "key": "lait", "qty": "25 cl de lait" },
      { "key": "œufs", "qty": "4 œufs" },
      { "key": "fromage", "qty": "120 g de fromage râpé (gruyère ou comté)" }
    ],
    "steps": [
      "Prépare une béchamel avec le beurre, la farine et le lait.",
      "Hors du feu, ajoute les jaunes d'œufs un à un puis le fromage râpé.",
      "Monte les blancs en neige ferme.",
      "Incorpore délicatement les blancs à la préparation.",
      "Verse dans des ramequins beurrés et enfourne 25 minutes à 180°C sans ouvrir la porte du four."
    ],
    "tip": "Astuce : sers le soufflé immédiatement à la sortie du four, il commence à retomber en quelques minutes."
  },
  {
    "id": "fr-pissaladiere",
    "name": "Pissaladière niçoise",
    "cuisine": "francaise",
    "difficulty": "moyen",
    "time": 60,
    "servings": 6,
    "ingredients": [
      { "key": "pain", "qty": "1 pâte à pain ou pâte à pizza" },
      { "key": "oignon", "qty": "1 kg d'oignons" },
      { "key": "anchois", "qty": "8 filets d'anchois" },
      { "key": "olives noires", "qty": "une poignée d'olives noires" },
      { "key": "thym", "qty": "thym" }
    ],
    "steps": [
      "Fais fondre les oignons émincés très doucement dans l'huile d'olive pendant 30-40 minutes, jusqu'à ce qu'ils soient bien confits.",
      "Préchauffe le four à 200°C.",
      "Étale la pâte sur une plaque et répartis les oignons confits.",
      "Dispose les filets d'anchois en croisillons et ajoute les olives noires.",
      "Enfourne 20 minutes jusqu'à ce que la pâte soit bien dorée."
    ],
    "tip": "Astuce : plus les oignons cuisent longtemps et doucement, plus la pissaladière sera savoureuse."
  },
  {
    "id": "fr-tartiflette",
    "name": "Tartiflette savoyarde",
    "cuisine": "francaise",
    "difficulty": "moyen",
    "time": 50,
    "servings": 4,
    "ingredients": [
      { "key": "pommes de terre", "qty": "1 kg de pommes de terre" },
      { "key": "reblochon", "qty": "1 reblochon" },
      { "key": "lardons", "qty": "200 g de lardons" },
      { "key": "oignon", "qty": "2 oignons" },
      { "key": "crème fraîche", "qty": "10 cl de crème fraîche" }
    ],
    "steps": [
      "Fais cuire les pommes de terre épluchées et coupées en rondelles 15 minutes à l'eau bouillante.",
      "Fais revenir les lardons et les oignons émincés.",
      "Préchauffe le four à 200°C.",
      "Dans un plat à gratin, mélange les pommes de terre, les lardons et les oignons, ajoute la crème fraîche.",
      "Coupe le reblochon en deux dans l'épaisseur et dépose-le par-dessus, croûte vers le haut.",
      "Enfourne 25-30 minutes jusqu'à ce que le fromage soit bien fondu et doré."
    ],
    "tip": "Astuce : un plat généreux typique des Alpes, parfait après une journée au grand air."
  },
  {
    "id": "fr-pot-au-feu",
    "name": "Pot-au-feu",
    "cuisine": "francaise",
    "difficulty": "moyen",
    "time": 180,
    "servings": 6,
    "ingredients": [
      { "key": "bœuf", "qty": "1,2 kg de bœuf à bouillir (macreuse, paleron)" },
      { "key": "carottes", "qty": "4 carottes" },
      { "key": "poireaux", "qty": "2 poireaux" },
      { "key": "navet", "qty": "2 navets" },
      { "key": "oignon", "qty": "1 oignon clouté de girofle" }
    ],
    "steps": [
      "Mets la viande dans une grande marmite, couvre largement d'eau froide et porte à ébullition en écumant régulièrement.",
      "Ajoute l'oignon clouté de girofle, sale légèrement.",
      "Laisse mijoter à feu doux pendant 2 heures.",
      "Ajoute les légumes coupés en gros morceaux et poursuis la cuisson 45 minutes.",
      "Sers la viande et les légumes avec un peu de bouillon, de la moutarde et des cornichons."
    ],
    "tip": "Astuce : écume bien le bouillon au début de la cuisson pour un résultat plus clair et plus digeste."
  },
  {
    "id": "fr-cassoulet",
    "name": "Cassoulet",
    "cuisine": "francaise",
    "difficulty": "difficile",
    "time": 180,
    "servings": 6,
    "ingredients": [
      { "key": "haricots blancs", "qty": "500 g de haricots blancs secs" },
      { "key": "saucisse", "qty": "4 saucisses de Toulouse" },
      { "key": "porc", "qty": "300 g d'épaule de porc" },
      { "key": "lardons", "qty": "150 g de lardons" },
      { "key": "oignon", "qty": "2 oignons" },
      { "key": "ail", "qty": "3 gousses d'ail" }
    ],
    "steps": [
      "Fais tremper les haricots blancs une nuit si besoin, puis fais-les cuire 1h dans l'eau avec un oignon.",
      "Fais dorer la viande, les saucisses et les lardons dans une grande cocotte.",
      "Ajoute l'oignon restant et l'ail émincés.",
      "Ajoute les haricots égouttés et un peu de leur eau de cuisson.",
      "Laisse mijoter à couvert environ 1h30 à feu doux, en remuant de temps en temps.",
      "Termine éventuellement sous le gril du four pour une croûte bien dorée."
    ],
    "tip": "Astuce : un cassoulet se prépare idéalement la veille, le repos améliore encore les saveurs."
  },
  {
    "id": "fr-choucroute-garnie",
    "name": "Choucroute garnie",
    "cuisine": "francaise",
    "difficulty": "difficile",
    "time": 150,
    "servings": 6,
    "ingredients": [
      { "key": "chou", "qty": "1 kg de choucroute crue" },
      { "key": "porc", "qty": "300 g de poitrine de porc" },
      { "key": "saucisse", "qty": "6 saucisses fumées" },
      { "key": "pommes de terre", "qty": "6 pommes de terre" },
      { "key": "vin blanc", "qty": "25 cl de vin blanc" },
      { "key": "cumin", "qty": "1 c. à café de baies de genièvre ou cumin" }
    ],
    "steps": [
      "Rince la choucroute crue et égoutte-la bien.",
      "Dans une grande cocotte, dispose la choucroute, la poitrine de porc et les épices.",
      "Verse le vin blanc et un peu d'eau pour couvrir.",
      "Laisse mijoter à couvert 1h30 à 2h à feu doux.",
      "Ajoute les saucisses et les pommes de terre 20 minutes avant la fin de cuisson.",
      "Sers bien chaud avec de la moutarde."
    ],
    "tip": "Astuce : plus la choucroute mijote longtemps et doucement, plus elle devient fondante et digeste."
  },
  {
    "id": "fr-bouillabaisse",
    "name": "Bouillabaisse",
    "cuisine": "francaise",
    "difficulty": "difficile",
    "time": 60,
    "servings": 4,
    "ingredients": [
      { "key": "saumon", "qty": "600 g de poissons variés (lotte, rascasse, saumon...)" },
      { "key": "crevettes", "qty": "200 g de crevettes" },
      { "key": "fenouil", "qty": "1 bulbe de fenouil" },
      { "key": "tomates", "qty": "4 tomates" },
      { "key": "safran", "qty": "1 pincée de safran" },
      { "key": "ail", "qty": "3 gousses d'ail" }
    ],
    "steps": [
      "Fais revenir le fenouil, l'oignon et l'ail émincés dans un peu d'huile d'olive.",
      "Ajoute les tomates concassées et le safran.",
      "Couvre d'eau ou de bouillon de poisson et laisse mijoter 20 minutes.",
      "Ajoute les poissons les plus fermes en premier, puis les plus délicats et les crevettes.",
      "Laisse cuire encore 10 minutes jusqu'à ce que le poisson soit bien cuit.",
      "Sers avec des croûtons et de la rouille si tu en as."
    ],
    "tip": "Astuce : ajoute les poissons par ordre de fermeté pour que rien ne soit trop cuit ni pas assez."
  },
  {
    "id": "fr-paris-brest",
    "name": "Paris-Brest",
    "cuisine": "francaise",
    "difficulty": "difficile",
    "time": 90,
    "servings": 8,
    "ingredients": [
      { "key": "farine", "qty": "150 g de farine" },
      { "key": "beurre", "qty": "100 g de beurre" },
      { "key": "œufs", "qty": "5 œufs" },
      { "key": "noix", "qty": "100 g de noisettes (pour le praliné)" },
      { "key": "sucre", "qty": "100 g de sucre glace" }
    ],
    "steps": [
      "Prépare une pâte à choux (eau, beurre, farine, œufs) et forme une couronne sur une plaque.",
      "Parsème d'amandes effilées et enfourne 35 minutes à 180°C sans ouvrir la porte.",
      "Prépare une crème mousseline en mélangeant crème pâtissière et praliné (maison ou du commerce).",
      "Une fois la couronne refroidie, coupe-la en deux dans l'épaisseur.",
      "Garnis généreusement de crème praliné et replace le chapeau.",
      "Saupoudre de sucre glace avant de servir."
    ],
    "tip": "Astuce : utilise du praliné du commerce si tu n'as pas le temps d'en faire, le résultat reste délicieux."
  },
  {
    "id": "fr-tarte-citron-meringuee",
    "name": "Tarte au citron meringuée",
    "cuisine": "francaise",
    "difficulty": "difficile",
    "time": 75,
    "servings": 8,
    "ingredients": [
      { "key": "pain", "qty": "1 pâte sablée" },
      { "key": "citron", "qty": "4 citrons" },
      { "key": "œufs", "qty": "6 œufs" },
      { "key": "sucre", "qty": "200 g de sucre" },
      { "key": "beurre", "qty": "80 g de beurre" }
    ],
    "steps": [
      "Préchauffe le four à 180°C et fais cuire la pâte à blanc 15 minutes.",
      "Prépare la crème au citron : fais chauffer le jus de citron, le sucre et les jaunes d'œufs jusqu'à épaississement, puis incorpore le beurre.",
      "Verse la crème sur le fond de tarte cuit.",
      "Monte les blancs en neige avec un peu de sucre pour la meringue.",
      "Recouvre la tarte de meringue en formant des pics, puis passe au four ou au chalumeau pour dorer.",
      "Laisse refroidir avant de découper."
    ],
    "tip": "Astuce : un chalumeau de cuisine donne une meringue bien dorée sans recuire la crème."
  },
  {
    "id": "fr-quenelles-sauce-nantua",
    "name": "Quenelles sauce Nantua",
    "cuisine": "francaise",
    "difficulty": "difficile",
    "time": 90,
    "servings": 4,
    "ingredients": [
      { "key": "farine", "qty": "150 g de farine" },
      { "key": "beurre", "qty": "80 g de beurre" },
      { "key": "œufs", "qty": "3 œufs" },
      { "key": "lait", "qty": "25 cl de lait" },
      { "key": "crevettes", "qty": "200 g de crevettes ou écrevisses pour la sauce" },
      { "key": "crème fraîche", "qty": "20 cl de crème fraîche" }
    ],
    "steps": [
      "Prépare une pâte à choux épaisse avec l'eau, le beurre, la farine et les œufs.",
      "Forme des quenelles à la cuillère et poche-les quelques minutes dans l'eau frémissante jusqu'à ce qu'elles remontent à la surface.",
      "Pour la sauce, fais revenir les crevettes puis mixe-les avec la crème fraîche et un peu de concentré de tomate.",
      "Nappe les quenelles de sauce.",
      "Fais gratiner au four quelques minutes avant de servir."
    ],
    "tip": "Astuce : une spécialité lyonnaise un peu technique, mais très impressionnante une fois réussie."
  },
  {
    "id": "fr-canard-a-l-orange",
    "name": "Canard à l'orange",
    "cuisine": "francaise",
    "difficulty": "difficile",
    "time": 40,
    "servings": 4,
    "ingredients": [
      { "key": "canard", "qty": "4 magrets de canard" },
      { "key": "orange", "qty": "3 oranges" },
      { "key": "sucre", "qty": "50 g de sucre" },
      { "key": "vinaigre", "qty": "2 c. à soupe de vinaigre" }
    ],
    "steps": [
      "Quadrille la peau des magrets au couteau et fais-les cuire côté peau 6-8 minutes à la poêle.",
      "Retourne et poursuis la cuisson 4-5 minutes selon la cuisson désirée, réserve.",
      "Dans la même poêle, fais un caramel avec le sucre et le vinaigre.",
      "Ajoute le jus des oranges et laisse réduire quelques minutes.",
      "Tranche les magrets et nappe-les de sauce à l'orange."
    ],
    "tip": "Astuce : dégraisse un peu la poêle avant de préparer la sauce pour qu'elle ne soit pas trop grasse."
  },
  {
    "id": "fr-poulet-vin-jaune-morilles",
    "name": "Poulet au vin jaune et aux morilles",
    "cuisine": "francaise",
    "difficulty": "difficile",
    "time": 70,
    "servings": 4,
    "ingredients": [
      { "key": "poulet", "qty": "1 poulet coupé en morceaux" },
      { "key": "morilles", "qty": "30 g de morilles séchées" },
      { "key": "vin jaune", "qty": "20 cl de vin jaune (ou vin blanc sec à défaut)" },
      { "key": "crème fraîche", "qty": "20 cl de crème fraîche" }
    ],
    "steps": [
      "Fais tremper les morilles séchées dans un peu d'eau tiède pendant 30 minutes, puis égoutte-les en gardant l'eau de trempage.",
      "Fais dorer le poulet dans une cocotte.",
      "Ajoute le vin jaune et l'eau de trempage des morilles filtrée.",
      "Ajoute les morilles et laisse mijoter à couvert 35-40 minutes.",
      "Ajoute la crème fraîche en fin de cuisson et laisse épaissir quelques minutes."
    ],
    "tip": "Astuce : garde toujours l'eau de trempage des morilles, elle est pleine de saveur."
  },
  {
    "id": "fr-macarons",
    "name": "Macarons",
    "cuisine": "francaise",
    "difficulty": "difficile",
    "time": 90,
    "servings": 10,
    "ingredients": [
      { "key": "poudre d'amandes", "qty": "125 g de poudre d'amandes" },
      { "key": "sucre", "qty": "225 g de sucre glace + 125 g de sucre en poudre" },
      { "key": "œufs", "qty": "3 blancs d'œufs" },
      { "key": "chocolat", "qty": "100 g de chocolat pour la ganache" }
    ],
    "steps": [
      "Mixe finement la poudre d'amandes avec le sucre glace.",
      "Monte les blancs en neige en ajoutant le sucre en poudre petit à petit jusqu'à une meringue bien ferme.",
      "Incorpore le mélange amandes-sucre aux blancs en mélangeant jusqu'à obtenir une pâte souple et brillante.",
      "Dresse des petits ronds sur une plaque et laisse croûter 30 minutes à l'air libre.",
      "Enfourne 14-15 minutes à 150°C.",
      "Laisse refroidir puis garnis de ganache au chocolat et assemble par deux."
    ],
    "tip": "Astuce : le temps de croûtage avant cuisson est essentiel pour obtenir la fameuse collerette des macarons."
  },
  {
    "id": "fr-baeckeoffe",
    "name": "Baeckeoffe alsacien",
    "cuisine": "francaise",
    "difficulty": "difficile",
    "time": 240,
    "servings": 6,
    "ingredients": [
      { "key": "bœuf", "qty": "300 g de bœuf à mijoter" },
      { "key": "porc", "qty": "300 g d'épaule de porc" },
      { "key": "agneau", "qty": "300 g d'épaule d'agneau" },
      { "key": "pommes de terre", "qty": "1 kg de pommes de terre" },
      { "key": "oignon", "qty": "2 oignons" },
      { "key": "vin blanc", "qty": "50 cl de vin blanc d'Alsace" }
    ],
    "steps": [
      "La veille, fais mariner les viandes coupées en morceaux dans le vin blanc avec l'oignon émincé.",
      "Dans une grande terrine, dispose une couche de pommes de terre, puis de viande, en alternant.",
      "Verse la marinade par-dessus jusqu'à mi-hauteur.",
      "Couvre hermétiquement et enfourne à 150°C pendant 3 heures.",
      "Sers directement dans le plat de cuisson."
    ],
    "tip": "Astuce : la marinade de la veille est ce qui donne tout son parfum à ce plat alsacien."
  },
  {
    "id": "fr-saint-jacques-beurre-blanc",
    "name": "Saint-Jacques au beurre blanc",
    "cuisine": "francaise",
    "difficulty": "difficile",
    "time": 30,
    "servings": 4,
    "ingredients": [
      { "key": "saint-jacques", "qty": "12 noix de Saint-Jacques" },
      { "key": "échalote", "qty": "2 échalotes" },
      { "key": "vin blanc", "qty": "10 cl de vin blanc" },
      { "key": "beurre", "qty": "100 g de beurre froid" }
    ],
    "steps": [
      "Fais revenir les échalotes émincées dans le vin blanc et laisse réduire presque à sec.",
      "Incorpore le beurre froid petit à petit hors du feu en fouettant, jusqu'à obtenir une sauce onctueuse.",
      "Sale et poivre le beurre blanc, réserve au chaud sans bouillir.",
      "Fais chauffer une poêle bien chaude et saisis les Saint-Jacques 1 à 2 minutes de chaque côté.",
      "Nappe de beurre blanc et sers immédiatement."
    ],
    "tip": "Astuce : ne fais jamais bouillir le beurre blanc, il se diviserait."
  },
  {
    "id": "fr-tarte-bourdaloue",
    "name": "Tarte Bourdaloue (poires frangipane)",
    "cuisine": "francaise",
    "difficulty": "difficile",
    "time": 60,
    "servings": 8,
    "ingredients": [
      { "key": "pain", "qty": "1 pâte sablée" },
      { "key": "poires", "qty": "4 poires" },
      { "key": "poudre d'amandes", "qty": "100 g de poudre d'amandes" },
      { "key": "beurre", "qty": "80 g de beurre" },
      { "key": "œufs", "qty": "2 œufs" },
      { "key": "sucre", "qty": "80 g de sucre" }
    ],
    "steps": [
      "Préchauffe le four à 180°C et étale la pâte dans un moule.",
      "Pèle les poires et pochez-les quelques minutes dans de l'eau sucrée, puis coupe-les en lamelles.",
      "Mélange le beurre mou, le sucre, les œufs et la poudre d'amandes pour la frangipane.",
      "Étale la frangipane sur le fond de tarte et dispose les poires par-dessus.",
      "Enfourne 35-40 minutes jusqu'à ce que la frangipane soit bien dorée."
    ],
    "tip": "Astuce : des poires pas trop mûres se tiennent mieux à la cuisson."
  },
  {
    "id": "fr-kouign-amann",
    "name": "Kouign-amann",
    "cuisine": "francaise",
    "difficulty": "difficile",
    "time": 150,
    "servings": 8,
    "ingredients": [
      { "key": "farine", "qty": "250 g de farine" },
      { "key": "beurre", "qty": "200 g de beurre" },
      { "key": "sucre", "qty": "200 g de sucre" },
      { "key": "levure boulangère", "qty": "1 sachet de levure boulangère" }
    ],
    "steps": [
      "Prépare une pâte à pain avec la farine, la levure, l'eau et une pincée de sel, laisse-la lever 1 heure.",
      "Étale la pâte et incorpore le beurre et le sucre par pliages successifs, comme pour une pâte feuilletée.",
      "Laisse reposer au frais 30 minutes entre les pliages.",
      "Façonne la pâte dans un moule rond en remontant bien les bords.",
      "Enfourne 35-40 minutes à 200°C jusqu'à ce que le dessus soit bien caramélisé."
    ],
    "tip": "Astuce : le kouign-amann est meilleur tiède, le caramel est alors encore un peu coulant."
  },
  {
    "id": "fr-opera-gateau",
    "name": "Gâteau Opéra",
    "cuisine": "francaise",
    "difficulty": "difficile",
    "time": 120,
    "servings": 10,
    "ingredients": [
      { "key": "farine", "qty": "100 g de farine" },
      { "key": "poudre d'amandes", "qty": "100 g de poudre d'amandes" },
      { "key": "œufs", "qty": "6 œufs" },
      { "key": "chocolat", "qty": "200 g de chocolat noir" },
      { "key": "café", "qty": "café fort pour le sirop et la crème" },
      { "key": "beurre", "qty": "150 g de beurre" }
    ],
    "steps": [
      "Prépare un biscuit joconde avec la poudre d'amandes, la farine et les œufs, cuit en plaques fines.",
      "Prépare un sirop au café pour imbiber le biscuit.",
      "Prépare une crème au beurre au café et une ganache au chocolat.",
      "Monte le gâteau en alternant biscuit imbibé, crème au café et ganache au chocolat.",
      "Recouvre le dessus d'un glaçage au chocolat bien lisse.",
      "Réserve au frais au moins 2 heures avant de découper en parts nettes."
    ],
    "tip": "Astuce : un gâteau technique mais spectaculaire, prévois un peu de temps et de patience."
  },
  {
    "id": "fr-religieuses-chocolat",
    "name": "Religieuses au chocolat",
    "cuisine": "francaise",
    "difficulty": "difficile",
    "time": 100,
    "servings": 6,
    "ingredients": [
      { "key": "farine", "qty": "125 g de farine" },
      { "key": "beurre", "qty": "80 g de beurre" },
      { "key": "œufs", "qty": "4 œufs" },
      { "key": "chocolat", "qty": "200 g de chocolat noir" },
      { "key": "lait", "qty": "50 cl de lait pour la crème pâtissière" },
      { "key": "sucre", "qty": "100 g de sucre" }
    ],
    "steps": [
      "Prépare une pâte à choux et forme des petits et des grands choux sur une plaque.",
      "Enfourne 25-30 minutes à 180°C sans ouvrir la porte.",
      "Prépare une crème pâtissière au chocolat avec le lait, le sucre, les jaunes d'œufs et le chocolat fondu.",
      "Garnis les choux refroidis de crème pâtissière au chocolat.",
      "Nappe le dessus d'un glaçage au chocolat et assemble un petit chou sur un grand pour former la religieuse."
    ],
    "tip": "Astuce : utilise une poche à douille pour garnir proprement les choux par le dessous."
  },
  {
    "id": "fr-civet-boeuf-cepes",
    "name": "Civet de bœuf aux cèpes",
    "cuisine": "francaise",
    "difficulty": "difficile",
    "time": 150,
    "servings": 6,
    "ingredients": [
      { "key": "bœuf", "qty": "800 g de bœuf à mijoter" },
      { "key": "cèpes", "qty": "300 g de cèpes (frais ou séchés réhydratés)" },
      { "key": "vin rouge", "qty": "50 cl de vin rouge" },
      { "key": "oignon", "qty": "2 oignons" },
      { "key": "lardons", "qty": "100 g de lardons" }
    ],
    "steps": [
      "Fais dorer la viande coupée en morceaux dans une cocotte, réserve.",
      "Fais revenir les lardons et l'oignon émincé.",
      "Remets la viande, verse le vin rouge jusqu'à couvrir, sale et poivre.",
      "Laisse mijoter à couvert environ 2 heures à feu doux.",
      "Ajoute les cèpes 20 minutes avant la fin de cuisson.",
      "Sers avec des pommes de terre vapeur ou de la polenta."
    ],
    "tip": "Astuce : les cèpes séchés réhydratés ont un goût très concentré, parfait pour ce plat."
  }
];
