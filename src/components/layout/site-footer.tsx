import { primaryNavigation } from "@/data/navigation";
import { websiteContent } from "@/data/website-content";
import { BrandIdentity } from "@/components/ui/brand-identity";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <a className="brand-lockup footer-brand" href="#home">
          <BrandIdentity footer />
        </a>
        <p className="footer-placeholder">{websiteContent.brand.descriptor}</p>
        <nav className="footer-nav" aria-label="Footer navigation">
          {primaryNavigation.map((item) => <a key={item.label} href={item.href}>{item.label}</a>)}
        </nav>
      </div>
      <div className="footer-bottom">
        <span>{websiteContent.footer.copyright}</span>
        <span className="footer-socials">{websiteContent.footer.socialLabels.join(" · ")}</span>
      </div>
      <a className="footer-email" href={`mailto:${websiteContent.contact.email}`}>{websiteContent.contact.email}</a>
    </footer>
  );
}
