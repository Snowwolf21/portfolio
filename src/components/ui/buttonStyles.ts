import { cn } from "@/lib/utils";

/**
 * The site's only button styles. One radius, three variants.
 * Use on <a>, <Link> or <button> via className={buttonClass("primary")}.
 */
const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 h-11 text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0";

const variants = {
  primary: "bg-accent text-accent-foreground hover:bg-accent-hover",
  secondary:
    "border border-border bg-card text-foreground hover:border-accent hover:text-accent",
  ghost: "text-foreground hover:bg-muted",
} as const;

export type ButtonVariant = keyof typeof variants;

export function buttonClass(variant: ButtonVariant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}
