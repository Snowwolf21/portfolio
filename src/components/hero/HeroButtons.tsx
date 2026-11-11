import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function HeroButtons() {
  return (
    <div className="flex justify-center lg:justify-start flex-wrap gap-4 pt-2 px-2 md:px-0">
      {/* View My Work Button */}
      <Link
        href="#projects"
        className="inline-flex items-center justify-center gap-2 w-50 md:w-40 p-3 md:p-3.5 bg-linear-to-r from-accent/80 to-accent/90 active:bg-accent/60 md:hover:from-accent-hover md:hover:to-accent-hover/60 text-white font-semibold rounded-md transition-all duration-300 shadow-md shadow-accent-glow hover:shadow-lg hover:shadow-accent-glow/50 hover:scale-105 active:scale-95 cursor-pointer text-sm md:text-md"
      >
        <span>View My Work</span>
        <ArrowUpRight className="w-4 h-4" />
      </Link>

      {/* Contact Me Button */}
      <Link
        href="#contact"
        className={cn(
          "inline-flex items-center justify-center gap-2 w-50 md:w-40 p-3 md:p-3.5  rounded-md text-sm md:text-md font-semibold cursor-pointer",
          "border border-accent-hover/20 hover:border-accent-glow/30 dark:border-foreground/15",
          "bg-foreground/20 hover:bg-foreground/20 dark:bg-zinc-accent/20 dark:hover:bg-zinc-accent/40",
          "text-foreground transition-all duration-300 hover:scale-105 active:scale-95 active:bg-accent/50 active:text-white"
        )}
      >
        <span>Contact Me</span>
      </Link>
    </div>
  );
}