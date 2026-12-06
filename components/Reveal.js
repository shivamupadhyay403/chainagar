"use client";
import { useEffect, useRef } from "react";

// Fades/slides its children in when they scroll into view.
// variant: "" (up) | "left" | "right" | "zoom"; delay in ms for staggering.
export default function Reveal({ as: Tag = "div", variant = "", delay = 0, className = "", children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${variant} ${className}`.trim()} style={{ "--d": `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}
