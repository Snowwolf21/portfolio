"use client";

import { useState, useRef, useEffect } from "react";
import Logo from "./Logo";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import NavLinks from "./NavLinks";
import NavButton from "./NavButton";

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const closeMenu = () => setOpen(false);

  // Close on outside tap or Escape while the menu is open.
  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event: PointerEvent) => {
      if (
        navRef.current &&
        event.target instanceof Node &&
        !navRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={navRef} className="lg:hidden">
      <div className="flex items-center justify-between">
        <Logo />

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground hover:bg-muted"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="mt-4 space-y-5 border-t border-border px-1 pt-5 pb-3">
          <NavLinks
            className="flex flex-col items-start gap-4"
            onLinkClick={closeMenu}
          />

          <NavButton onClick={closeMenu} />
        </div>
      )}
    </div>
  );
}
