"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import type { NavLink } from "@/types/site";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: NavLink[];
  activeId: string;
}

export function MobileMenu({ isOpen, onClose, links, activeId }: MobileMenuProps) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-40 flex flex-col bg-background md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex justify-end px-8 pt-20">
            <ThemeToggle />
          </div>
          <nav className="flex flex-1 flex-col items-start justify-center gap-2 px-8 pb-20">
            {links.map((link, index) => {
              const isActive = activeId === link.href.replace("#", "");
              return (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: reduced ? 0 : 0.35,
                    delay: reduced ? 0 : 0.05 * index,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-baseline gap-3 py-2 text-3xl font-medium tracking-tight"
                >
                  <span className="font-mono text-xs text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={isActive ? "text-accent" : "text-foreground"}>
                    {link.label}
                  </span>
                </motion.a>
              );
            })}
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
