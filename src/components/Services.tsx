import { Droplets, Car, CreditCard, Sparkles } from "lucide-react";

const services = [
  {
    icon: Droplets,
    title: "Self-Service",
    description: "Lavez vous-même votre véhicule à l'aide de nos jets haute pression et produits professionnels.",
  },
  {
    icon: Car,
    title: "Lavage Automatique",
    description: "Installez votre voiture dans le hall, la machine effectue le lavage complet automatiquement.",
  },
  {
    icon: CreditCard,
    title: "Carte Rechargeable",
    description: "Une carte prépayée pour payer vos lavages facilement. Idéale pour les clients réguliers.",
  },
  {
    icon: Sparkles,
    title: "Aspirateurs",
    description: "Finalisez le nettoyage intérieur avec nos aspirateurs sur place, fonctionnant avec des jetons.",
  },
];

const Services = () => {
  return (
    <section className="py-20 px-8 lg:px-16 xl:px-24 bg-secondary/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-6xl text-primary mb-2">Nos Services</h2>
        <p className="text-muted-foreground mb-12 text-lg font-light">
          Plusieurs solutions pour entretenir votre véhicule
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-background p-8 rounded-sm border border-border hover:border-primary/20 transition-colors group"
            >
              <service.icon className="w-8 h-8 text-primary mb-5 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl text-foreground mb-3">{service.title}</h3>
              <p className="text-sm text-muted-foreground font-light leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
