// Combine toutes les images par cuisine en un seul dictionnaire RECIPE_IMAGES.
// Chaque entrée : { src: "url", credit: "texte de crédit" }
const RECIPE_IMAGES = Object.assign(
  {},
  IMAGES_FRANCAISE,
  IMAGES_CHINOISE,
  IMAGES_JAPONAISE,
  IMAGES_COREENNE,
  IMAGES_ASIE_DU_SUD_EST,
  IMAGES_AMERICAINE,
  IMAGES_AFRICAINE,
  IMAGES_MONDE
);
