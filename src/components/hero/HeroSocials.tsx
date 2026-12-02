import { socials } from "@/data/socials";

export default function HeroSocials() {
  return (
    <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.06em]">
      {socials.map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            {name} ↗
          </a>
        </li>
      ))}
    </ul>
  );
}
