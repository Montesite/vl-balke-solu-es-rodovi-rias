import cacambaBasculante from "@/assets/cacamba-basculante.jpg";
import cacambaSemiReboque from "@/assets/cacamba-semi-reboque.jpg";
import pranchaCarregaTudo from "@/assets/prancha-carrega-tudo.jpg";
import bgEquipment from "@/assets/bg-equipment.jpg";
import { useParallax } from "@/hooks/use-parallax";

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
  const { ref, offset } = useParallax(0.25);

  return (
    <section id="equipamentos" ref={ref} className="relative py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={bgEquipment}
          alt=""
          className="w-full h-[120%] object-cover will-change-transform"
          style={{ transform: `translateY(${offset}px)` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-background/90" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-accent font-heading font-semibold text-sm tracking-widest uppercase">
            Equipamentos
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-2">
            Implementos rodoviários
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Conheça alguns dos equipamentos que trabalhamos em manutenção, revisão e recuperação estrutural.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {equipment.map((item) => (
            <div
              key={item.title}
              className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Equipment;
