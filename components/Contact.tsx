"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const EMAIL = "Allannmul@gmail.com";

const socials = [
  {
    label: "GitHub",
    value: "github.com/kingA11an",
    href: "https://github.com/kingA11an",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/allan-muli",
    href: "https://www.linkedin.com/in/allan-muli/",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;
const spring = { type: "spring", stiffness: 300, damping: 20 } as const;

function CopyIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Clean up any pending timer if the component unmounts
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);

      // Restart the 2s window if the user clicks again quickly
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked? Fall back to opening their mail app
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <>
      <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease }}
          className="group/card relative overflow-hidden rounded-3xl border border-foreground/10 bg-surface p-8 sm:p-14"
        >
          {/* Ambient glows */}
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-accent opacity-30 blur-3xl transition-opacity duration-700 group-hover/card:opacity-50"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-28 -right-20 size-80 rounded-full bg-accent-secondary opacity-20 blur-3xl transition-opacity duration-700 group-hover/card:opacity-40"
          />

          <div className="relative">
            <p className="text-sm font-medium uppercase tracking-widest text-accent-bright">
              Get in touch
            </p>
            <h2 className="mt-2 max-w-2xl font-heading text-4xl font-semibold sm:text-5xl">
              Let&apos;s build something together.
            </h2>
            <p className="mt-4 max-w-xl text-lg text-foreground/70">
              Got an internship, project, or idea in mind? My inbox is open.
            </p>

            {/* Copy email */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                type="button"
                onClick={handleCopy}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className={`inline-flex min-w-44 items-center justify-center rounded-full px-6 py-3 text-sm font-medium text-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-bright ${
                  copied ? "bg-accent-bright" : "bg-accent hover:bg-accent-bright"
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? "copied" : "copy"}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, ease }}
                    className="inline-flex items-center gap-2"
                  >
                    {copied ? <CheckIcon /> : <CopyIcon />}
                    {copied ? "Copied!" : "Copy Email"}
                  </motion.span>
                </AnimatePresence>
              </motion.button>

              <span className="font-heading text-lg text-accent-bright">{EMAIL}</span>

              {/* Announces the change to screen readers */}
              <span className="sr-only" aria-live="polite">
                {copied ? "Email copied to clipboard" : ""}
              </span>
            </div>

            {/* Social + location tiles */}
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {socials.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -4, transition: spring }}
                  className="group/tile rounded-2xl border border-foreground/10 bg-background/60 p-5 transition-colors hover:border-accent-bright/50 hover:bg-accent/10"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium uppercase tracking-widest text-accent-secondary">
                      {social.label}
                    </p>
                    <span
                      aria-hidden
                      className="text-accent-bright transition-transform duration-300 group-hover/tile:-translate-y-0.5 group-hover/tile:translate-x-0.5"
                    >
                      ↗
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-foreground/80">{social.value}</p>
                </motion.a>
              ))}

              <div className="rounded-2xl border border-foreground/10 bg-background/60 p-5">
                <p className="text-xs font-medium uppercase tracking-widest text-accent-secondary">
                  Location
                </p>
                <p className="mt-3 text-sm text-foreground/80">Nairobi, Kenya</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-foreground/10 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-sm text-foreground/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Allan Muli. All rights reserved.</p>
          <p>Built with Next.js, Tailwind CSS &amp; Motion</p>
        </div>
      </footer>
    </>
  );
}
