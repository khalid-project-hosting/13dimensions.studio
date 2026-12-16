import Image from "next/image";
import { websiteContent } from "@/data/website-content";

export function BrandIdentity({ footer = false, glowing = false }: { footer?: boolean; glowing?: boolean }) {
  return (
    <>
      <span className="brand-mark" aria-hidden="true">
        <Image className={`brand-logo${glowing ? " is-glowing" : ""}`} src="/images/unofficial-logo.jpg" alt="" fill sizes="48px" />
      </span>
      <span className={`brand-placeholder${footer ? " footer-brand-name" : ""}`}>{websiteContent.brand.name}</span>
    </>
  );
}
