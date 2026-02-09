import cacambaBasculante from "@/assets/cacamba-basculante.jpg";
import cacambaSemiReboque from "@/assets/cacamba-semi-reboque.jpg";
import pranchaCarregaTudo from "@/assets/prancha-carrega-tudo.jpg";
import bgEquipment from "@/assets/bg-equipment.jpg";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const equipment = [
  {
    image: cacambaBasculante,
    title: "Caçamba basculante sob chassi",
    desc: "Caçamba meia cana 8x4, com capacidade de 18 a 25m³. Ideal para transporte de materiais a granel com alta resistência e durabilidade.",
    alt: "Caçamba basculante sob chassi meia cana 8x4",
  },
  {
    image: cacambaSemiReboque,
    title: "Caçamba semi reboque basculante",
    desc: "Semi reboque basculante com estrutura reforçada e sistema hidráulico de alta performance para operações pesadas de carga e descarga.",
    alt: "Caçamba semi reboque basculante com três eixos",
  },
  {
    image: pranchaCarregaTudo,
    title: "Prancha carrega tudo",
    desc: "Prancha com 23m de comprimento e 3,20m de largura, projetada para transporte de máquinas e equipamentos pesados com total segurança.",
    alt: "Prancha carrega tudo com 23 metros de comprimento",
  },
];

const Equipment = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollReveal(0.1);
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollReveal(0.2);

  return (
    <section id="equipamentos" className="relative py-16 sm:py-20 lg:py-28">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${bgEquipment})` }}
      >
        <div className="absolute inset-0 bg-background/90" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6">
        <div ref={headerRef} className={`text-center mb-10 sm:mb-16 reveal ${headerVisible ? "visible" : ""}`}>
          <span className="text-accent font-heading font-semibold text-sm tracking-widest uppercase">
            Equipamentos
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-foreground mt-2">
            Implementos rodoviários
          </h2>
          <p className="text-muted-foreground mt-3 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base px-2">
            Conheça alguns dos equipamentos que trabalhamos em manutenção, revisão e recuperação estrutural.
          </p>
        </div>

        <div ref={cardsRef} className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 stagger-children ${cardsVisible ? "visible" : ""}`}>
          {equipment.map((item) => (
            <div
              key={item.title}
              className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group"
            >
              <div className="h-48 sm:h-56 md:h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-lg sm:text-xl font-heading font-bold text-foreground mb-2 sm:mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Vitrine */}
        <div ref={ctaRef} className={`mt-10 sm:mt-16 text-center reveal-scale ${ctaVisible ? "visible" : ""}`}>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8 md:p-12 border border-accent/20 max-w-3xl mx-auto">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-heading font-bold text-foreground mb-3 sm:mb-4">
              🔎 Quer ver mais produtos?
            </h3>
            <p className="text-muted-foreground mb-4 sm:mb-6 max-w-xl mx-auto leading-relaxed text-sm sm:text-base">
              Acesse nossa vitrine completa e descubra todos os equipamentos e peças disponíveis. Encontre exatamente o que você precisa para sua operação!
            </p>
            <a
              href="/vitrine"
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 gradient-gold text-accent-foreground font-heading font-bold text-base sm:text-lg rounded-lg hover:opacity-90 transition-opacity shadow-lg glow-pulse"
            >
              🛒 Acessar Vitrine Completa
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Equipment;
