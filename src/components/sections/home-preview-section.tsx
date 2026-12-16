import Image from "next/image";
import { portfolioProjects } from "@/data/portfolio-projects";
import { softwarePortfolioProjects } from "@/data/software-portfolio-projects";
import { websiteContent } from "@/data/website-content";

const atelier = portfolioProjects.find((project) => project.title === "The Lamborghini Atelier")!;
const lunaris = softwarePortfolioProjects.find((project) => project.title === "Lunaris")!;

export function HomePreviewSection() {
  return (
    <section className="home-preview section-anchor" aria-labelledby="preview-heading">
      <div className="page-shell preview-shell">
        <div className="preview-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" />{websiteContent.brand.descriptor}</p>
            <h2 id="preview-heading">{websiteContent.home.featuredHeading}</h2>
            <p className="preview-introduction">Explore selected work across 3D visualization and software development.</p>
          </div>
          <a className="text-link" href="#portfolio">{websiteContent.home.featuredAction} <span aria-hidden="true">&gt;</span></a>
        </div>

        <div className="preview-showcase">
          <svg className="preview-connector preview-connector-desktop" viewBox="0 0 1000 800" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="atelier-line-gradient" x1="950" y1="22" x2="500" y2="400" gradientUnits="userSpaceOnUse"><stop stopColor="#e23b4f" /><stop offset=".56" stopColor="#d73556" /><stop offset="1" stopColor="#cf4f9d" /></linearGradient>
              <linearGradient id="lunaris-line-gradient" x1="500" y1="400" x2="50" y2="778" gradientUnits="userSpaceOnUse"><stop stopColor="#cf4f9d" /><stop offset=".48" stopColor="#a847c4" /><stop offset="1" stopColor="#754bd3" /></linearGradient>
            </defs>
            <path className="preview-line preview-line-atelier" d="M950 22 V400 H500" fill="none" stroke="url(#atelier-line-gradient)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            <path className="preview-line preview-line-lunaris" d="M500 400 H50 V778" fill="none" stroke="url(#lunaris-line-gradient)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            <circle className="preview-line-terminal preview-line-terminal-atelier" cx="950" cy="22" r="3" />
            <circle className="preview-line-terminal preview-line-terminal-lunaris" cx="50" cy="778" r="3" />
          </svg>
          <svg className="preview-connector preview-connector-mobile" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
            <defs><linearGradient id="preview-line-gradient-mobile" x1="96" y1="10" x2="8" y2="990" gradientUnits="userSpaceOnUse"><stop stopColor="#e23b4f" /><stop offset=".5" stopColor="#cf4f9d" /><stop offset="1" stopColor="#754bd3" /></linearGradient></defs>
            <path className="preview-line" d="M96 10 V500 H50 H8 V990" fill="none" stroke="url(#preview-line-gradient-mobile)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>

          <article className="preview-project preview-project-atelier">
            <span className="preview-category preview-category-atelier">3D &amp; Visualization</span>
            <a className="preview-project-cover" href="#portfolio-visual" aria-label={`View ${atelier.title} in the 3D portfolio`}>
              <Image src={atelier.cover} alt={`${atelier.title} cover`} fill loading="eager" fetchPriority="low" sizes="(max-width: 700px) 90vw, 46vw" />
            </a>
            <div className="preview-project-copy">
              <span className="preview-project-kicker">Selected 3D Project</span>
              <h3><a href="#portfolio-visual">{atelier.title}</a></h3>
              <p>{atelier.shortDescription}</p>
            </div>
          </article>

          <span className="preview-join" aria-hidden="true">
            <svg viewBox="0 0 48 48" fill="none">
              <defs><linearGradient id="preview-join-gradient" x1="11" y1="11" x2="37" y2="37" gradientUnits="userSpaceOnUse"><stop stopColor="#e23b4f" /><stop offset="1" stopColor="#7e4bd5" /></linearGradient></defs>
              <path d="m24 11 13 13-13 13L11 24 24 11Z" />
              <path d="m24 17 7 7-7 7-7-7 7-7Z" />
              <circle cx="24" cy="24" r="2" />
            </svg>
          </span>

          <article className="preview-project preview-project-lunaris">
            <div className="preview-project-copy">
              <span className="preview-project-kicker">Selected Software Project</span>
              <h3><a href="#portfolio-digital">{lunaris.title}</a></h3>
              <p>A curated anime and comic wallpaper app for discovering and personalizing character art for home and lock screens.</p>
            </div>
            <a className="preview-project-cover" href="#portfolio-digital" aria-label={`View ${lunaris.title} in the software development portfolio`}>
              <Image src={lunaris.cover} alt={`${lunaris.title} cover`} fill loading="eager" fetchPriority="low" sizes="(max-width: 700px) 90vw, 46vw" />
            </a>
            <span className="preview-category preview-category-lunaris">Software Development</span>
          </article>
        </div>
      </div>
    </section>
  );
}
