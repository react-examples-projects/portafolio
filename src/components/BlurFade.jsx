import { useEffect, useRef, useState } from "react";

export default function BlurFade({
  children,
  delay = 0,
  yOffset = 8,
  duration = 0.4,
  className = "",
  inView = false,
  inViewMargin = "-40px",
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(inView);

  useEffect(() => {
    if (inView) return;
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: inViewMargin, threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [inView, inViewMargin]);

  return (
    <div
      ref={ref}
      className={`blur-fade${visible ? " blur-fade--visible" : ""}${
        className ? ` ${className}` : ""
      }`}
      style={{
        transitionDelay: `${delay}s`,
        transitionDuration: `${duration}s`,
        transform: visible ? undefined : `translateY(${yOffset}px)`,
      }}
    >
      {children}
    </div>
  );
}
