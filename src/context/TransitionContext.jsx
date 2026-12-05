import {
  useCallback,
  useEffect,
  useRef,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { TransitionContext } from "./usePageTransition";

gsap.registerPlugin(ScrollTrigger);

export function TransitionProvider({ children }) {
  const overlayRef = useRef(null);
  const lenisRef = useRef(null);
  const isTransitioningRef = useRef(false);
  const pendingScrollTargetRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Initial page enter curtain reveal
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    gsap.set(overlay, { yPercent: 0 });
    gsap.to(overlay, {
      yPercent: -100,
      duration: 0.75,
      ease: "power3.inOut",
    });
  }, []);

  // Handle pending scroll target after route change
  useEffect(() => {
    if (pendingScrollTargetRef.current) {
      const target = pendingScrollTargetRef.current;
      pendingScrollTargetRef.current = null;
      requestAnimationFrame(() => {
        const el = document.querySelector(target);
        if (el && lenisRef.current) {
          lenisRef.current.scrollTo(el, { duration: 1.2 });
        } else if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      });
    }
  }, [location.pathname, location.search]);

  const scrollToSection = useCallback((selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.2 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const navigateWithTransition = useCallback(
    (to, options = {}) => {
      const { scrollTarget } = options;

      if (to === location.pathname && !options.force) {
        if (scrollTarget) {
          scrollToSection(scrollTarget);
        } else if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { duration: 1 });
        }
        return;
      }

      const overlay = overlayRef.current;
      if (!overlay || isTransitioningRef.current) {
        if (scrollTarget) pendingScrollTargetRef.current = scrollTarget;
        navigate(to);
        return;
      }

      isTransitioningRef.current = true;
      gsap.set(overlay, { yPercent: 100 });
      gsap.to(overlay, {
        yPercent: 0,
        duration: 0.75,
        ease: "power3.inOut",
        onComplete: () => {
          if (scrollTarget) {
            pendingScrollTargetRef.current = scrollTarget;
          } else {
            if (lenisRef.current) {
              lenisRef.current.scrollTo(0, { immediate: true });
            }
            window.scrollTo(0, 0);
          }

          navigate(to);

          requestAnimationFrame(() => {
            ScrollTrigger.refresh();
            gsap.to(overlay, {
              yPercent: -100,
              duration: 0.75,
              ease: "power3.inOut",
              onComplete: () => {
                isTransitioningRef.current = false;
              },
            });
          });
        },
      });
    },
    [location.pathname, navigate, scrollToSection],
  );

  return (
    <TransitionContext.Provider
      value={{ navigateWithTransition, scrollToSection, lenisRef }}
    >
      {children}
      <div className="page-transition" ref={overlayRef} />
    </TransitionContext.Provider>
  );
}
