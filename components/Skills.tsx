"use client"

import { motion, type Variants } from "motion/react";

interface SkillCategory {
    title: string;
    blurb: string;
    color: string;
    skills: string[];
}

const categories: SkillCategory[] = [
    {
        title: "Frontend & UI",
        blurb: "Interfaces that feel fast and look sharp.",
        color: "bg-accent-bright",
        skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion", "HTML/CSS"],
    },
    {
        title: "Backend & Databases",
        blurb: "Server logic, data, and the APIs that connect it.",
        color: "bg-accent",
        skills: ["Python", "Django", "PostgreSQL", "REST APIs"],
    },
    {
        title: "Languages",
        blurb: "The tools I think in.",
        color: "bg-accent-secondary",
        skills: ["Python", "TypeScript", "JavaScript", "C++", "Java"],
    },
    {
        title: "Cybersecurity & Networking",
        blurb: "Understanding how networks break, and how to defend them.",
        color: "bg-accent-bright",
        skills: [
            "Network Traffic Analysis (IDS)",
            "Kali Linux",
            "TryHackMe & HackTheBox Labs",
            "Cisco Networking Fundamentals",
        ],
    },
];

const ease = [0.22, 1, 0.36, 1] as const;
const spring = { type: "spring", stiffness: 300, damping: 20 } as const;

// variants: named animation states, defined once and reused
const cardVariants: Variants = {
    hidden: { opacity: 0, y: 32 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease,
            delayChildren: 0.2,
            staggerChildren: 0.05,
        },
    },
};

const pillVariants: Variants = {
    hidden: {opacity: 0, y: 12, scale: 0.9 },
    show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.4, ease },
    },
};

export default function Skills() {
    return (
        <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, ease }}
            >
                <p className="text-sm font-medium uppercase tracking-widest text-accent-bright">What I work with</p>
                <h2 className="mt-2 font-heading text-4xl font-semibold sm:text-5xl">Skills</h2>
            </motion.div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
                {categories.map((category, index) => (
                    <motion.article
                        key={category.title}
                        variants={cardVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-80px" }}
                        whileHover={{ y: -6, transition: spring }}
                        className="group relative overflow-hidden rounded-2xl border border-foreground/10 bg-surface p-6 transition-[border-color,box-shadow] duration-300 hover:border-accent-bright/40 hover:shadow-2xl hover:shadow-accent/10 sm:p-8"
                    >
                        {/*  Ambient corner glow  */}
                        <div
                            aria-hidden
                            className={`pointer-events-none absolute -right-12 -top-12 size-44 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30 ${category.color}`}
                        />

                        <div className="relative">
                            <div className="flex items-center justify-between">
                                <span className="font-heading text-sm text-accent-secondary">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <span aria-hidden className={`size-2 rounded-full ${category.color}`} />
                            </div>

                            <h3 className="mt-4 font-heading text-2xl font-semibold">
                                {category.title}
                            </h3>
                            <p className="mt-2 text-foreground/70">{category.blurb}</p>

                            <ul className="mt-6 flex flex-wrap gap-2">
                                {category.skills.map((skill) => (
                                    <motion.li
                                        key={skill}
                                        variants={pillVariants}
                                        whileHover={{ y: -3, scale: 1.06, transition: spring }}
                                        className="cursor-default rounded-full border border-foreground/10 bg-background/60 px-4 py-2 text-sm text-foreground/80 transition-colors hover:border-accent-bright/50 hover:bg-accent/15 hover:text-foreground"
                                    >
                                        {skill}
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    </motion.article>
                ))}
            </div>
        </section>
    );
}
