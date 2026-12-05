import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import Navbar from "../components/Navbar";
import SocialIcons from "../components/SocialIcons";
import AnimatedButton from "../components/AnimatedButton";
import Footer from "../components/Footer";
import { projectsData, testimonialsData } from "../data/portfolioData";
import { usePageTransition } from "../context/usePageTransition";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const pageRef = useRef(null);
  const projectsSectionRef = useRef(null);
  const followerRef = useRef(null);
  const testimonialTextRef = useRef(null);
  const hasClickedTestimonialRef = useRef(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const { navigateWithTransition, scrollToSection } = usePageTransition();

  useEffect(() => {
    const splitInstances = [];

    const ctx = gsap.context(() => {
      // Hero entrance timeline
      const t1 = gsap.timeline();
      t1.from(".initial-page .desktop-image, .initial-page .mobile-image", {
        scale: 2,
        duration: 1,
      })
        .from(".initial-page .main-content", {
          x: "100%",
          duration: 0.5,
          ease: "power2.out",
        })
        .from(
          ".initial-page .hover-underline, .initial-page .ri-menu-line, .initial-page .social-icon, .initial-page .web-designer, .initial-page .art-container",
          {
            opacity: 0,
            duration: 2.5,
            delay: -0.5,
          },
        );

      // Hero marquee
      gsap.to(".initial-page .main-text", {
        x: "-100%",
        duration: 50,
        ease: "none",
        repeat: -1,
      });

      // Intro text reveal
      const whiteText = new SplitType(".white-text", {
        types: "chars",
        tagName: "span",
      });
      const whiteText2 = new SplitType(".white-text2", {
        types: "chars",
        tagName: "span",
      });
      const orangeText = new SplitType(".orange-text", {
        types: "chars",
        tagName: "span",
      });
      splitInstances.push(whiteText, whiteText2, orangeText);

      gsap.set(".reveal-text-container .char", { display: "inline" });

      const t2 = gsap.timeline({
        scrollTrigger: {
          trigger: ".reveal-text-container",
          start: "top 70%",
          end: "bottom 30%",
          scrub: 1,
        },
      });

      t2.fromTo(
        whiteText.chars,
        { color: "#222" },
        { color: "#ffffff", stagger: 1.25, duration: 1 },
      )
        .fromTo(
          orangeText.chars,
          { color: "#222" },
          { color: "#f05038", stagger: 1.25, duration: 1 },
        )
        .fromTo(
          whiteText2.chars,
          { color: "#222" },
          { color: "#ffffff", stagger: 1.25, duration: 1 },
        )
        .from(
          ".secondary-text, .intro .button-container",
          {
            opacity: 0,
            duration: 1,
            ease: "slow(0.7,0.7,false)",
          },
          "<-=1",
        );

      // Pinned & scaled projects stack
      const projects = pageRef.current.querySelectorAll(".project");
      projects.forEach((project) => {
        gsap.to(project, {
          scrollTrigger: {
            trigger: project,
            start: "top top",
            end: "bottom top",
            pin: true,
            pinSpacing: false,
            scrub: true,
            invalidateOnRefresh: true,
          },
          scale: 0.7,
          opacity: 0,
        });
      });

      // Mouse follower in projects section
      const projectsEl = projectsSectionRef.current;
      const followerEl = followerRef.current;

      const onMouseMove = (dets) => {
        gsap.to(followerEl, {
          x: dets.clientX - 20,
          y: dets.clientY - 40,
          duration: 0.25,
          ease: "power2.out",
          opacity: 1,
          height: "80px",
          width: "80px",
        });
      };

      const onMouseLeave = () => {
        gsap.to(followerEl, {
          opacity: 0,
          duration: 0.3,
        });
      };

      projectsEl.addEventListener("mousemove", onMouseMove);
      projectsEl.addEventListener("mouseleave", onMouseLeave);

      const onResize = () => ScrollTrigger.refresh();
      window.addEventListener("resize", onResize);

      return () => {
        projectsEl.removeEventListener("mousemove", onMouseMove);
        projectsEl.removeEventListener("mouseleave", onMouseLeave);
        window.removeEventListener("resize", onResize);
      };
    }, pageRef);

    return () => {
      ctx.revert();
      splitInstances.forEach((instance) => instance.revert());
    };
  }, []);

  // Testimonials text reveal (scroll-triggered initially, immediate color when switched)
  useEffect(() => {
    const container = testimonialTextRef.current;
    if (!container) return;

    const splitInstances = [];
    const ctx = gsap.context(() => {
      const whiteEl = container.querySelector(".testimonials-white-text");
      const orangeEl = container.querySelector(".testimonials-orange-text");

      if (hasClickedTestimonialRef.current) {
        if (whiteEl) whiteEl.style.color = "#fff";
        if (orangeEl) orangeEl.style.color = "#f05038";
        return;
      }

      const tWhite = new SplitType(whiteEl, {
        types: "chars",
        tagName: "span",
      });
      const tOrange = new SplitType(orangeEl, {
        types: "chars",
        tagName: "span",
      });
      splitInstances.push(tWhite, tOrange);

      gsap.set(container.querySelectorAll(".char"), { display: "inline" });

      const t3 = gsap.timeline({
        scrollTrigger: {
          trigger: ".testimonial",
          start: "top 70%",
          end: "bottom 30%",
          scrub: 1,
        },
      });

      t3.fromTo(
        tWhite.chars,
        { color: "#222" },
        { color: "#ffffff", stagger: 1.25, duration: 1 },
      ).fromTo(
        tOrange.chars,
        { color: "#222" },
        { color: "#f05038", stagger: 1.25, duration: 1 },
      );
    }, container);

    return () => {
      ctx.revert();
      splitInstances.forEach((instance) => instance.revert());
    };
  }, [activeTestimonial]);

  const currentTestimonial = testimonialsData[activeTestimonial];

  return (
    <div ref={pageRef} style={{ height: "100%", width: "100%" }}>
      <section className="initial-page">
        <Navbar />
        <div className="main-content">
          <div className="main-text">-Abhinay Mhatre</div>
          <div className="main-text">-Abhinay Mhatre</div>
          <div className="main-text">-Abhinay Mhatre</div>
        </div>

        <div className="secondary-content">
          <SocialIcons />
          <div className="web-designer-container">
            <div className="web-designer">// Web Designer</div>
            <div className="art-container">Art Director</div>
          </div>
        </div>
        <img
          src="https://framerusercontent.com/images/Vf3ttwzzGytt7OUDblUErIlU.png?width=2527&height=2152"
          className="desktop-image"
          alt=""
        />
        <img
          src="https://framerusercontent.com/images/YZntridaSuh4p2a2ao83mCSmaw.png?width=2527&height=2152"
          className="mobile-image"
          alt=""
        />
      </section>

      <section className="intro">
        <div className="intro-title">// Intro</div>
        <div className="content">
          <div className="main-content">
            <div className="upper-main-content reveal-text-container">
              <span className="reveal-text white-text">I&apos;m a versatile</span>{" "}
              <span className="reveal-text orange-text">
                designer who partners with founders to turn ideas into real
                products.
              </span>{" "}
              <span className="reveal-text white-text2">
                I focus on clear interfaces, sharp decisions, and fast
                execution.
              </span>
            </div>
            <div className="secondary-container">
              <div className="empty-div"></div>
              <div className="main-data">
                <div className="secondary-text">
                  Bringing your vision to life quickly and efficiently—whether
                  it&apos;s branding, apps, or websites—I&apos;ve got it
                  covered, delivering smooth and effective solutions from start
                  to finish.
                </div>
                <AnimatedButton
                  label="See my Work"
                  onClick={() => scrollToSection("#projects")}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services"></section>

      <section className="projects" id="projects" ref={projectsSectionRef}>
        <div className="project-title">// Projects</div>
        <div className="mouse-folowing-color-text" ref={followerRef}>
          view
        </div>
        <div className="project-container">
          {projectsData.map((item) => (
            <div
              className="project"
              key={item.src}
              onClick={() => navigateWithTransition(`/projects/${item.src}`)}
            >
              <div className="project-image">
                <img src={item.img} alt={item.heading} />
              </div>
              <div className="project-info">
                <div className="first-container">
                  <div className="year">({item.year})</div>
                  <div className="heading">{item.heading}</div>
                  <div className="sub-heading">{item.desc}</div>
                </div>
                <div className="second-container">
                  <div className="landing-page">{item.firstPreset}</div>
                  <div className="line-div"></div>
                  <div className="mobile-app lineY">{item.secondPreset}</div>
                  {item.thirdPreset && <div className="line-div"></div>}
                  <div className="redesign">{item.thirdPreset || ""}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="testimonials">
        <div className="title">// Testimonials</div>
        <div className="testimonials-container">
          <div className="testimonial">
            <div className="left-container">
              <div
                className="revealing-text"
                key={activeTestimonial}
                ref={testimonialTextRef}
              >
                <span className="number">
                  <span className="orange-number">
                    {currentTestimonial.number}
                  </span>
                  /03
                </span>
                <span className="testimonials-white-text">
                  {currentTestimonial.whiteText}
                </span>
                <span className="testimonials-orange-text">
                  {currentTestimonial.orangeText}
                </span>
              </div>
              <div className="name-container">
                {currentTestimonial.name}{" "}
                <span className="designation">
                  {currentTestimonial.designation}
                </span>
              </div>
            </div>
            <div className="right-container">
              {testimonialsData.map((t, idx) => (
                <div
                  key={t.number}
                  className={`image-1 ${activeTestimonial === idx ? "active" : ""}`}
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    hasClickedTestimonialRef.current = true;
                    setActiveTestimonial(idx);
                  }}
                >
                  <img src={t.image} alt={t.name} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
