import { useEffect, useRef, useState } from "react";

export const useParallax = (speed = 0.3) => {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (ref.current) {
            const rect = ref.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            // Only calculate when element is in viewport
            if (rect.bottom >= 0 && rect.top <= windowHeight) {
              const scrollProgress = (windowHeight - rect.top) / (windowHeight + rect.height);
              setOffset((scrollProgress - 0.5) * speed * 200);
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // initial
    return () => window.removeEventListener("scroll", handleScroll);
  }, [speed]);

  return { ref, offset };
};
