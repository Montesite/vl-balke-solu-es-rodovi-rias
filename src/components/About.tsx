import { Award, Shield, Users } from "lucide-react";
import aboutTeam from "@/assets/about-team.jpg";
import bgAbout from "@/assets/bg-about.jpg";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const stats = [
  { icon: Shield, label: "Segurança garantida", desc: "Normas técnicas rigorosas" },
  { icon: Award, label: "Qualidade superior", desc: "Padrão técnico elevado" },
  { icon: Users, label: "Equipe qualificada", desc: "Profissionais experientes" },
];

const About = () => {
  const { ref: sectionRef, isVisible } = useScrollReveal();
  const { ref: imageRef, isVisible: imageVisible } = useScrollReveal(0.2);
  const { ref: statsRef, isVisible: statsVisible } = useScrollReveal(0.2);

  return (
    <section id="sobre" className="relative py-16 sm:py-20 lg:py-28">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${bgAbout})` }}
      >
        <div className="absolute inset-0 bg-background/92" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          <div ref={imageRef} className={`relative reveal-left ${imageVisible ? "visible" : ""}`}>
            <div className="rounded-2xl overflow-hidden shadow-2xl group">
              <img
                src={aboutTeam}
                alt="Equipe VL & Balke em oficina industrial"
                className="w-full h-56 sm:h-72 md:h-80 lg:h-[28rem] object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 sm:w-32 h-24 sm:h-32 gradient-gold rounded-2xl opacity-20 -z-10 hidden sm:block float" />
          </div>

          <div ref={sectionRef} className={`reveal-right ${isVisible ? "visible" : ""}`}>
            <span className="text-accent font-heading font-semibold text-sm tracking-widest uppercase">
              Sobre nós
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold mt-2 mb-4 sm:mb-6 text-primary-foreground">
              Nossa história
            </h2>
            <p className="leading-relaxed mb-3 sm:mb-4 text-popover text-sm sm:text-base">
              A VL & Balke nasceu da união de experiência, conhecimento técnico e da vontade de fazer diferente. Seus sócios atuavam há anos no setor de implementos rodoviários, cada um em empresas diferentes, acumulando vivência prática em manutenção mecânica, revisão de solda e recuperação de equipamentos.
            </p>
            <p className="leading-relaxed mb-6 sm:mb-8 text-popover text-sm sm:text-base">
              Ao longo dessa trajetória, perceberam que havia espaço no mercado para um serviço mais completo e realmente comprometido com a segurança e a qualidade. Assim surgiu a VL & Balke, com o propósito de entregar um serviço superior.
            </p>

            <div ref={statsRef} className={`grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 stagger-children ${statsVisible ? "visible" : ""}`}>
              {stats.map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="p-3 sm:p-4 bg-secondary/80 backdrop-blur-sm rounded-xl text-center hover:bg-secondary hover:-translate-y-1 transition-all duration-300"
                >
                  <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-accent mx-auto mb-2" />
                  <p className="font-heading font-semibold text-xs sm:text-sm text-foreground">{label}</p>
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
