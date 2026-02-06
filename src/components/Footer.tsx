import logo from "@/assets/logo-vl-balke.png";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Logo VL & Balke" className="h-10 w-auto" />
            <span className="text-primary-foreground font-heading font-bold">VL & Balke</span>
          </div>

          <div className="text-center">
            <p className="text-primary-foreground/60 text-sm">
              CNPJ: 59.349.116/0001-83
            </p>
          </div>

          <div className="md:text-right">
            <p className="text-primary-foreground/60 text-sm">
              © {year} VL & Balke. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
