import serviceWelding from "@/assets/service-welding.jpg";
import serviceMaintenance from "@/assets/service-maintenance.jpg";
import serviceRecovery from "@/assets/service-recovery.jpg";
import bgServices from "@/assets/bg-services.jpg";
import { useParallax } from "@/hooks/use-parallax";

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
  const { ref, offset } = useParallax(0.3);

  return (
    <section id="servicos" ref={ref} className="relative py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={bgServices}
          alt=""
          className="w-full h-[120%] object-cover will-change-transform"
          style={{ transform: `translateY(${offset}px)` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-steel-dark/85" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-accent font-heading font-semibold text-sm tracking-widest uppercase">
            O que fazemos
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mt-2">
            Nossos serviços
          </h2>
          <p className="text-primary-foreground/70 mt-4 max-w-2xl mx-auto">
            Soluções completas em manutenção e revisão de implementos rodoviários, com foco em qualidade, segurança e durabilidade.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group"
            >
              <div className="h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-foreground mb-3">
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
