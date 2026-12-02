"use client";

import { ArrowUp, Mail } from "lucide-react";
import Container from "../Container";
import { socials } from "@/data/socials";
import { contact } from "@/data/contact";

export default function Footer() {
  // onClick (not onPointerDown) so Enter/Space work for keyboard users.
  const scrollToTop = () => {
    const htmlStyle = document.documentElement.style;
    const original = htmlStyle.scrollBehavior;

    // Jump instantly: smooth scrolling past content-visibility sections can stall.
    htmlStyle.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
      htmlStyle.scrollBehavior = original;
    });
  };

  const links = [
    { name: "Email", href: `mailto:${contact.email}`, Icon: Mail },
    ...socials,
  ];

  return (
    <footer className="border-t border-border py-8 text-muted-foreground">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <p
            suppressHydrationWarning
            className="font-mono text-xs uppercase tracking-[0.06em]"
          >
            © {new Date().getFullYear()} Akinkunmi Adeyinka · Ibadan, Nigeria
          </p>

          <div className="flex items-center gap-2">
            <ul className="flex items-center gap-1">
              {links.map(({ name, href, Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={name}
                    title={name}
                    className="flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={scrollToTop}
              className="ml-2 flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:border-accent hover:text-accent"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
