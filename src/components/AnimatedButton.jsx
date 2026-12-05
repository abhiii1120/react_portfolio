import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function AnimatedButton({ label, onClick }) {
  const btnRef = useRef(null);

  useEffect(() => {
    const elem = btnRef.current;
    if (!elem) return;

    const ctx = gsap.context(() => {
      const initialText = elem.querySelector(".initial-text");
      const belowText = elem.querySelector(".below-text");
      const animatedColor = elem.querySelector(".animated-color");

      const onEnter = () => {
        gsap.to(initialText, {
          top: "-50px",
          position: "absolute",
          duration: 0.25,
        });
        gsap.to(belowText, {
          bottom: 0,
          position: "relative",
          duration: 0.25,
        });
        gsap.to(animatedColor, {
          height: "400%",
          width: "150%",
        });
      };

      const onLeave = () => {
        gsap.to(initialText, {
          top: "0px",
          position: "relative",
          duration: 0.25,
        });
        gsap.to(belowText, {
          bottom: "-50px",
          position: "absolute",
          duration: 0.25,
        });
        gsap.to(animatedColor, {
          height: "0%",
          width: "0%",
        });
      };

      elem.addEventListener("mouseenter", onEnter);
      elem.addEventListener("mouseleave", onLeave);

      return () => {
        elem.removeEventListener("mouseenter", onEnter);
        elem.removeEventListener("mouseleave", onLeave);
      };
    }, btnRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="button-container" ref={btnRef} onClick={onClick}>
      <div className="initial-text">{label}</div>
      <div className="below-text">{label}</div>
      <span className="animated-color"></span>
    </div>
  );
}
