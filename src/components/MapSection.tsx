import { MapPin, Clock, Phone, Mail } from "lucide-react";

const MapSection = () => {
  return (
    <section id="localizacao" className="py-16 sm:py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-16">
          <span className="text-accent font-heading font-semibold text-sm tracking-widest uppercase">
            Onde estamos
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-foreground mt-2">
            Localização
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-6">
            <div className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 bg-card rounded-xl shadow-sm border border-border">
              <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-1 text-sm sm:text-base">Endereço</h3>
                <p className="text-muted-foreground text-xs sm:text-sm">
                  RUA 4, Qd 09, Lt 03, Setor Industrial II
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 bg-card rounded-xl shadow-sm border border-border">
              <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-1 text-sm sm:text-base">Horário de funcionamento</h3>
                <p className="text-muted-foreground text-xs sm:text-sm">
                  Segunda a sexta: 07:30 às 17:48
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 bg-card rounded-xl shadow-sm border border-border">
              <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-1 text-sm sm:text-base">Telefone</h3>
                <a
                  href="tel:+5564999758324"
                  className="text-muted-foreground text-xs sm:text-sm hover:text-accent transition-colors"
                >
                  (64) 99975-8324
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 bg-card rounded-xl shadow-sm border border-border">
              <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-1 text-sm sm:text-base">E-mail</h3>
                <a
                  href="mailto:valdir.lima@vlbalke.com.br"
                  className="text-muted-foreground text-xs sm:text-sm hover:text-accent transition-colors break-all"
                >
                  valdir.lima@vlbalke.com.br
                </a>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-lg h-64 sm:h-80 lg:h-auto min-h-[280px] sm:min-h-[320px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1500!2d-50.879583!3d-17.798722!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDQ3JzU1LjQiUyA1MMKwNTInNDYuNSJX!5e0!3m2!1spt-BR!2sbr!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 280 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização VL & Balke no Google Maps"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
