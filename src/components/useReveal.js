import { useEffect, useRef, useState } from "react";

export default function useReveal(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      });
    }, { threshold: options.threshold ?? 0.2 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, options.threshold]);

  return { ref, inView };
}
