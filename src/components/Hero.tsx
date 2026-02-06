import heroBg from "@/assets/hero-bg.jpg";
import logo from "@/assets/logo-vl-balke.png";
import { useParallax } from "@/hooks/use-parallax";

const Hero = () => {
  const { ref, offset } = useParallax(0.4);

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Background with parallax */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Oficina industrial de implementos rodoviários"
          className="w-full h-[120%] object-cover will-change-transform"
          style={{ transform: `translateY(${offset}px)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-steel-dark/90 via-steel-dark/70 to-steel-dark/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <img
          src={logo}
          alt="Logo VL & Balke"
          className="h-24 md:h-32 w-auto mx-auto mb-8 animate-fade-in-up"
        />
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-primary-foreground mb-6 animate-fade-in-up"
          style={{ animationDelay: "0.15s" }}
        >
          VL & Balke
        </h1>
        <h2
          className="text-lg md:text-xl lg:text-2xl text-gold-light max-w-3xl mx-auto mb-10 font-body leading-relaxed animate-fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          Excelência em manutenção e revisão de implementos rodoviários.
          Qualidade, segurança e durabilidade para o transporte de cargas.
        </h2>
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
          style={{ animationDelay: "0.45s" }}
        >
          <a
            href="https://wa.me/5564999758324"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 gradient-gold text-accent-foreground font-heading font-bold text-lg rounded-lg hover:opacity-90 transition-opacity shadow-lg"
          >
            Solicitar orçamento
          </a>
          <a
            href="#servicos"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#servicos")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-4 border-2 border-gold/60 text-primary-foreground font-heading font-semibold text-lg rounded-lg hover:bg-gold/10 transition-colors"
          >
            Nossos serviços
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
