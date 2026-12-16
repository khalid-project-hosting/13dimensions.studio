"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { websiteContent } from "@/data/website-content";

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const feedbackDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (status === "success" || status === "error") {
      feedbackDialogRef.current?.showModal();
    }
  }, [status]);

  const closeFeedback = () => {
    if (feedbackDialogRef.current?.open) {
      feedbackDialogRef.current.close();
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });
      const result = (await response.json()) as { ok?: boolean };

      if (!response.ok || result.ok !== true) {
        throw new Error("Contact form submission failed.");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="contact-section section-pad section-anchor" id="contact">
      <div className="page-shell">
        <div className="section-topline"><SectionHeading eyebrow="Contact" title={websiteContent.contact.heading} description={websiteContent.contact.introduction} /><span className="section-index">06 / 06</span></div>
        <div className="contact-layout">
          <form className="contact-form" onSubmit={handleSubmit} aria-busy={status === "submitting"}>
            <div className="form-heading"><span className="group-kicker">Project inquiry</span></div>
            <div className="form-honeypot" aria-hidden="true"><label htmlFor="contact-website">Leave this field empty<input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" /></label></div>
            <div className="form-row"><label>Name<input name="name" autoComplete="name" required /></label><label>Email<input name="email" type="email" autoComplete="email" required /></label></div>
            <label>Company <span className="optional-label">(optional)</span><input name="company" autoComplete="organization" /></label>
            <label>Discipline <span className="optional-label">(optional)</span><select name="discipline" defaultValue=""><option value="">Select an option</option>{websiteContent.contact.disciplines.map((discipline) => <option key={discipline}>{discipline}</option>)}</select></label>
            <label>Brief Link <span className="optional-label">(optional)</span><input name="referenceUrl" type="url" placeholder="Google Drive, Figma, or Dropbox link" /></label>
            <label>Project Details<textarea name="message" rows={4} required /></label>
            <p className="form-hint">{websiteContent.contact.helper}</p>
            <button className="button button-primary form-submit" type="submit" disabled={status === "submitting"}>{status === "submitting" ? "Sending…" : "Send Inquiry"} <span aria-hidden="true">{status === "submitting" ? "…" : "↗"}</span></button>
            <p className="form-status" id="contact-form-status" role="status" aria-live="polite" aria-atomic="true">{status === "submitting" ? "Sending your inquiry…" : ""}</p>
          </form>
          <dialog
            className={`contact-feedback${status === "error" ? " is-error" : ""}`}
            ref={feedbackDialogRef}
            aria-labelledby="contact-feedback-title"
            aria-describedby="contact-feedback-description"
            onClose={() => setStatus("idle")}
            onClick={(event) => {
              if (event.target === event.currentTarget) closeFeedback();
            }}
          >
            <div className="contact-feedback-card">
              <button className="contact-feedback-close" type="button" aria-label="Close message" onClick={closeFeedback}>×</button>
              <span className={`contact-feedback-icon${status === "error" ? " is-error" : " is-success"}`} aria-hidden="true">{status === "error" ? "!" : "✓"}</span>
              <span className="group-kicker">{status === "error" ? "Delivery issue" : "Inquiry received"}</span>
              <h3 id="contact-feedback-title">{status === "error" ? "We couldn’t send your inquiry." : "Your inquiry is on its way."}</h3>
              <p id="contact-feedback-description">{status === "error" ? websiteContent.contact.error : websiteContent.contact.success}</p>
              <div className="contact-feedback-actions">
                {status === "error" ? (
                  <>
                    <button className="button button-quiet" type="button" onClick={closeFeedback}>Try again</button>
                    <a className="button button-primary" href={`mailto:${websiteContent.contact.email}`}>Email the Studio <span aria-hidden="true">↗</span></a>
                  </>
                ) : (
                  <button className="button button-primary" type="button" onClick={closeFeedback}>Done <span aria-hidden="true">✓</span></button>
                )}
              </div>
            </div>
          </dialog>
          <aside className="contact-aside">
            <div className="contact-aside-top"><span className="contact-orbit" /><span className="group-kicker">Contact</span></div>
            <h3>13 Dimensions<br />Studio</h3>
            <p>{websiteContent.contact.introduction}</p>
            <div className="contact-detail"><span>Email</span><a href={`mailto:${websiteContent.contact.email}`}>{websiteContent.contact.email}</a></div>
            <nav className="contact-social-links" aria-label="Social profiles">
              {websiteContent.footer.socialLinks.map((profile) => <a key={profile.label} href={profile.href} target="_blank" rel="noopener noreferrer" aria-label={`${websiteContent.brand.name} on ${profile.label} (opens in a new tab)`}>{profile.label}</a>)}
            </nav>
            <span className="contact-index">Contact details</span>
          </aside>
        </div>
      </div>
    </section>
  );
}
