import { MapPin, Clock, Phone, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

const allImages = [
  "https://car-wash.group/PICT/CWbouilAG3.jpg",
  "https://car-wash.group/PICT/cwbouillonBG2.jpg",
  "https://car-wash.group/PICT/cwbouillonHG.jpg",
  "https://car-wash.group/PICT/cwbouillonKG.jpg",
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState<Record<number, boolean>>({});

  const next = useCallback(() => setCurrent((c) => (c + 1) % allImages.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + allImages.length) % allImages.length), []);

  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {allImages.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`Car Wash Group - Station ${i + 1}`}
          onLoad={() => setLoaded((prev) => ({ ...prev, [i]: true }))}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            i === current && loaded[i] ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-6xl md:text-8xl xl:text-9xl text-white leading-none mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
          CAR WASH GROUP
        </h1>
        <p className="text-lg md:text-xl text-white/80 max-w-lg mb-8 font-light">
          Bienvenue sur le site de nos car wash en{" "}
          <strong className="text-white font-semibold">Gaume</strong> et{" "}
          <strong className="text-white font-semibold">Ardennes</strong> (BE et FR)
        </p>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-white/70 mb-10">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary" />
            <span>Ouvert 7j/7 — 24h/24</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-primary" />
            <a href="tel:0032476873254" className="hover:text-white transition-colors">+32 476 87 32 54</a>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            <span>3 sites : Bouillon · Izel · Wé</span>
          </div>
        </div>

        <a
          href="#stations"
          className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-4 text-sm font-semibold tracking-widest uppercase hover:opacity-90 transition-opacity rounded-sm"
        >
          Découvrir nos stations
        </a>
      </div>

      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full p-3 transition-colors"
        aria-label="Image précédente"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full p-3 transition-colors"
        aria-label="Image suivante"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {allImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all ${
              i === current ? "bg-primary w-8" : "bg-white/40 w-2"
            }`}
            aria-label={`Image ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
