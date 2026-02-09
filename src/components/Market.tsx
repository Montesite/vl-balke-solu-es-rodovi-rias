import { Truck, Factory, Wheat, Package } from "lucide-react";
import bgMarket from "@/assets/bg-market.jpg";
const segments = [{
  icon: Truck,
  label: "Transportadoras e frotistas"
}, {
  icon: Package,
  label: "Empresas logísticas"
}, {
  icon: Factory,
  label: "Setor industrial"
}, {
  icon: Wheat,
  label: "Setor agrícola"
}];
const Market = () => {
  return <section className="relative py-20 lg:py-28">
      <div className="absolute inset-0 bg-cover bg-center bg-fixed" style={{
      backgroundImage: `url(${bgMarket})`
    }}>
        <div className="absolute inset-0 bg-background/88" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="text-center mb-16 bg-white/70 backdrop-blur-sm rounded-2xl py-8 px-6 max-w-3xl mx-auto">
          <span className="text-accent font-heading font-semibold text-sm tracking-widest uppercase">
            Atuação
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 text-slate-950">
            Mercado de atuação
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-sidebar-accent">
            Atendemos empresas e profissionais que dependem de implementos rodoviários seguros e eficientes para o transporte de cargas.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {segments.map(({
          icon: Icon,
          label
        }) => <div key={label} className="flex flex-col items-center p-8 bg-card/90 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-lg transition-shadow text-center">
              <div className="w-16 h-16 gradient-gold rounded-2xl flex items-center justify-center mb-5">
                <Icon className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="font-heading font-semibold text-foreground">{label}</h3>
            </div>)}
        </div>
      </div>
    </section>;
};
export default Market;