import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { buttonClass } from "../ui/buttonStyles";

export default function HeroButtons() {
  return (
    <div className="flex flex-wrap gap-3">
      <Link href="#projects" className={buttonClass("primary")}>
        View my work
        <ArrowRight />
      </Link>

      <a href="/cv.pdf" download className={buttonClass("secondary")}>
        Download CV
        <Download />
      </a>
    </div>
  );
}
