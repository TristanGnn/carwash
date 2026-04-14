import { MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface LocationCardProps {
  name: string;
  address: string;
  description: string;
  image: string;
  link: string;
  comingSoon?: boolean;
}

const LocationCard = ({ name, address, description, image, link, comingSoon }: LocationCardProps) => {
  return (
    <Link
      to={link}
      className="group block relative overflow-hidden rounded-sm bg-card border border-border hover:border-primary/30 transition-all duration-500"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={`Car Wash ${name}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {comingSoon && (
          <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-4 py-1 text-xs font-semibold tracking-widest uppercase">
            Bientôt
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-3xl text-primary mb-2">{name}</h3>
        <div className="flex items-start gap-2 text-sm text-muted-foreground mb-3">
          <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-primary/60" />
          <span>{address}</span>
        </div>
        <p className="text-sm text-muted-foreground font-light leading-relaxed mb-4">
          {description}
        </p>
        <div className="flex items-center gap-2 text-primary text-sm font-semibold tracking-wide uppercase group-hover:gap-3 transition-all">
          <span>Voir les détails</span>
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </Link>
  );
};

export default LocationCard;
