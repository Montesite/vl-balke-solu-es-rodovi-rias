import { useEffect } from "react";
import Header from "@/components/Header";

const Vitrine = () => {
  useEffect(() => {
    const badge = document.getElementById("montesite-footer-badge");
    if (badge) badge.style.display = "none";
    return () => {
      if (badge) badge.style.display = "";
    };
  }, []);

  return (
    <div className="h-screen w-full overflow-hidden flex flex-col">
      <Header />
      <div className="h-20 flex-shrink-0" />
      <iframe
        src="https://vlbalke.egestor.com.br/vitrine/"
        title="Demonstração de Vitrine"
        className="w-full flex-1 border-none"
        style={{ height: "calc(100vh - 80px)" }}
      />
    </div>
  );
};

export default Vitrine;
