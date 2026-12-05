// Images libres de droits pour les recettes monde.
const IMAGES_MONDE = {
  "houmous-maison": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Hummus_from_The_Nile.jpg/960px-Hummus_from_The_Nile.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Paul Goyette (CC BY-SA 2.0), via Wikimedia Commons"
  },
  "falafels": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Falafel.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "credit": "Photo : The original uploader was Jerem at French Wikipedia. (CC BY-SA 3.0), via Wikimedia Commons"
  },
  "wd-poulet-tikka-masala": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Chicken_tikka_masala.jpg/960px-Chicken_tikka_masala.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Michael Hays (CC BY 2.0), via Wikimedia Commons"
  },
  "wd-biryani-poulet": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Chicken_biryani_02-06-2015_%28India%29.jpg/960px-Chicken_biryani_02-06-2015_%28India%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Shivani shipra (CC BY-SA 4.0), via Wikimedia Commons"
  },
  "wd-naan-maison": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Naan_Bread.JPG/960px-Naan_Bread.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Siddhantsahni28 (CC BY-SA 4.0), via Wikimedia Commons"
  },
  "wd-pakoras-legumes": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Vegetable_Pakora_-_Kolkata_2014-01-27_7522.JPG/960px-Vegetable_Pakora_-_Kolkata_2014-01-27_7522.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Biswarup Ganguly (CC BY 3.0), via Wikimedia Commons"
  },
  "wd-chana-masala": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Chana_masala_gravy.JPG/960px-Chana_masala_gravy.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Seena.ge (CC BY-SA 4.0), via Wikimedia Commons"
  },
  "wd-riz-pilaf-epices": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Riz_pilaf_au_riz_rouge_de_Camargue.jpg/960px-Riz_pilaf_au_riz_rouge_de_Camargue.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Véronique PAGNIER (CC BY-SA 3.0), via Wikimedia Commons"
  },
  "wd-samosas-legumes": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Samosa_and_vegetable_chop.JPG/960px-Samosa_and_vegetable_chop.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Bihans91 (CC BY-SA 4.0), via Wikimedia Commons"
  },
  "wd-baingan-bharta": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Baingan_bharta.JPG/960px-Baingan_bharta.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Deboli Dutta (CC BY-SA 4.0), via Wikimedia Commons"
  },
  "wd-poulet-beurre": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Butter_Chicken_%282446546141%29.jpg/960px-Butter_Chicken_%282446546141%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Mack Male from Edmonton, AB, Canada (CC BY-SA 2.0), via Wikimedia Commons"
  },
  "wd-taboule-libanais": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Flickr_-_cyclonebill_-_Tabbouleh.jpg/960px-Flickr_-_cyclonebill_-_Tabbouleh.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : cyclonebill (CC BY-SA 2.0), via Wikimedia Commons"
  },
  "wd-baba-ganoush": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Baba_Ghanoush.jpg/960px-Baba_Ghanoush.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Basel15 at English Wikipedia (Public domain), via Wikimedia Commons"
  },
  "wd-brochettes-kebab-poulet": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Chicken_Shish_Kebab_%2834220281251%29.jpg/960px-Chicken_Shish_Kebab_%2834220281251%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : pelican from Tokyo, Japan (CC BY-SA 2.0), via Wikimedia Commons"
  },
  "wd-fattoush": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/9/93/Fattoush_mixed-salad.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "credit": "Photo : Arousing Appetites (CC BY-SA 3.0), via Wikimedia Commons"
  },
  "wd-baklava-simplifie": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Baklava_-_Turkish_special%2C_80-ply.JPEG/960px-Baklava_-_Turkish_special%2C_80-ply.JPEG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Kultigin (Public domain), via Wikimedia Commons"
  },
  "wd-salade-grecque": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/8/88/GreekSalad.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "credit": "Photo : en:User:Action st (CC BY-SA 3.0), via Wikimedia Commons"
  },
  "wd-tzatziki": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Tzatziki_meze_or_appetizer%2C_also_used_as_a_sauce.jpg/960px-Tzatziki_meze_or_appetizer%2C_also_used_as_a_sauce.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Nikodem Nijaki (CC BY-SA 3.0), via Wikimedia Commons"
  },
  "wd-souvlaki-poulet": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Chicken_souvlaki_at_Hellenic_2.jpg/960px-Chicken_souvlaki_at_Hellenic_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Orderinchaos (CC BY-SA 4.0), via Wikimedia Commons"
  },
  "wd-spanakopita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Spanakopita_ingredients.jpg/960px-Spanakopita_ingredients.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Crystal (CC BY 2.0), via Wikimedia Commons"
  },
  "wd-pates-carbonara": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Spaghetti_alla_Carbonara.jpg/960px-Spaghetti_alla_Carbonara.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Mattes Boch (Mboch on English Wikipedia) (Public domain), via Wikimedia Commons"
  },
  "wd-risotto-champignons": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Mushroom_Risotto_%284789418371%29.jpg/960px-Mushroom_Risotto_%284789418371%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Katrin Gilger (CC BY-SA 2.0), via Wikimedia Commons"
  },
  "wd-lasagnes-maison": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Meaty_Lasagna_8of8_%288736299782%29.jpg/960px-Meaty_Lasagna_8of8_%288736299782%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Breville USA (CC BY 2.0), via Wikimedia Commons"
  },
  "wd-pates-pesto-maison": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Pesto_Pasta_Salad.jpg/960px-Pesto_Pasta_Salad.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Whitney from Chicago, IL (CC BY 2.0), via Wikimedia Commons"
  },
  "wd-bruschetta-tomates-basilic": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Tomato_Bruschetta_ingredients.png/960px-Tomato_Bruschetta_ingredients.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : GeoO (CC BY-SA 4.0), via Wikimedia Commons"
  },
  "wd-osso-bucco": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/e/e1/Ossobuco.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "credit": "Photo : Mogens Engelund (CC BY-SA 3.0), via Wikimedia Commons"
  },
  "wd-minestrone": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Minestrone_soup.jpg/960px-Minestrone_soup.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Katrin Morenz from Aachen, Deutschland (CC BY-SA 2.0), via Wikimedia Commons"
  },
  "wd-tiramisu": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Dessert_Tiramisu.jpg/960px-Dessert_Tiramisu.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Javier Lastras (CC BY 2.0), via Wikimedia Commons"
  },
  "wd-paella-poulet-chorizo": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/01_Paella_Valenciana_original.jpg/960px-01_Paella_Valenciana_original.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Jan Harenburg (CC BY-SA 4.0), via Wikimedia Commons"
  },
  "wd-tortilla-espagnole": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Bocadillo_de_Tortilla_de_patatas_-_34.jpg/960px-Bocadillo_de_Tortilla_de_patatas_-_34.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Tamorlan (CC BY 3.0), via Wikimedia Commons"
  },
  "wd-gaspacho": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Gazpacho_Cazuela_Barro.jpg/960px-Gazpacho_Cazuela_Barro.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Bocadorada (CC BY-SA 2.0), via Wikimedia Commons"
  },
  "wd-patatas-bravas": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Patatas_bravas_madrid.jpg/960px-Patatas_bravas_madrid.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Krista (CC BY 2.0), via Wikimedia Commons"
  },
  "wd-albondigas": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Albondigas_La_Nacional.jpg/960px-Albondigas_La_Nacional.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Krista (CC BY 2.0), via Wikimedia Commons"
  },
  "wd-tacos-al-pastor": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/001_Tacos_de_carnitas%2C_carne_asada_y_al_pastor.jpg/960px-001_Tacos_de_carnitas%2C_carne_asada_y_al_pastor.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Larry Miller (CC BY-SA 2.0), via Wikimedia Commons"
  },
  "wd-guacamole-maison": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Guacamole_IMGP1256.jpg/960px-Guacamole_IMGP1256.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Nikodem Nijaki (CC BY-SA 3.0), via Wikimedia Commons"
  },
  "wd-enchiladas-poulet": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Slow_Cooker_Stacked_Chicken_Enchiladas_2_%2829001071581%29.jpg/960px-Slow_Cooker_Stacked_Chicken_Enchiladas_2_%2829001071581%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Sharon Chen from Austin, United States (CC BY 2.0), via Wikimedia Commons"
  },
  "wd-pico-de-gallo": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/A_girl_enjoying_Pico_de_Gallo_for_the_first_time.jpg/960px-A_girl_enjoying_Pico_de_Gallo_for_the_first_time.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : David Shankbone (CC BY 3.0), via Wikimedia Commons"
  },
  "wd-mole-poulet": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Mole_Poblano.jpg/960px-Mole_Poblano.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Melissa Doroquez (CC BY-SA 2.0), via Wikimedia Commons"
  },
  "wd-ceviche-poisson": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Ceviche_del_Per%C3%BA.jpg/960px-Ceviche_del_Per%C3%BA.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : No machine-readable author provided. Manuel González Olaechea assumed (based on  (CC BY 3.0), via Wikimedia Commons"
  },
  "wd-empanadas-argentines": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Empanada_%28versi%C3%B3n_argentina%29_de_carne_dulce.jpg/960px-Empanada_%28versi%C3%B3n_argentina%29_de_carne_dulce.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Ezarate (CC BY-SA 3.0), via Wikimedia Commons"
  },
  "wd-arepas-colombiennes": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Arepa_de_trigo.JPG/960px-Arepa_de_trigo.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Pintoandres90 (CC BY-SA 3.0), via Wikimedia Commons"
  },
  "wd-pierogi-maison": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Pierogi%2C_Gniezno%2C_Polonia3.jpg/960px-Pierogi%2C_Gniezno%2C_Polonia3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Diego Delso (CC BY-SA 3.0), via Wikimedia Commons"
  },
  "wd-bortsch": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Borscht_with_bread.jpg/960px-Borscht_with_bread.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Juerg Vollmer from Zürich, Schweiz (CC BY-SA 2.0), via Wikimedia Commons"
  },
  "wd-goulasch-hongrois": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Hungarian_goulash_soup.jpg/960px-Hungarian_goulash_soup.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Hu Totya (CC BY-SA 3.0), via Wikimedia Commons"
  },
  "wd-blinis-russes": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Blini_Tanya.jpg/960px-Blini_Tanya.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : The original uploader was Hugo.arg at Lithuanian Wikipedia. (Public domain), via Wikimedia Commons"
  },
  "wd-buddha-bowl-quinoa": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/BuddhaBowlLot.jpg/960px-BuddhaBowlLot.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : PizzaMan (CC BY-SA 4.0), via Wikimedia Commons"
  },
  "wd-soupe-courge-butternut": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Butternut_Squash_Soup_with_Red_Peppers_%285053437250%29.jpg/960px-Butternut_Squash_Soup_with_Red_Peppers_%285053437250%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Vegan Feast Catering (CC BY 2.0), via Wikimedia Commons"
  },
  "curry-lentilles": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/0/0f/Tadka_Daal_%28Indian_lentil_curry%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "credit": "Photo : rovingI (CC BY 2.0), via Wikimedia Commons"
  },
  "wd-raita-concombre": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/9/90/Raita_with_cucumber_and_mint.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "credit": "Photo : Elisabeth Nara at English Wikipedia (CC BY-SA 3.0), via Wikimedia Commons"
  },
  "wd-kefta-agneau": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/4/47/Kofta_or_Kebab%5E_-_geograph.org.uk_-_3443200.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "credit": "Photo : N Chadwick (CC BY-SA 2.0), via Wikimedia Commons"
  },
  "wd-moussaka": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/3/30/Lamb_moussaka_at_the_Vine_Inn%2C_Ower_-_geograph.org.uk_-_184213.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "credit": "Photo : Peter Jordan (CC BY-SA 2.0), via Wikimedia Commons"
  },
  "wd-quesadillas": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/5/5c/Chicken_quesadilla_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "credit": "Photo : Skylark g (CC BY-SA 3.0), via Wikimedia Commons"
  },
  "wd-feijoada-simplifiee": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/8/84/Feijoada_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "credit": "Photo : Wikimedia Commons (CC BY-SA 3.0)"
  },
  "wd-riz-haricots-noirs-bresilien": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Rice_and_beans%2C_Hotel_in_Itatiaia.jpeg/960px-Rice_and_beans%2C_Hotel_in_Itatiaia.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "credit": "Photo : Henrique Dante de Almeida (CC BY-SA 3.0), via Wikimedia Commons"
  },
  "wd-burger-haricots-noirs": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/2/23/Vegetarian_black_bean_burger_with_homefries.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "credit": "Photo : Bing from Boston, United States (CC BY 2.0), via Wikimedia Commons"
  },
  "wd-salade-lentilles-tiede": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/2/2b/Lentil_salad_%287668557930%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    "credit": "Photo : Lablascovegmenu from London (CC BY 2.0), via Wikimedia Commons"
  }
};
