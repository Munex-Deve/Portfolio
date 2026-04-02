import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  id: string;
  title: string;
  category: string;
  image: string;
  large?: boolean;
  key?: string;
}

export default function ProjectCard({ id, title, category, image, large }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`relative overflow-hidden border border-outline-variant/20 group ${
        large ? "md:col-span-8 md:row-span-2" : "md:col-span-4"
      }`}
    >
      <div className="aspect-[16/9] md:aspect-auto md:h-full overflow-hidden">
        <motion.img
          src={image}
          alt={title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-700"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-surface-lowest to-transparent opacity-80" />

      <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
        <span className="font-mono text-[10px] md:text-xs text-primary mb-2 block tracking-widest uppercase">
          {id} / {category}
        </span>
        <h3 className="text-2xl md:text-4xl font-black font-sans uppercase tracking-tighter">
          {title}
        </h3>
      </div>

      <div className="absolute top-6 right-6 md:top-10 md:right-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-12 h-12 rounded-full border border-primary flex items-center justify-center text-primary">
          <ArrowUpRight size={20} />
        </div>
      </div>
    </motion.div>
  );
}
