import { useState, useCallback } from "react";
import { MapPin, Clock, Phone, Droplets, Car, CreditCard, Sparkles, ArrowLeft, ZoomIn } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Lightbox from "@/components/Lightbox";

interface LocationPageProps {
  name: string;
  address: string;
  description: string;
  images: string[];
  entity: string;
  tva?: string;
  siret?: string;
  siege: string;
  site: string;
  comingSoon?: boolean;
}

const LocationPage = ({
  name,
  address,
  description,
  images,
  entity,
  tva,
  siret,
  siege,
  site,
  comingSoon,
}: LocationPageProps) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (i: number) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = useCallback(() =>
    setLightboxIndex((i) => (i === null ? 0 : (i - 1 + images.length) % images.length)), [images.length]);
  const nextImage = useCallback(() =>
    setLightboxIndex((i) => (i === null ? 0 : (i + 1) % images.length)), [images.length]);

  return (
    <div className="min-h-screen">
      <Navbar />

      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          current={lightboxIndex}
          alt={`Car Wash ${name}`}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
          onSelect={setLightboxIndex}
        />
      )}

      <section className="pt-16 min-h-[60vh] flex flex-col lg:flex-row">
        <div className="flex-1 flex flex-col justify-center px-8 lg:px-16 xl:px-24 py-16">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-primary text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Retour
          </Link>
          <h1 className="text-6xl md:text-7xl xl:text-8xl text-primary leading-none mb-6">
            {name}
          </h1>
          {comingSoon && (
            <div className="inline-flex bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold tracking-widest uppercase mb-6 w-fit rounded-sm">
              Bientôt disponible
            </div>
          )}
          <div className="flex flex-col gap-3 text-sm text-muted-foreground mb-6">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
              <span>{address}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-primary" />
              <a href="tel:0032476873254" className="hover:text-primary transition-colors">+32 476 87 32 54</a>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-primary" />
              <span>Ouvert 7j/7 — 24h/24</span>
            </div>
          </div>
          <p className="text-muted-foreground font-light max-w-lg leading-relaxed">{description}</p>
        </div>

        {/* Image hero cliquable */}
        <div
          className="flex-1 relative overflow-hidden min-h-[350px] lg:min-h-0 cursor-pointer group"
          onClick={() => openLightbox(0)}
        >
          <img src={images[0]} alt={`Car Wash ${name}`} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent lg:bg-gradient-to-r lg:from-background/10 lg:to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="bg-white/10 backdrop-blur-sm rounded-full p-4">
              <ZoomIn className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </section>

      {images.length > 1 && (
        <section className="px-8 lg:px-16 xl:px-24 py-12">
          <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((img, i) => (
              <div
                key={i}
                className="aspect-[4/3] overflow-hidden rounded-sm cursor-pointer group relative"
                onClick={() => openLightbox(i)}
              >
                <img
                  src={img}
                  alt={`${name} - photo ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <ZoomIn className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {!comingSoon && (
        <section className="py-20 px-8 lg:px-16 xl:px-24 bg-secondary/50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl text-primary mb-10">Services</h2>
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {[
                {
                  icon: Droplets,
                  title: "Self-Service",
                  desc: "Lavez vous-même votre véhicule à l'aide de nos jets haute pression et de nos produits professionnels.",
                },
                {
                  icon: Car,
                  title: "Lavage Automatique",
                  desc: "Installez votre voiture dans le hall de votre choix (Hall A ou Hall B), et la machine effectue automatiquement le lavage complet.",
                },
                {
                  icon: CreditCard,
                  title: "Caisse Automatique & Carte",
                  desc: "Achetez des jetons, choisissez un programme, ou utilisez votre carte rechargeable. Paiement en espèces, carte bancaire ou carte de lavage.",
                },
                {
                  icon: Sparkles,
                  title: "Aspirateurs",
                  desc: "Pour un véhicule propre à l'extérieur comme à l'intérieur, profitez de nos aspirateurs sur place fonctionnant avec des jetons.",
                },
              ].map((s) => (
                <div key={s.title} className="flex gap-5 bg-background p-6 rounded-sm border border-border">
                  <s.icon className="w-7 h-7 text-primary shrink-0 mt-1" />
                  <div>
                    <h3 className="text-2xl text-foreground mb-2">{s.title}</h3>
                    <p className="text-sm text-muted-foreground font-light leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-background p-8 rounded-sm border border-border">
              <h3 className="text-2xl text-foreground mb-4">La carte de lavage rechargeable</h3>
              <p className="text-sm text-muted-foreground font-light leading-relaxed mb-4">
                La carte de lavage fonctionne comme une carte bancaire prépayée. Vous y chargez le montant de votre choix, puis vous pouvez l'utiliser à tout moment pour :
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground font-light">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  Acheter des jetons
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  Sélectionner un programme de lavage automatique
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  Payer vos lavages sans sortir votre portefeuille
                </li>
              </ul>
              <p className="text-sm text-muted-foreground font-light mt-4">
                Idéale pour les <strong className="text-foreground font-medium">clients réguliers</strong> (particuliers ou entreprises) et permet d'obtenir facilement une facture.
              </p>
            </div>
          </div>
        </section>
      )}

      {!comingSoon && (
        <section className="py-20 px-8 lg:px-16 xl:px-24">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl text-primary mb-10">Tarifs</h2>
            <div className="flex justify-center">
              <img
                src="https://car-wash.group/PICT/cwtarifs.png"
                alt="Tarifs Car Wash"
                className="max-w-full rounded-sm border border-border"
              />
            </div>
          </div>
        </section>
      )}

      <section className="py-12 px-8 lg:px-16 xl:px-24 border-t border-border">
        <div className="max-w-6xl mx-auto text-xs text-muted-foreground space-y-1">
          <p className="font-semibold text-foreground">{entity}</p>
          {tva && <p>TVA: {tva}</p>}
          {siret && <p>Siret: {siret}</p>}
          <p>Siège social : {siege}</p>
          <p>Site : {site}</p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LocationPage;
