import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useGsapHandAppear(ref, options = {}) {
  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { opacity: 0, x: -200, rotate: -15 },
        {
          opacity: 1,
          x: 0,
          rotate: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: options.start || "top 80%",
            toggleActions: options.toggleActions || "play none none reverse",
          },
          ...options,
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [ref, options]);
}