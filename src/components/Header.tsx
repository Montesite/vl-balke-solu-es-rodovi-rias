import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import logo from "@/assets/logo-vl-balke.png";
import whatsappIcon from "@/assets/whatsapp-icon.png";

const navItems = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Missão", href: "#missao" },
  { label: "Localização", href: "#localizacao" },
  { label: "Contato", href: "#contato" },
  { label: "🛒 Vitrine", href: "/vitrine", isExternal: true },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (href: string) => {
    setIsOpen(false);
    if (location.pathname !== "/") {
      navigate("/" + href);
    } else {
      const el = document.querySelector(href);
      if (el) {
        const headerHeight = 80;
        const top = el.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-primary/95 backdrop-blur-md shadow-lg"
          : "bg-primary/80 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between h-20">
        <a href="#inicio" onClick={() => handleClick("#inicio")} className="flex items-center gap-3">
          <img src={logo} alt="Logo VL & Balke" className="h-12 w-auto" />
          <span className="text-primary-foreground font-heading font-bold text-xl hidden sm:block">
            VL & Balke
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Menu principal">
          {navItems.map((item) =>
            item.isExternal ? (
              <a
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors rounded-md"
              >
                {item.label}
              </a>
            ) : (
              <button
                key={item.href}
                onClick={() => handleClick(item.href)}
                className="px-4 py-2 text-sm font-medium text-primary-foreground/80 hover:text-accent transition-colors rounded-md"
              >
                {item.label}
              </button>
            )
          )}
          <a
            href="https://wa.me/5564999758324"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 px-5 py-2.5 gradient-gold text-accent-foreground font-semibold text-sm rounded-md hover:opacity-90 transition-opacity inline-flex items-center gap-2"
          >
            <img src={whatsappIcon} alt="" className="w-4 h-4" />
            Solicitar orçamento
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-primary-foreground p-2"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <nav className="lg:hidden bg-primary/95 backdrop-blur-md border-t border-primary-foreground/10 pb-4" aria-label="Menu mobile">
          {navItems.map((item) =>
            item.isExternal ? (
              <a
                key={item.href}
                href={item.href}
                className="block w-full text-left px-6 py-3 text-accent hover:bg-primary-foreground/5 transition-colors text-sm font-medium"
              >
                {item.label}
              </a>
            ) : (
              <button
                key={item.href}
                onClick={() => handleClick(item.href)}
                className="block w-full text-left px-6 py-3 text-primary-foreground/80 hover:text-accent hover:bg-primary-foreground/5 transition-colors text-sm font-medium"
              >
                {item.label}
              </button>
            )
          )}
          <div className="px-6 pt-2">
            <a
              href="https://wa.me/5564999758324"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center px-5 py-2.5 gradient-gold text-accent-foreground font-semibold text-sm rounded-md inline-flex items-center justify-center gap-2 w-full"
            >
              <img src={whatsappIcon} alt="" className="w-4 h-4" />
              Solicitar orçamento
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
