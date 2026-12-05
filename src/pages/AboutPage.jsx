import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import Navbar from "../components/Navbar";
import AnimatedButton from "../components/AnimatedButton";
import Footer from "../components/Footer";
import { experienceData } from "../data/portfolioData";
import { usePageTransition } from "../context/usePageTransition";

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const pageRef = useRef(null);
  const { navigateWithTransition } = usePageTransition();

  useEffect(() => {
    const splitInstances = [];

    const ctx = gsap.context(() => {
      // Intro char split
      const mainText = new SplitType(".about-us-info span", {
        types: "chars",
        tagName: "char",
      });
      splitInstances.push(mainText);
      gsap.set(".char", { display: "inline" });

      // Entrance animation
      const t1 = gsap.timeline();
      t1.from(
        ".about-us-info, .first-container, .second-container, .third-container",
        {
          y: -100,
          opacity: 0,
          duration: 0.5,
          delay: 0.5,
        },
      );

      // Second page scroll text reveal
      const whiteText = new SplitType(".second-page .white-text", {
        types: "chars",
        tagName: "span",
      });
      const orangeText = new SplitType(".second-page .orange-text", {
        types: "chars",
        tagName: "span",
      });
      splitInstances.push(whiteText, orangeText);
      gsap.set(".second-page .char", { display: "inline" });

      const t2 = gsap.timeline({
        scrollTrigger: {
          trigger: ".second-page .main-content",
          start: "top 70%",
          end: "bottom 30%",
          scrub: 1,
        },
      });

      t2.fromTo(
        whiteText.chars,
        { color: "#222" },
        { color: "#fff", stagger: 1.25, duration: 1 },
      ).fromTo(
        orangeText.chars,
        { color: "#222" },
        { color: "#f05038", stagger: 1.25, duration: 1 },
      );

      // Experience timeline hover animations
      const timelines = pageRef.current.querySelectorAll(".timeline");
      const listeners = [];

      timelines.forEach((elem) => {
        const bg = elem.querySelector(".orange-bg");
        const divs = elem.querySelectorAll("div");

        const onEnter = () => {
          gsap.to(bg, {
            height: "100%",
            duration: 0.2,
            ease: "power3.out",
          });
          gsap.to(divs, {
            color: "#fff",
            duration: 0,
          });
        };

        const onLeave = () => {
          gsap.to(bg, {
            height: "0%",
            duration: 0.2,
            ease: "power3.out",
          });
          gsap.to(divs, {
            color: "",
            duration: 0,
          });
        };

        elem.addEventListener("mouseenter", onEnter);
        elem.addEventListener("mouseleave", onLeave);
        listeners.push({ elem, onEnter, onLeave });
      });

      return () => {
        listeners.forEach(({ elem, onEnter, onLeave }) => {
          elem.removeEventListener("mouseenter", onEnter);
          elem.removeEventListener("mouseleave", onLeave);
        });
      };
    }, pageRef);

    return () => {
      ctx.revert();
      splitInstances.forEach((instance) => instance.revert());
    };
  }, []);

  return (
    <div ref={pageRef} style={{ height: "100%", width: "100%" }}>
      <section className="about-page">
        <Navbar />
        <div className="main-content">
          <div className="about-us-info">
            <img
              src="https://framerusercontent.com/images/eqdgLN4Xmuz8xCo2QQ4tl2zSs.png?width=687&height=618"
              alt=""
            />
            <span>
              I&apos;m a full stack developer with a year of hands-on experience
              building and shipping web applications. I work closely with
              designers, product teams, and clients to turn ideas into clean,
              functional products — from intuitive front-end interfaces to solid
              back-end systems. I care about writing code that&apos;s
              maintainable, scalable, and actually solves the problem at hand.
            </span>
          </div>
          <div className="sub-about-us-container">
            <div className="first-container">
              I graduated from Pillai College of Arts, Commerce and Science in
              2025 and have been working as a Software Developer at Comflex
              Technologies ever since. In that year, I&apos;ve had the chance to
              work on real products, collaborate with cross-functional teams,
              and sharpen my skills across the full stack — from building
              responsive interfaces to designing backend systems that hold up
              under pressure. I&apos;m still early in my career, but I bring
              genuine curiosity, a strong foundation, and the drive to keep
              growing with every project I take on.
            </div>
            <div className="second-container">
              Most of my work sits at the intersection of front-end and back-end
              development. Whether it&apos;s building interfaces that ship on
              time or architecting systems that scale, I partner closely with
              designers and product teams to bring ideas to life — clean,
              functional, and with intention.
            </div>
            <div className="third-container">
              <AnimatedButton
                label="Let's Talk"
                onClick={() => navigateWithTransition("/contacts")}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="second-page">
        <div className="main-content">
          <span className="white-text">
            {" "}
            Distinctive design for brands with
          </span>{" "}
          <span className="orange-text">
            {" "}
            taste — built to stand apart in a word of sameness.
          </span>
        </div>
        <img
          src="https://framerusercontent.com/images/XAATaexdh4vD1T6i9MTnK26usrA.png?width=1446&height=1920"
          alt=""
        />
      </section>

      <section className="timelines">
        <div className="title">// Experience &amp; Education</div>
        <div className="timeline-container">
          {experienceData.map((item, idx) => (
            <div className="timeline" key={`${item.name}-${idx}`}>
              <div className="first-text">{item.post}</div>
              <div className="second-text">{item.name}</div>
              <div className="third-text">{item.duration}</div>
              <div className="fourth-text">{item.location}</div>
              <div className="orange-bg"></div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
