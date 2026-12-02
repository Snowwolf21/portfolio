interface Props {
  /** Section number, rendered as "01". */
  index: number;
  label: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ index, label, title, subtitle }: Props) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
        <span className="text-accent">{String(index).padStart(2, "0")}</span> / {label}
      </p>

      <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-foreground md:text-5xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-3 text-base text-muted-foreground">{subtitle}</p>
      )}
    </div>
  );
}
