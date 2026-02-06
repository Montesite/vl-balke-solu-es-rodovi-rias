import { Award, Shield, Users } from "lucide-react";
import aboutTeam from "@/assets/about-team.jpg";
import bgAbout from "@/assets/bg-about.jpg";
import { useParallax } from "@/hooks/use-parallax";

const stats = [
  { icon: Shield, label: "Segurança garantida", desc: "Normas técnicas rigorosas" },
  { icon: Award, label: "Qualidade superior", desc: "Padrão técnico elevado" },
  { icon: Users, label: "Equipe qualificada", desc: "Profissionais experientes" },
];

const About = () => {
  const { ref, offset } = useParallax(0.3);

  return (
    <section id="sobre" ref={ref} className="relative py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={bgAbout}
          alt=""
          className="w-full h-[120%] object-cover will-change-transform"
          style={{ transform: `translateY(${offset}px)` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-background/92" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={aboutTeam}
                alt="Equipe VL & Balke em oficina industrial"
                className="w-full h-80 lg:h-[28rem] object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 gradient-gold rounded-2xl opacity-20 -z-10" />
          </div>

          <div>
            <span className="text-accent font-heading font-semibold text-sm tracking-widest uppercase">
              Sobre nós
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-2 mb-6">
              Nossa história
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              A VL & Balke nasceu da união de experiência, conhecimento técnico e da vontade de fazer diferente. Seus sócios atuavam há anos no setor de implementos rodoviários, cada um em empresas diferentes, acumulando vivência prática em manutenção mecânica, revisão de solda e recuperação de equipamentos.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Ao longo dessa trajetória, perceberam que havia espaço no mercado para um serviço mais completo e realmente comprometido com a segurança e a qualidade. Assim surgiu a VL & Balke, com o propósito de entregar um serviço superior.
            </p>

            <div className="grid sm:grid-cols-3 gap-4">
              {stats.map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="p-4 bg-secondary/80 backdrop-blur-sm rounded-xl text-center"
                >
                  <Icon className="w-8 h-8 text-accent mx-auto mb-2" />
                  <p className="font-heading font-semibold text-sm text-foreground">{label}</p>
                  <p className="text-xs text-muted-foreground mt-1">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
