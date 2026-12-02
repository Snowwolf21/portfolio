import HeroButtons from "./HeroButtons";
import HeroSocials from "./HeroSocials";

export default function HeroContent() {
  return (
    <div className="max-w-3xl space-y-8">
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        Available for work
      </span>

      <div className="space-y-4">
        <h1 className="font-display text-5xl font-extrabold leading-[0.95] tracking-[-0.04em] text-foreground sm:text-7xl lg:text-[88px]">
          Akinkunmi
          <br />
          Adeyinka<span className="text-accent">.</span>
        </h1>

        <p className="font-mono text-sm text-muted-foreground md:text-base">
          <span className="text-accent">{"//"}</span> Full-Stack Engineer · Frontend-focused
        </p>
      </div>

      <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
        I build dashboards and internal tools that make operations simpler and
        cheaper to run, shaped by years of keeping real production lines
        running.
      </p>

      <HeroButtons />

      <HeroSocials />
    </div>
  );
}
