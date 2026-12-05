import { useEffect, useRef } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { projectsData } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsPage() {
  const pageRef = useRef(null);
  const { name: paramName } = useParams();
  const [searchParams] = useSearchParams();
  const slug = paramName || searchParams.get("name");

  const project =
    projectsData.find((p) => p.src === slug) || projectsData[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".dark-overlay", {
        opacity: 1,
        ease: "none",
        backgroundColor: "#121111",
        scrollTrigger: {
          trigger: ".dark-overlay",
          start: "top top",
          end: "bottom 100%",
          scrub: true,
        },
      });

      gsap.utils.toArray(".project-img-wrap").forEach((wrap) => {
        const img = wrap.querySelector("img");
        gsap.fromTo(
          img,
          { yPercent: 0 },
          {
            yPercent: -10,
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, [project.src]);

  return (
    <div ref={pageRef} style={{ height: "100%", width: "100%" }}>
      <section className="project-main-page">
        <Navbar />
        <div className="bg-image">
          <img src={project.backgroundImage} alt={project.heading} />
        </div>
        <div className="dark-overlay">
          <div className="overlay-content">
            <div className="main-text title">
              {project.titleFirstWord} <span>{project.titleSecondWord}</span>
            </div>
            <div className="sub-text-container">
              <div className="title">// Overview</div>
              <div className="sub-text">{project.overview}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="project-images">
        {project.images.map((src, idx) => (
          <div className="project-img-wrap" key={idx}>
            <img src={src} alt={`${project.heading} showcase ${idx + 1}`} />
          </div>
        ))}
      </section>

      <Footer />
    </div>
  );
}
