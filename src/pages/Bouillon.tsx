import LocationPage from "./LocationPage";

const Bouillon = () => (
  <LocationPage
    name="Bouillon"
    address="Rue de la Girafe 49, 6832 Sensenruth (Bouillon, Belgique)"
    description="Facilement accessible, le car wash se trouve le long de la N89 à Noirefontaine (à 10 minutes de la frontière française). Il s'agit de la seule station de lavage de la commune de Bouillon."
    images={[
      "https://car-wash.group/PICT/CWbouilAG3.jpg",
      "https://car-wash.group/PICT/cwbouillonBG2.jpg",
      "https://car-wash.group/PICT/cwbouillonHG.jpg",
      "https://car-wash.group/PICT/cwbouillonKG.jpg",
    ]}
    entity="SRL SWG Izel"
    tva="BE0662.716.668"
    siege="Rue de la Gare 68 - 6810 Izel (BE)"
    site="Rue de la Girafe 49 - 6832 Sensenruth (BE)"
  />
);

export default Bouillon;
