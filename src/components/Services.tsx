import serviceWelding from "@/assets/service-welding.jpg";
import serviceMaintenance from "@/assets/service-maintenance.jpg";
import serviceRecovery from "@/assets/service-recovery.jpg";
import bgServices from "@/assets/bg-services.jpg";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const services = [
  {
    title: "Revisão de solda",
    desc: "Inspeção e revisão completa de soldas estruturais em implementos rodoviários, garantindo segurança e conformidade com normas técnicas.",
    image: serviceWelding,
    alt: "Serviço de revisão de solda em implemento rodoviário",
  },
  {
    title: "Manutenção mecânica",
    desc: "Manutenção preventiva e corretiva em equipamentos rodoviários, incluindo sistemas de suspensão, freios, eixos e componentes mecânicos.",
    image: serviceMaintenance,
    alt: "Manutenção mecânica em equipamento rodoviário",
  },
  {
    title: "Recuperação estrutural",
    desc: "Recuperação e reforço estrutural de implementos, prolongando a vida útil e garantindo a disponibilidade operacional dos equipamentos.",
    image: serviceRecovery,
    alt: "Recuperação estrutural de implemento rodoviário",
  },
];

const Services = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollReveal(0.1);

  return (
    <section id="servicos" className="relative py-16 sm:py-20 lg:py-28">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${bgServices})` }}
      >
        <div className="absolute inset-0 bg-steel-dark/85" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6">
        <div ref={headerRef} className={`text-center mb-10 sm:mb-16 reveal ${headerVisible ? "visible" : ""}`}>
          <span className="text-accent font-heading font-semibold text-sm tracking-widest uppercase">
            O que fazemos
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-primary-foreground mt-2">
            Nossos serviços
          </h2>
          <p className="mt-3 sm:mt-4 max-w-2xl mx-auto text-slate-50 text-sm sm:text-base px-2">
            Soluções completas em manutenção e revisão de implementos rodoviários, com foco em qualidade, segurança e durabilidade.
          </p>
        </div>

        <div ref={cardsRef} className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 stagger-children ${cardsVisible ? "visible" : ""}`}>
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group"
            >
              <div className="h-48 sm:h-52 md:h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-lg sm:text-xl font-heading font-bold text-foreground mb-2 sm:mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
