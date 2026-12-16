import Image from "next/image";
import { websiteContent } from "@/data/website-content";

export function BrandIdentity({ footer = false, glowing = false }: { footer?: boolean; glowing?: boolean }) {
  return (
    <Image
      className={`brand-wordmark${footer ? " is-footer" : ""}${glowing ? " is-glowing" : ""}`}
      src="/images/studio-watermark.svg"
      alt={websiteContent.brand.name}
      width={420}
      height={180}
      priority={!footer}
    />
  );
}
