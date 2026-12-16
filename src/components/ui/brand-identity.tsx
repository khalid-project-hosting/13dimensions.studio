import Image from "next/image";
import { websiteContent } from "@/data/website-content";

export function BrandIdentity({ footer = false, glowing = false }: { footer?: boolean; glowing?: boolean }) {
  return (
    <Image
      className={`brand-logo-wordmark${footer ? " is-footer" : ""}${glowing ? " is-glowing" : ""}`}
      src="/images/unofficial-logo-wordmark.webp"
      alt={websiteContent.brand.name}
      width={1200}
      height={652}
      priority={!footer}
    />
  );
}
