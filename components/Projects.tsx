"use client";

import { useState, type Ref } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";

const categories = ["All", "Web Apps", "Cybersecurity"] as const;
type Filter = (typeof categories)[number];
type Category = Exclude<Filter, "All">;

interface Project {
  title: string;
  description: string;
  category: Category;
  tags: string[];
  glow: string; // must be a FULL Tailwind class
  href: string;
  image?: string; // e.g. "/projects/truelog.png" once you add one
}

const projects: Project[] = [
  {
    title: "TrueLog",
    description:
      "A Django-based digital attachment and internship logbook system with role-based dashboards for university supervisors, field supervisors, admins, and students, plus invite registration.",
    category: "Web Apps",
    tags: ["Django", "Python", "Tailwind CSS", "JavaScript"],
    glow: "bg-accent-bright",
    href: "#",
    image: "/projects/truelog.png",
  },
  {
    title: "Splitter",
    description:
      "A house and roommate expense-sharing web app built to track and split shared bills cleanly.",
    category: "Web Apps",
    tags: ["JavaScript", "Web App", "HTML/CSS"],
    glow: "bg-accent",
    href: "#",
    image: "/projects/splitter.png",
  },
  {
    title: "Special Needs Resource Hub",
    description:
      "A responsive resource platform designed for accessibility and clean navigation.",
    category: "Web Apps",
    tags: ["Tailwind CSS", "JavaScript", "Responsive UI"],
    glow: "bg-accent-bright",
    href: "https://special-needs-hub.onrender.com",
    image: "/projects/specialneedsresourcehub.png",
  },
  {
    title: "Photographics KE",
    description:
      "A responsive photography portfolio showcasing curated visual galleries, session packages, and transparent booking rates.",
      category: "Web Apps",
      tags: ["Tailwind CSS", "Responsive UI", "JavaScript"],
      glow: "bg-accent-secondary",
      href: "https://photographicske.netlify.app/",
      image: "/projects/photographicsKE.png",
  },
  // {
  //   title: "Network Intrusion Detection System",
  //   description:
  //     "A Python network traffic monitoring and intrusion detection dashboard for analyzing suspicious activity.",
  //   category: "Cybersecurity",
  //   tags: ["Python", "Streamlit", "pandas", "Cybersecurity"],
  //   glow: "bg-accent-secondary",
  //   href: "#",
  // },
];

const ease = [0.22, 1, 0.36, 1] as const;

interface ProjectCardProps {
  project: Project;
  index: number;
  ref?: Ref<HTMLElement>;
}

function ProjectCard({ project, index, ref }: ProjectCardProps) {
  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{
        y: -8,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.6,
        ease,
        delay: (index % 2) * 0.12,
        layout: { type: "spring", stiffness: 300, damping: 30 },
      }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-foreground/10 bg-surface transition-[border-color,box-shadow] duration-300 hover:border-accent-bright/40 hover:shadow-2xl hover:shadow-accent/10"
    >
      {/* Preview area */}
      <div className="relative aspect-[16/10] overflow-hidden bg-background/60">
        {/* Ambient glow */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-8 -bottom-10 h-2/3 rounded-full opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-80 ${project.glow}`}
        />

        {/* Framed preview */}
        <div className="absolute inset-x-5 bottom-8 top-5 overflow-hidden rounded-lg border border-foreground/10 shadow-xl shadow-black/50 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-linear-to-br from-background to-accent/30">
              <span className="font-heading text-6xl font-semibold text-foreground/20">
                {project.title[0]}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-accent-secondary">
            {project.category}
          </p>
          <h3 className="mt-2 font-heading text-2xl font-semibold">{project.title}</h3>
        </div>

        <p className="text-foreground/70">{project.description}</p>

        <ul className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-accent/15 px-3 py-1 text-xs text-accent-bright"
            >
              {tag}
            </li>
          ))}
        </ul>

        <a
          href={project.href}
          target="_blank"
          rel="noreferrer"
          className="mt-auto inline-flex w-fit items-center gap-2 pt-2 text-sm font-medium text-accent-bright transition-colors hover:text-foreground"
        >
          View project
          <span
            aria-hidden
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </a>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [active, setActive] = useState<Filter>("All");

  const visible =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease }}
        className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <p className="text-sm font-medium uppercase tracking-widest text-accent-bright">
            Selected work
          </p>
          <h2 className="mt-2 font-heading text-4xl font-semibold sm:text-5xl">
            Projects
          </h2>
        </div>

        {/* Filter tabs */}
        <div
          role="group"
          aria-label="Filter projects"
          className="flex w-fit rounded-full border border-foreground/10 bg-surface p-1.5"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              aria-pressed={active === category}
              className={`relative rounded-full px-4 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-accent-bright ${
                active === category
                  ? "text-foreground"
                  : "text-foreground/60 hover:text-foreground"
              }`}
            >
              {active === category && (
                <motion.span
                  layoutId="filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-accent"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          ))}
        </div>
      </motion.div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
