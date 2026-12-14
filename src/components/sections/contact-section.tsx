"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { websiteContent } from "@/data/website-content";

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("error");
  };

  return (
    <section className="contact-section section-pad section-anchor" id="contact">
      <div className="page-shell">
        <div className="section-topline"><SectionHeading eyebrow="Contact" title={websiteContent.contact.heading} description={websiteContent.contact.introduction} /><span className="section-index">06 / 06</span></div>
        <div className="contact-layout">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-heading"><span className="group-kicker">Project inquiry</span></div>
            <div className="form-row"><label>Name<input name="name" autoComplete="name" required /></label><label>Email<input name="email" type="email" autoComplete="email" required /></label></div>
            <label>Company <span className="optional-label">(optional)</span><input name="company" autoComplete="organization" /></label>
            <label>Project Type<select name="projectType" defaultValue=""><option value="" disabled>Select an option</option>{websiteContent.contact.projectTypes.map((type) => <option key={type}>{type}</option>)}</select></label>
            <label>Project Details<textarea name="details" rows={4} required /></label>
            <p className="form-hint">{websiteContent.contact.helper}</p>
            <button className="button button-primary form-submit" type="submit">Send Inquiry <span aria-hidden="true">↗</span></button>
            <p className="form-status" aria-live="polite">{status === "success" ? websiteContent.contact.success : status === "error" ? websiteContent.contact.error : ""}</p>
          </form>
          <aside className="contact-aside">
            <div className="contact-aside-top"><span className="contact-orbit" /><span className="group-kicker">Contact</span></div>
            <h3>13 Dimensions<br />Studio</h3>
            <p>{websiteContent.contact.introduction}</p>
            <div className="contact-detail"><span>Email</span><a href={`mailto:${websiteContent.contact.email}`}>{websiteContent.contact.email}</a></div>
            <div className="contact-social-labels">{websiteContent.footer.socialLabels.join(" · ")}</div>
            <span className="contact-index">Contact details</span>
          </aside>
        </div>
      </div>
    </section>
  );
}
