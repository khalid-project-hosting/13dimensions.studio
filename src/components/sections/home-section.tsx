import Image from "next/image";
import { websiteContent } from "@/data/website-content";

export function HomeSection() {
  const headlineLines = websiteContent.home.headline.split(/(?<=\.)\s+/);
  return (
    <section className="hero section-anchor" id="home" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        <Image className="hero-image" src={websiteContent.showreel.poster} alt="" fill priority sizes="100vw" />
        <video className="hero-video" autoPlay muted loop playsInline preload="auto" poster={websiteContent.showreel.poster}>
          <source src={websiteContent.showreel.backgroundVideo} type="video/mp4" />
        </video>
      </div>
      <div className="hero-shade" />
      <div className="hero-content page-shell">
        <p className="eyebrow"><span className="eyebrow-dot" />{websiteContent.home.eyebrow}</p>
        <h1 id="hero-title">{headlineLines.map((line, index) => <span key={line} className={index === 1 ? "hero-headline-soft" : undefined}>{line}</span>)}</h1>
        <p className="hero-description">{websiteContent.home.introduction}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#portfolio">{websiteContent.home.primaryAction} <span aria-hidden="true">↗</span></a>
          <a className="button button-quiet" href="#contact">{websiteContent.home.secondaryAction} <span aria-hidden="true">↗</span></a>
        </div>
        <a href="#showreel" className="scroll-cue"><span className="scroll-line" />Scroll to explore</a>
      </div>
    </section>
  );
}
