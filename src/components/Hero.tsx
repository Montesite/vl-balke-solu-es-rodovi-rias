import heroBg from "@/assets/hero-bg.jpg";
import logo from "@/assets/logo-vl-balke.png";
import whatsappIcon from "@/assets/whatsapp-icon.png";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center pt-20"
    >
      {/* Background with fixed parallax */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-steel-dark/90 via-steel-dark/70 to-steel-dark/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 text-center">
        <img
          src={logo}
          alt="Logo VL & Balke"
          className="h-16 sm:h-20 md:h-24 lg:h-32 w-auto mx-auto mb-6 sm:mb-8 animate-fade-in-up"
        />
        <h1
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-primary-foreground mb-4 sm:mb-6 animate-fade-in-up"
          style={{ animationDelay: "0.15s" }}
        >
          VL & Balke
        </h1>
        <h2
          className="text-base sm:text-lg md:text-xl lg:text-2xl text-gold-light max-w-3xl mx-auto mb-8 sm:mb-10 font-body leading-relaxed animate-fade-in-up px-2"
          style={{ animationDelay: "0.3s" }}
        >
          Excelência em manutenção e revisão de implementos rodoviários.
          Qualidade, segurança e durabilidade para o transporte de cargas.
        </h2>
        <div
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center animate-fade-in-up px-2"
          style={{ animationDelay: "0.45s" }}
        >
          <a
            href="https://wa.me/5564999758324"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 gradient-gold text-accent-foreground font-heading font-bold text-base sm:text-lg rounded-lg hover:opacity-90 transition-opacity shadow-lg glow-pulse"
          >
            <img src={whatsappIcon} alt="" className="w-5 h-5 sm:w-6 sm:h-6" />
            Solicitar orçamento
          </a>
          <a
            href="#servicos"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#servicos")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-gold/60 text-primary-foreground font-heading font-semibold text-base sm:text-lg rounded-lg hover:bg-gold/10 transition-colors"
          >
            Nossos serviços
          </a>
          <a
            href="/vitrine"
            className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-accent/60 text-primary-foreground font-heading font-semibold text-base sm:text-lg rounded-lg hover:bg-accent/10 transition-colors flex items-center justify-center gap-2"
          >
            🛒 Ver Vitrine de Produtos
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
