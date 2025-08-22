import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useGsapTextPop(ref, options = {}) {
  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { opacity: 0, scale: 0.8, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: options.start || "top 80%",
            toggleActions: options.toggleActions || "play none none reverse",
          },
          ...options, // возможность переопределять duration, delay и т.д.
        }
      );
    }, ref);

    return () => ctx.revert(); // cleanup при размонтировании
  }, [ref, options]);
}