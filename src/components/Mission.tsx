import { Eye, Target, Heart } from "lucide-react";
import bgMission from "@/assets/bg-mission.jpg";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const values = [
  "Qualidade e segurança",
  "Comprometimento",
  "Transparência",
  "Responsabilidade",
  "Trabalho em equipe",
  "Evolução contínua",
];

const Mission = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollReveal(0.1);
  const { ref: valuesRef, isVisible: valuesVisible } = useScrollReveal(0.1);

  return (
    <section id="missao" className="relative py-16 sm:py-20 lg:py-28">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${bgMission})` }}
      >
        <div className="absolute inset-0 bg-steel-dark/88" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6">
        <div ref={headerRef} className={`text-center mb-10 sm:mb-16 reveal ${headerVisible ? "visible" : ""}`}>
          <span className="text-accent font-heading font-semibold text-sm tracking-widest uppercase">
            Nossos princípios
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-primary-foreground mt-2">
            Missão, visão e valores
          </h2>
        </div>

        <div ref={cardsRef} className={`grid md:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12 stagger-children ${cardsVisible ? "visible" : ""}`}>
          <div className="p-6 sm:p-8 bg-card/90 backdrop-blur-sm rounded-2xl shadow-md border border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 sm:w-14 sm:h-14 gradient-gold rounded-xl flex items-center justify-center mb-4 sm:mb-5">
              <Target className="w-6 h-6 sm:w-7 sm:h-7 text-accent-foreground" />
            </div>
            <h3 className="text-lg sm:text-xl font-heading font-bold text-foreground mb-2 sm:mb-3">Missão</h3>
            <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
              Oferecer soluções completas em manutenção e revisão de implementos rodoviários, garantindo qualidade, segurança e durabilidade, com atendimento ágil, técnico e comprometido com a satisfação do cliente.
            </p>
          </div>

          <div className="p-6 sm:p-8 bg-card/90 backdrop-blur-sm rounded-2xl shadow-md border border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 sm:w-14 sm:h-14 gradient-gold rounded-xl flex items-center justify-center mb-4 sm:mb-5">
              <Eye className="w-6 h-6 sm:w-7 sm:h-7 text-accent-foreground" />
            </div>
            <h3 className="text-lg sm:text-xl font-heading font-bold text-foreground mb-2 sm:mb-3">Visão</h3>
            <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
              Ser referência regional em implementos rodoviários, reconhecida pela excelência em manutenção mecânica, revisão de solda e pela confiabilidade dos serviços prestados.
            </p>
          </div>
        </div>

        <div ref={valuesRef} className={`p-6 sm:p-8 bg-primary/90 backdrop-blur-sm rounded-2xl shadow-lg reveal-scale ${valuesVisible ? "visible" : ""}`}>
          <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
            <div className="w-12 h-12 sm:w-14 sm:h-14 gradient-gold rounded-xl flex items-center justify-center flex-shrink-0">
              <Heart className="w-6 h-6 sm:w-7 sm:h-7 text-accent-foreground" />
            </div>
            <h3 className="text-lg sm:text-xl font-heading font-bold text-primary-foreground">Valores</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
            {values.map((value) => (
              <div
                key={value}
                className="flex items-center gap-3 px-3 sm:px-4 py-2.5 sm:py-3 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors duration-300"
              >
                <div className="w-2 h-2 rounded-full gradient-gold flex-shrink-0" />
                <span className="text-primary-foreground text-xs sm:text-sm font-medium">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;
