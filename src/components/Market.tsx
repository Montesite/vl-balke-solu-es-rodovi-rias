import { Truck, Factory, Wheat, Package } from "lucide-react";
import bgMarket from "@/assets/bg-market.jpg";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const segments = [
  { icon: Truck, label: "Transportadoras e frotistas" },
  { icon: Package, label: "Empresas logísticas" },
  { icon: Factory, label: "Setor industrial" },
  { icon: Wheat, label: "Setor agrícola" },
];

const Market = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollReveal(0.1);

  return (
    <section className="relative py-16 sm:py-20 lg:py-28">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${bgMarket})` }}
      >
        <div className="absolute inset-0 bg-background/88" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6">
        <div ref={headerRef} className={`text-center mb-10 sm:mb-16 bg-white/70 backdrop-blur-sm rounded-2xl py-6 sm:py-8 px-4 sm:px-6 max-w-3xl mx-auto reveal-scale ${headerVisible ? "visible" : ""}`}>
          <span className="text-accent font-heading font-semibold text-sm tracking-widest uppercase">
            Atuação
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold mt-2 text-slate-950">
            Mercado de atuação
          </h2>
          <p className="mt-3 sm:mt-4 max-w-2xl mx-auto text-slate-950 text-sm sm:text-base">
            Atendemos empresas e profissionais que dependem de implementos rodoviários seguros e eficientes para o transporte de cargas.
          </p>
        </div>

        <div ref={cardsRef} className={`grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 stagger-children ${cardsVisible ? "visible" : ""}`}>
          {segments.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-center p-5 sm:p-8 bg-card/90 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-500 text-center group"
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 gradient-gold rounded-xl sm:rounded-2xl flex items-center justify-center mb-3 sm:mb-5 group-hover:scale-110 transition-transform duration-300">
                <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-accent-foreground" />
              </div>
              <h3 className="font-heading font-semibold text-foreground text-xs sm:text-sm md:text-base">
                {label}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Market;
