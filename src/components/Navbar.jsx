import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { usePageTransition } from "../context/usePageTransition";

export default function Navbar() {
  const navRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { navigateWithTransition } = usePageTransition();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const hoverUnderlines = navRef.current.querySelectorAll(".hover-underline");
      const listeners = [];

      hoverUnderlines.forEach((element) => {
        const line = element.querySelector(".line");
        const onEnter = () => {
          gsap.to(line, {
            width: "100%",
            duration: 0.75,
            delay: 0.1,
            ease: "power2.out",
          });
        };
        const onLeave = () => {
          gsap.to(line, {
            width: "0%",
            duration: 0.5,
            ease: "power2.in",
          });
        };

        element.addEventListener("mouseenter", onEnter);
        element.addEventListener("mouseleave", onLeave);
        listeners.push({ element, onEnter, onLeave });
      });

      return () => {
        listeners.forEach(({ element, onEnter, onLeave }) => {
          element.removeEventListener("mouseenter", onEnter);
          element.removeEventListener("mouseleave", onLeave);
        });
      };
    }, navRef);

    return () => ctx.revert();
  }, []);

  const handleNavClick = (e, to, options) => {
    e.preventDefault();
    setMenuOpen(false);
    navigateWithTransition(to, options);
  };

  return (
    <>
      <div className="navbar" ref={navRef}>
        <nav>
          <div className="main-logo hover-underline">
            <a href="/" onClick={(e) => handleNavClick(e, "/")}>
              {" "}
              © Abhi Design &amp; Strategy
            </a>
            <div className="line"></div>
          </div>
          <div className="sub-menu hover-underline">
            <a
              href="/#projects"
              onClick={(e) => handleNavClick(e, "/", { scrollTarget: "#projects" })}
            >
              {" "}
              Projects
            </a>
            <div className="line"></div>
          </div>
          <div className="sub-menu hover-underline">
            <a href="/about" onClick={(e) => handleNavClick(e, "/about")}>
              {" "}
              About
            </a>
            <div className="line"></div>
          </div>
          <div className="sub-menu hover-underline">
            <a href="/contacts" onClick={(e) => handleNavClick(e, "/contacts")}>
              {" "}
              Contact
            </a>
            <div className="line"></div>
          </div>
          <i
            className="ri-menu-line"
            onClick={() => setMenuOpen(true)}
            role="button"
            aria-label="Open navigation menu"
          ></i>
        </nav>
      </div>

      {menuOpen && (
        <div className="mobile-menu-overlay">
          <button
            type="button"
            className="mobile-menu-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <i className="ri-close-line"></i>
          </button>
          <a href="/" onClick={(e) => handleNavClick(e, "/")}>
            Home
          </a>
          <a
            href="/#projects"
            onClick={(e) => handleNavClick(e, "/", { scrollTarget: "#projects" })}
          >
            Projects
          </a>
          <a href="/about" onClick={(e) => handleNavClick(e, "/about")}>
            About
          </a>
          <a href="/contacts" onClick={(e) => handleNavClick(e, "/contacts")}>
            Contact
          </a>
        </div>
      )}
    </>
  );
}
