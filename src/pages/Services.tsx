import React from "react";
import { motion } from "motion/react";
import { Layout, Code, Video, Zap } from "lucide-react";

const services = [
  {
    title: "UI Architecture",
    description: "Engineering modular design systems that bridge the gap between creative vision and technical execution.",
    icon: Layout,
    tags: ["Design Systems", "Atomic Logic", "Component Dev"],
  },
  {
    title: "Frontend Engineering",
    description: "High-performance web applications built with React, Next.js, and cutting-edge motion libraries.",
    icon: Code,
    tags: ["React", "Tailwind CSS", "GSAP"],
  },
  {
    title: "Visual Narrative",
    description: "Editorial-grade digital storytelling through high-contrast aesthetics and cinematic motion.",
    icon: Video,
    tags: ["Motion Design", "Cinematography", "3D Web"],
  },
  {
    title: "Product Strategy",
    description: "From conceptual void to market-ready product. Identifying technical bottlenecks and engineering solutions.",
    icon: Zap,
    tags: ["UX Audit", "Rapid Prototyping", "Strategy"],
  },
];

export default function Services() {
  return (
    <main className="pt-32">
      <section className="px-6 md:px-12 w-full max-w-screen-2xl mx-auto py-24">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-24">
          <div className="max-w-4xl">
            <span className="font-mono text-primary uppercase tracking-[0.3em] text-sm mb-4 block">Capabilities // 02</span>
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.85] uppercase">
              System
              <br />
              <span className="text-outline-variant opacity-40">Architect</span>
            </h1>
          </div>
          <div className="font-mono text-sm text-on-surface-variant max-w-xs text-right">
            <p>[ DEPLOYING HIGH-FIDELITY DIGITAL INTERFACES WITH CINEMATIC PRECISION ]</p>
            <p className="mt-2 text-primary">STATUS: ACTIVE_NODE</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-surface-low p-12 border border-outline-variant/20 hover:border-primary transition-all group"
            >
              <service.icon className="text-primary mb-8" size={40} />
              <h3 className="text-3xl font-black uppercase tracking-tighter mb-6">{service.title}</h3>
              <p className="text-on-surface-variant text-lg mb-12 leading-relaxed">{service.description}</p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-surface-lowest border border-outline-variant/20 font-mono text-[10px] uppercase tracking-widest text-outline"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="border-y border-outline-variant/20 py-4 overflow-hidden bg-surface-lowest">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-24 whitespace-nowrap font-mono text-xs text-on-surface-variant opacity-50 uppercase tracking-[0.5em]"
        >
          {[...Array(10)].map((_, i) => (
            <span key={i}>:: NODE_01_ACTIVE :: SYSTEM_STABLE :: 60FPS_RENDER :: LATENCY_LOW ::</span>
          ))}
        </motion.div>
      </section>
    </main>
  );
}
