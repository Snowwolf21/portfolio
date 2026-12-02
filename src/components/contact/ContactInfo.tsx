"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { contact } from "@/data/contact";
import { socials } from "@/data/socials";
import { buttonClass } from "../ui/buttonStyles";

export default function ContactInfo() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked (e.g. insecure context): fall back to the mail client.
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const linkClass =
    "inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

  return (
    <div className="space-y-8">
      <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
        Have a project, a role or an operations problem that needs software?
        I usually reply within a day.
      </p>

      <div className="space-y-3">
        <a
          href={`mailto:${contact.email}`}
          className="block break-all font-display text-2xl font-bold tracking-[-0.02em] text-foreground transition-colors hover:text-accent md:text-3xl"
        >
          {contact.email}
        </a>

        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={copyEmail} className={buttonClass("primary", "h-10")}>
            {copied ? <Check /> : <Copy />}
            {copied ? "Copied" : "Copy email"}
          </button>
          <a
            href={`https://wa.me/${contact.phone.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("secondary", "h-10")}
          >
            <FaWhatsapp aria-hidden="true" />
            WhatsApp
          </a>
        </div>
        <span role="status" aria-live="polite" className="sr-only">
          {copied ? "Email address copied to clipboard" : ""}
        </span>
      </div>

      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        {socials.map(({ name, href, Icon }) => (
          <li key={name}>
            <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <Icon className="h-4 w-4" aria-hidden="true" />
              {name} ↗
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
