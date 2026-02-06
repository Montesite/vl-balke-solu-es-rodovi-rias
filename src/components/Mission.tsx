import { Eye, Target, Heart } from "lucide-react";

const values = [
  "Qualidade e segurança",
  "Comprometimento",
  "Transparência",
  "Responsabilidade",
  "Trabalho em equipe",
  "Evolução contínua",
];

const Mission = () => {
  return (
    <section id="missao" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-accent font-heading font-semibold text-sm tracking-widest uppercase">
            Nossos princípios
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-2">
            Missão, visão e valores
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Missão */}
          <div className="p-8 bg-card rounded-2xl shadow-md border border-border">
            <div className="w-14 h-14 gradient-gold rounded-xl flex items-center justify-center mb-5">
              <Target className="w-7 h-7 text-accent-foreground" />
            </div>
            <h3 className="text-xl font-heading font-bold text-foreground mb-3">Missão</h3>
            <p className="text-muted-foreground leading-relaxed">
              Oferecer soluções completas em manutenção e revisão de implementos rodoviários, garantindo qualidade, segurança e durabilidade, com atendimento ágil, técnico e comprometido com a satisfação do cliente.
            </p>
          </div>

          {/* Visão */}
          <div className="p-8 bg-card rounded-2xl shadow-md border border-border">
            <div className="w-14 h-14 gradient-gold rounded-xl flex items-center justify-center mb-5">
              <Eye className="w-7 h-7 text-accent-foreground" />
            </div>
            <h3 className="text-xl font-heading font-bold text-foreground mb-3">Visão</h3>
            <p className="text-muted-foreground leading-relaxed">
              Ser referência regional em implementos rodoviários, reconhecida pela excelência em manutenção mecânica, revisão de solda e pela confiabilidade dos serviços prestados.
            </p>
          </div>
        </div>

        {/* Valores */}
        <div className="p-8 bg-primary rounded-2xl shadow-lg">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 gradient-gold rounded-xl flex items-center justify-center">
              <Heart className="w-7 h-7 text-accent-foreground" />
            </div>
            <h3 className="text-xl font-heading font-bold text-primary-foreground">Valores</h3>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {values.map((value) => (
              <div
                key={value}
                className="flex items-center gap-3 px-4 py-3 bg-primary-foreground/10 rounded-lg"
              >
                <div className="w-2 h-2 rounded-full gradient-gold flex-shrink-0" />
                <span className="text-primary-foreground text-sm font-medium">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;
