import { Phone, Mail, MapPin, Clock } from "lucide-react";
import bgContact from "@/assets/bg-contact.jpg";
import whatsappIcon from "@/assets/whatsapp-icon.png";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const Contact = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollReveal(0.1);
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollReveal(0.2);

  return (
    <section id="contato" className="relative py-16 sm:py-20 lg:py-28">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${bgContact})` }}
      >
        <div className="absolute inset-0 bg-steel-dark/90" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6">
        <div ref={headerRef} className={`text-center mb-10 sm:mb-16 reveal ${headerVisible ? "visible" : ""}`}>
          <span className="text-gold-light font-heading font-semibold text-sm tracking-widest uppercase">
            Fale conosco
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-primary-foreground mt-2">
            Entre em contato
          </h2>
          <p className="text-primary-foreground/70 mt-3 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base px-2">
            Solicite um orçamento ou tire suas dúvidas. Estamos prontos para atender você.
          </p>
        </div>

        <div ref={cardsRef} className={`grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12 stagger-children ${cardsVisible ? "visible" : ""}`}>
          <div className="text-center p-4 sm:p-6 bg-primary-foreground/5 backdrop-blur-sm rounded-xl border border-primary-foreground/10 hover:bg-primary-foreground/10 hover:-translate-y-1 transition-all duration-300">
            <Phone className="w-6 h-6 sm:w-8 sm:h-8 text-accent mx-auto mb-2 sm:mb-3" />
            <h3 className="text-primary-foreground font-heading font-semibold mb-1 text-xs sm:text-sm">Telefone</h3>
            <a
              href="tel:+5564999758324"
              className="text-primary-foreground/70 text-xs sm:text-sm hover:text-accent transition-colors"
            >
              (64) 99975-8324
            </a>
          </div>
          <div className="text-center p-4 sm:p-6 bg-primary-foreground/5 backdrop-blur-sm rounded-xl border border-primary-foreground/10 hover:bg-primary-foreground/10 hover:-translate-y-1 transition-all duration-300">
            <Mail className="w-6 h-6 sm:w-8 sm:h-8 text-accent mx-auto mb-2 sm:mb-3" />
            <h3 className="text-primary-foreground font-heading font-semibold mb-1 text-xs sm:text-sm">E-mail</h3>
            <a
              href="mailto:valdir.lima@vlbalke.com.br"
              className="text-primary-foreground/70 text-xs sm:text-sm hover:text-accent transition-colors break-all"
            >
              valdir.lima@vlbalke.com.br
            </a>
          </div>
          <div className="text-center p-4 sm:p-6 bg-primary-foreground/5 backdrop-blur-sm rounded-xl border border-primary-foreground/10 hover:bg-primary-foreground/10 hover:-translate-y-1 transition-all duration-300">
            <MapPin className="w-6 h-6 sm:w-8 sm:h-8 text-accent mx-auto mb-2 sm:mb-3" />
            <h3 className="text-primary-foreground font-heading font-semibold mb-1 text-xs sm:text-sm">Endereço</h3>
            <p className="text-primary-foreground/70 text-xs sm:text-sm">
              RUA 4, Qd 09, Lt 03
              <br />
              Setor Industrial II
            </p>
          </div>
          <div className="text-center p-4 sm:p-6 bg-primary-foreground/5 backdrop-blur-sm rounded-xl border border-primary-foreground/10 hover:bg-primary-foreground/10 hover:-translate-y-1 transition-all duration-300">
            <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-accent mx-auto mb-2 sm:mb-3" />
            <h3 className="text-primary-foreground font-heading font-semibold mb-1 text-xs sm:text-sm">Horário</h3>
            <p className="text-primary-foreground/70 text-xs sm:text-sm">
              Seg a Sex
              <br />
              07:30 às 17:48
            </p>
          </div>
        </div>

        <div ref={ctaRef} className={`text-center reveal-scale ${ctaVisible ? "visible" : ""}`}>
          <a
            href="https://wa.me/5564999758324"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 sm:gap-3 px-8 sm:px-10 py-3 sm:py-4 gradient-gold text-accent-foreground font-heading font-bold text-base sm:text-lg rounded-lg hover:opacity-90 transition-opacity shadow-lg glow-pulse"
          >
            <img src={whatsappIcon} alt="" className="w-5 h-5 sm:w-6 sm:h-6" />
            Falar pelo WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
