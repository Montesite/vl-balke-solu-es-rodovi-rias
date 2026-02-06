import { Phone, Mail, MapPin, Clock } from "lucide-react";
import bgContact from "@/assets/bg-contact.jpg";
import { useParallax } from "@/hooks/use-parallax";

const Contact = () => {
  const { ref, offset } = useParallax(0.3);

  return (
    <section id="contato" ref={ref} className="relative py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={bgContact}
          alt=""
          className="w-full h-[120%] object-cover will-change-transform"
          style={{ transform: `translateY(${offset}px)` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-steel-dark/90" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-gold-light font-heading font-semibold text-sm tracking-widest uppercase">
            Fale conosco
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mt-2">
            Entre em contato
          </h2>
          <p className="text-primary-foreground/70 mt-4 max-w-2xl mx-auto">
            Solicite um orçamento ou tire suas dúvidas. Estamos prontos para atender você.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="text-center p-6 bg-primary-foreground/5 backdrop-blur-sm rounded-xl border border-primary-foreground/10">
            <Phone className="w-8 h-8 text-accent mx-auto mb-3" />
            <h3 className="text-primary-foreground font-heading font-semibold mb-1 text-sm">Telefone</h3>
            <a href="tel:+5564999758324" className="text-primary-foreground/70 text-sm hover:text-accent transition-colors">
              (64) 99975-8324
            </a>
          </div>
          <div className="text-center p-6 bg-primary-foreground/5 backdrop-blur-sm rounded-xl border border-primary-foreground/10">
            <Mail className="w-8 h-8 text-accent mx-auto mb-3" />
            <h3 className="text-primary-foreground font-heading font-semibold mb-1 text-sm">E-mail</h3>
            <a href="mailto:valdir.lima@vlbalke.com.br" className="text-primary-foreground/70 text-sm hover:text-accent transition-colors break-all">
              valdir.lima@vlbalke.com.br
            </a>
          </div>
          <div className="text-center p-6 bg-primary-foreground/5 backdrop-blur-sm rounded-xl border border-primary-foreground/10">
            <MapPin className="w-8 h-8 text-accent mx-auto mb-3" />
            <h3 className="text-primary-foreground font-heading font-semibold mb-1 text-sm">Endereço</h3>
            <p className="text-primary-foreground/70 text-sm">RUA 4, Qd 09, Lt 03<br />Setor Industrial II</p>
          </div>
          <div className="text-center p-6 bg-primary-foreground/5 backdrop-blur-sm rounded-xl border border-primary-foreground/10">
            <Clock className="w-8 h-8 text-accent mx-auto mb-3" />
            <h3 className="text-primary-foreground font-heading font-semibold mb-1 text-sm">Horário</h3>
            <p className="text-primary-foreground/70 text-sm">Seg a Sex<br />07:30 às 17:48</p>
          </div>
        </div>

        <div className="text-center">
          <a
            href="https://wa.me/5564999758324"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 gradient-gold text-accent-foreground font-heading font-bold text-lg rounded-lg hover:opacity-90 transition-opacity shadow-lg"
          >
            Falar pelo WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
