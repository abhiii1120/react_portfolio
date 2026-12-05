import { useEffect, useRef } from "react";
import gsap from "gsap";
import SocialIcons from "./SocialIcons";

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".main-text", {
        x: "-100%",
        duration: 50,
        ease: "none",
        repeat: -1,
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="footer" ref={footerRef}>
      <div className="navbar"></div>
      <div className="main-content">
        <div className="main-text">-Reach Out</div>
        <div className="main-text">-Reach Out</div>
        <div className="main-text">-Reach Out</div>
      </div>

      <div className="secondary-content">
        <SocialIcons />
        <div className="contacts-container">
          <div className="mail">
            Mail: <span>abhinaymhatre1234@gmail.com</span>
          </div>
          <div className="phone">
            Phone: <span>+91 7738281080</span>
          </div>
        </div>
      </div>
      <img
        src="https://framerusercontent.com/images/wMoYduUKAz8Xh6RTKnOvPGEbro.png"
        className="desktop-image"
        alt=""
      />
      <img
        src="https://framerusercontent.com/images/wMoYduUKAz8Xh6RTKnOvPGEbro.png"
        className="mobile-image"
        alt=""
      />
    </section>
  );
}
