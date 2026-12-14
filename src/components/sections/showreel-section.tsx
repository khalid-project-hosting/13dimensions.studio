import { websiteContent } from "@/data/website-content";

export function ShowreelSection() {
  return (
    <section className="showreel-section section-pad section-anchor" id="showreel">
      <div className="page-shell">
        <div className="legacy-showreel-container">
          <h2>{websiteContent.showreel.heading}</h2>
          <p className="legacy-showreel-description">{websiteContent.showreel.description}</p>
          <div className="showreel-video-window">
            <video className="showreel-video" autoPlay muted controls playsInline preload="auto" poster={websiteContent.showreel.poster} aria-label={websiteContent.showreel.heading}>
              <source src={websiteContent.showreel.finalVideo} type="video/mp4" />
              Your browser does not support embedded video.
            </video>
          </div>
          <p className="showreel-caption">
            <svg className="showreel-caption-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.25" /><path d="m10 8 6 4-6 4z" /></svg>
            <span>{websiteContent.showreel.caption}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
