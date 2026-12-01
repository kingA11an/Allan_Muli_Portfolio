"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const links = [
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("About");
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -54% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect(); // cleanup so we don't leak observers
  }, []);

  // The one source of truth for where the pill lives
  const highlighted = hovered ?? activeSection;

  return (
    <nav className="fixed top-6 left-1/2 z-50 -translate-x-1/2">
      <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-surface/70 p-1 backdrop-blur-md"
      onMouseLeave={() => setHovered(null)}
      >
        {links.map((link) => (
          <li key={link.id}>
            <a href={`#${link.id}`}
              aria-current={activeSection === link.id ? "location" : undefined}
              onMouseEnter={() => setHovered(link.id)}
              onFocus={() => setHovered(link.id)}
              onBlur={() => setHovered(null)}
              className={`relative block rounded-full px-4 py-2 text-sm transition-colors duration-200 ${
                highlighted === link.id ? "text-[#F2F5F4]" : "text-[#F2F5F4]/60"
              }`}
            >
              {highlighted === link.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-[#3C6E71]/40"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
