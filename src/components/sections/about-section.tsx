import { SectionHeading } from "@/components/ui/section-heading";
import Image from "next/image";
import { websiteContent } from "@/data/website-content";

const demoClientSequence = [...websiteContent.about.clients, ...websiteContent.about.clients, ...websiteContent.about.clients];

function ClientMarqueeRow({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className={`client-marquee-row${reverse ? " is-reverse" : ""}`}>
      <div className="client-marquee-track">
        {[0, 1].map((copy) => <div className="client-marquee-set" key={copy} aria-hidden={copy === 1}>
          {demoClientSequence.map((client, index) => <div className="client-mark" key={`${copy}-${index}-${client.name}`} aria-hidden={copy === 1 || index >= websiteContent.about.clients.length}>
            <Image src={client.image} alt={copy === 0 && index < websiteContent.about.clients.length ? client.name : ""} width={220} height={220} />
          </div>)}
        </div>)}
      </div>
    </div>
  );
}

export function AboutSection() {
  return (
    <section className="about-section section-pad section-anchor" id="about">
      <div className="page-shell">
        <div className="section-topline"><SectionHeading eyebrow="Studio leadership" title={websiteContent.about.heading} description={websiteContent.about.introduction} /><span className="section-index">05 / 06</span></div>
        <div className="about-composition">
          <div className="about-visual"><div className="about-visual-ring" /><span className="about-monogram">13<span>DS</span></span><span className="about-visual-caption">{websiteContent.brand.name}</span></div>
          <div className="team-area">
            <div className="team-header"><span className="group-kicker">Studio leadership</span></div>
            {websiteContent.about.leadership.map((member, index) => <article className="team-card" key={member.name}>
              <span className={`team-avatar${index === 1 ? " avatar-blue" : ""}`}>{member.marker}</span>
              <div><span className="team-role">{member.role}</span><h3>{member.name}</h3><p>{member.description}</p></div>
              <span className="team-arrow" aria-hidden="true">↗</span>
            </article>)}
          </div>
        </div>
        <div className="credibility-strip">
          <div className="experience-placeholder"><span className="experience-number">30<small>+</small></span><span>years of professional 3D experience<br /><i>{websiteContent.about.experience.attribution}</i></span></div>
          <div className="experience-copy"><span className="group-kicker">{websiteContent.about.selectedExperience.heading}</span><p>{websiteContent.about.selectedExperience.introduction}</p><p className="experience-attribution">{websiteContent.about.selectedExperience.attribution}</p></div>
        </div>
        <div className="client-area">
          <div className="client-heading">
            <span className="group-kicker">{websiteContent.about.clientsHeading}</span>
            <span className="client-demo-note">Demo selection · Marks shown as project experience</span>
          </div>
          <div className="client-marquee" role="group" aria-label="Selected client and project experience logos">
            <ClientMarqueeRow />
            <ClientMarqueeRow reverse />
          </div>
        </div>
      </div>
    </section>
  );
}
