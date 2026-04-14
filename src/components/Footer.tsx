import { Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16 px-8 lg:px-16 xl:px-24">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-3xl text-primary mb-4">CAR WASH GROUP</h3>
            <p className="text-sm opacity-70 font-light leading-relaxed">
              Nous espérons que vous trouverez toutes les informations utiles à votre passage dans l'une de nos stations de lavage.
            </p>
          </div>
          <div>
            <h4 className="text-xl mb-4">Contact</h4>
            <div className="flex items-center gap-3 text-sm opacity-70 mb-3">
              <Phone className="w-4 h-4 text-primary" />
              <a href="tel:0032476873254" className="hover:text-primary transition-colors">+32 476 87 32 54</a>
            </div>
            <p className="text-sm opacity-70">Ouvert 7j/7 — 24h/24</p>
          </div>
          <div>
            <h4 className="text-xl mb-4">Nos Sites</h4>
            <div className="space-y-2 text-sm opacity-70">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span>Bouillon — Rue de la Girafe 49</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span>Izel — Rue de la Gare 68</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span>Wé — Rue Clément Ader 37</span>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs opacity-50">
          <span>© {new Date().getFullYear()} car-wash.group — Tous droits réservés</span>
          <span>SRL SWG Izel — TVA: BE0662.716.668</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
