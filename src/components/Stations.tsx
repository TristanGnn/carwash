import LocationCard from "./LocationCard";

const locations = [
  {
    name: "Bouillon",
    address: "Rue de la Girafe 49, 6832 Sensenruth (Bouillon, Belgique)",
    description: "Le long de la N89 à Noirefontaine, à 10 minutes de la frontière française. Seule station de lavage de la commune de Bouillon.",
    image: "https://car-wash.group/PICT/CWacbo9.jpg",
    link: "/bouillon",
  },
  {
    name: "Izel",
    address: "Rue de la Gare 68, 6810 Izel (Chiny, Belgique)",
    description: "Le long de la N83 entre Jamoigne et Florenville. Seule station de lavage de la commune de Chiny.",
    image: "https://car-wash.group/PICT/cwizellufondbtx.jpg",
    link: "/izel",
  },
  {
    name: "Wé",
    address: "Rue Clément Ader 37, Zoning industriel de Wé, 08110 Carignan (France)",
    description: "Facilement accessible dans le Zoning industriel de Wé à Carignan.",
    image: "https://car-wash.group/PICT/cwwetempacc.jpg",
    link: "/we",
    comingSoon: true,
  },
];

const Stations = () => {
  return (
    <section id="stations" className="py-20 px-8 lg:px-16 xl:px-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-6xl text-primary mb-2">Nos Stations</h2>
        <p className="text-muted-foreground mb-12 text-lg font-light">
          Trouvez la station la plus proche de chez vous
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {locations.map((loc) => (
            <LocationCard key={loc.name} {...loc} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stations;
