import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="#home"
      className="font-display text-xl font-extrabold tracking-[-0.03em] text-foreground italic"
    >
      Akinkunmi<span className="text-accent">.</span>
    </Link>
  );
}
