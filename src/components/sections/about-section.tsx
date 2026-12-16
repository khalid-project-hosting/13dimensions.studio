import { websiteContent } from "@/data/website-content";

export function AboutSection() {
  return (
    <section className="about-section section-pad section-anchor" id="about">
      <div className="page-shell">
        <div className="credibility-strip" aria-label="Studio experience">
          {websiteContent.about.credibilityStats.map((stat) => <div className="credibility-stat" key={stat.value + stat.label}>
            <span className="credibility-value">{stat.value}</span>
            <span className="credibility-label">{stat.label}</span>
          </div>)}
        </div>
      </div>
    </section>
  );
}
