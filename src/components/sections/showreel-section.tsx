import { websiteContent } from "@/data/website-content";
import { ShowreelPlayer } from "@/components/sections/showreel-player";

export function ShowreelSection() {
  return (
    <section className="showreel-section section-pad section-anchor" id="showreel">
      <div className="page-shell">
        <div className="legacy-showreel-container">
          <h2>{websiteContent.showreel.heading}</h2>
          <p className="legacy-showreel-description">{websiteContent.showreel.description}</p>
          <ShowreelPlayer src={websiteContent.showreel.finalVideo} poster={websiteContent.showreel.poster} title={websiteContent.showreel.heading} />
          <p className="showreel-caption">
            <svg className="showreel-caption-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.25" /><path d="m10 8 6 4-6 4z" /></svg>
            <span>{websiteContent.showreel.caption}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
