import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const links = [
    { label: "Accueil", href: "/" },
    { label: "Bouillon", href: "/bouillon" },
    { label: "Izel", href: "/izel" },
    { label: "Wé", href: "/we" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 h-16">
        <Link to="/" className="text-2xl text-primary tracking-wider" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
          CAR WASH GROUP
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              className={`text-sm tracking-wide uppercase transition-colors ${
                location.pathname === l.href ? "text-primary font-semibold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a href="tel:0032476873254" className="flex items-center gap-2 text-primary text-sm font-semibold">
            <Phone className="w-4 h-4" />
            <span className="hidden lg:inline">+32 476 87 32 54</span>
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-foreground">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background border-b border-border px-6 pb-6 space-y-4">
          {links.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              onClick={() => setOpen(false)}
              className={`block text-sm tracking-wide uppercase ${
                location.pathname === l.href ? "text-primary font-semibold" : "text-muted-foreground"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a href="tel:0032476873254" className="flex items-center gap-2 text-primary text-sm font-semibold">
            <Phone className="w-4 h-4" />
            +32 476 87 32 54
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
