import Image from "next/image";
// Generated from kunmiss.jpeg: background replaced with a neutral backdrop,
// head-and-shoulders crop, light white-balance/exposure fix (face not retouched).
// To change the photo, replace this import (a 4:5 portrait works best).
import portrait from "../../assets/images/headshot.jpg";

export default function HeroImage() {
  return (
    <figure className="relative mx-auto w-full max-w-sm lg:max-w-none">
      <div className="relative aspect-4/5 overflow-hidden rounded-2xl border border-border bg-card">
        <Image
          src={portrait}
          alt="Akinkunmi Adeyinka"
          fill
          priority
          placeholder="blur"
          sizes="(max-width: 1024px) 384px, 420px"
          className="object-cover"
        />
      </div>

      {/* Mono caption tag, matching the section labels */}
      <figcaption className="absolute -bottom-4 left-4 rounded-full border border-border bg-background px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground shadow-sm">
        <span className="text-accent">●</span> Ibadan, NG · Remote-ready
      </figcaption>
    </figure>
  );
}
