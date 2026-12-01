"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const links = [
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("about");
  const [hovered, setHovered] = useState<string | null>(null);
  const navLockRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function clearNavLock() {
    if (navLockRef.current) {
      clearTimeout(navLockRef.current);
      navLockRef.current = null;
    }
  }

  function handleNavClick(id: string) {
    setActiveSection(id);
    clearNavLock();
    // Pause scroll-spy updates while smooth scrolling to the clicked section
    navLockRef.current = setTimeout(() => {
      navLockRef.current = null;
    }, 900);
  }
  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        if (navLockRef.current) return;

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -54% 0px" }
    );

    sections.forEach((section) => observer.observe(section));

    const onScroll = () => {
      if (navLockRef.current) return;

      if (
        window.innerHeight + window.scrollY >=
        document.body.scrollHeight -2
      ) {
        setActiveSection("contact");
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", clearNavLock, { passive:  true });
    window.addEventListener("touchstart", clearNavLock, { passive: true });

    return () => {
      clearNavLock();
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", clearNavLock);
      window.removeEventListener("touchstart", clearNavLock);
    };
  }, []);

  const highlighted = hovered ?? activeSection;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-6 z-50 flex justify-center px-4">
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto rounded-full border border-foreground/10 bg-surface/80 p-1.5 shadow-lg shadow-black/40 backdrop-blur-md"
      >
        <ul
          className="flex items-center gap-1"
          onMouseLeave={() => setHovered(null)}
        >
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={
                  activeSection === link.id ? "location" : undefined
                }
                onClick={() => handleNavClick(link.id)}
                onMouseEnter={() => setHovered(link.id)}
                onFocus={() => setHovered(link.id)}
                onBlur={() => setHovered(null)}
                className={`relative block rounded-full px-4 py-2 text-sm transition-colors focus-visible:outline-none ${
                  highlighted === link.id
                    ? "text-foreground"
                    : "text-foreground/70 hover:text-foreground focus-visible:text-foreground"
                }`}
              >
                {highlighted === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 39 }}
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
