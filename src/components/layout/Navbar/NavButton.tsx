interface NavButtonProps {
  onClick?: () => void;
}

export default function NavButton({ onClick }: NavButtonProps) {
  return (
    <a
      href="#contact"
      onClick={onClick}
      className="inline-flex h-9 items-center rounded-full bg-accent px-4 font-mono text-xs uppercase tracking-[0.06em] text-accent-foreground transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      Say hello
    </a>
  );
}
