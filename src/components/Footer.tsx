import logo from "@/assets/logo-vl-balke.png";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary py-8 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 items-center text-center sm:text-left">
          <div className="flex items-center gap-3 justify-center sm:justify-start">
            <img src={logo} alt="Logo VL & Balke" className="h-8 sm:h-10 w-auto" />
            <span className="text-primary-foreground font-heading font-bold text-sm sm:text-base">VL & Balke</span>
          </div>

          <div className="sm:text-center">
            <p className="text-primary-foreground/60 text-xs sm:text-sm">
              CNPJ: 59.349.116/0001-83
            </p>
          </div>

          <div className="sm:text-right">
            <p className="text-primary-foreground/60 text-xs sm:text-sm">
              © {year} VL & Balke. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
