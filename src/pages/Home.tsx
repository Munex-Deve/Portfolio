import React from "react";
import Hero from "@/src/components/Hero";
import ProjectCard from "@/src/components/ProjectCard";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

const projects = [
  {
    id: "01",
    title: "Obsidian Peaks",
    category: "Editorial",
    image: "https://picsum.photos/seed/obsidian/1200/800",
    large: true,
  },
  {
    id: "02",
    title: "Cyber Nexus",
    category: "Technical",
    image: "https://picsum.photos/seed/cyber/800/800",
    large: false,
  },
  {
    id: "03",
    title: "Silent Void",
    category: "Branding",
    image: "https://picsum.photos/seed/void/800/800",
    large: false,
  },
];

export default function Home() {
  return (
    <main>
      <Hero />

      <section className="px-6 md:px-12 w-full max-w-screen-2xl mx-auto py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              id={project.id}
              title={project.title}
              category={project.category}
              image={project.image}
              large={project.large}
            />
          ))}

          <div className="md:col-span-4 bg-surface-low p-10 flex flex-col justify-between border border-outline-variant/20">
            <div className="font-mono text-4xl text-primary opacity-20">01</div>
            <div>
              <h4 className="font-sans font-bold text-xl uppercase mb-4 tracking-tight">Core Philosophies</h4>
              <ul className="space-y-3 font-mono text-sm text-on-surface-variant uppercase tracking-widest">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-primary" /> Absolute Contrast
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-primary" /> Typographic Dominance
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-primary" /> Structural Integrity
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-12 w-full max-w-screen-2xl mx-auto py-24 border-t border-outline-variant/10">
        <div className="flex flex-col items-center text-center space-y-8">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-7xl font-black uppercase tracking-tighter"
          >
            Start a New <span className="text-primary">Chapter</span>
          </motion.h2>
          <Link
            to="/contact"
            className="font-mono text-on-surface border-b-2 border-primary pb-2 hover:text-primary transition-colors duration-300 uppercase tracking-widest"
          >
            Let's Collaborate
          </Link>
        </div>
      </section>
    </main>
  );
}
