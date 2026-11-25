"use client";

import { useState } from "react";
import { motion } from "motion/react";

const links = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-6 z-50 flex justify-center px-4">
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto rounded-full border border-foreground/10 bg-surface/80 p-1.5 shadow-lg shadow-black/40 backdrop-blur-md"
      >
        <ul className="flex items-center gap-1" onMouseLeave={() => setHovered(null)}>
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onMouseEnter={() => setHovered(link.href)}
                onFocus={() => setHovered(link.href)}
                onBlur={() => setHovered(null)}
                className="relative block rounded-full px-4 py-2 text-sm text-foreground/70 transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
              >
                {hovered === link.href && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-accent/30 ring-1 ring-accent-bright/40"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </motion.nav>
    </header>
  );
}
