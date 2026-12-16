import { SectionHeading } from "@/components/ui/section-heading";
import { websiteContent } from "@/data/website-content";

function ServicePanel({ title, introduction, services, number, stronger = false, software = false }: {
  title: string;
  introduction: string;
  services: readonly { title: string; description: string }[];
  number: string;
  stronger?: boolean;
  software?: boolean;
}) {
  return (
    <article className={`service-panel${stronger ? " service-panel-featured" : ""}${software ? " service-panel-software" : ""}`}>
      <div className="panel-top"><span className="panel-index">{number}</span><span className="panel-symbol" aria-hidden="true">✳</span></div>
      <h3>{title}</h3>
      <p className="panel-intro">{introduction}</p>
      <ul className="service-list">
        {services.map((service) => <li key={service.title}><span><strong>{service.title}</strong><small>{service.description}</small></span><span className="service-arrow" aria-hidden="true">↗</span></li>)}
      </ul>
    </article>
  );
}

export function ServicesSection() {
  return (
    <section className="services-section section-pad section-anchor" id="services">
      <div className="page-shell">
        <div className="section-topline"><SectionHeading eyebrow={websiteContent.brand.descriptor} title={websiteContent.services.heading} description={websiteContent.services.introduction} /><span className="section-index">03 / 06</span></div>
        <div className="service-panels">
          {websiteContent.services.groups.map((group, index) => <ServicePanel key={group.title} title={group.title} introduction={group.introduction} services={group.services} number={`0${index + 1}`} stronger={index === 0} software={index === 1} />)}
        </div>
        <div className="services-inquiry"><a className="text-link" href="#contact">{websiteContent.services.inquiry} <span aria-hidden="true">↗</span></a></div>
      </div>
    </section>
  );
}
