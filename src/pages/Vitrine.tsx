import Header from "@/components/Header";

const Vitrine = () => {
  return (
    <div className="h-screen w-full overflow-hidden flex flex-col">
      <Header />
      {/* Spacer for fixed header (80px = h-20) */}
      <div className="h-20 flex-shrink-0" />
      <iframe
        src="https://vlbalke.egestor.com.br/vitrine/"
        title="Demonstração de Vitrine"
        className="w-full flex-1 border-none"
        style={{ height: "calc(100vh - 80px - 63px)" }}
      />
    </div>
  );
};

export default Vitrine;
