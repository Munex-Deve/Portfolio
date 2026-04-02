import React from "react";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 w-full max-w-screen-2xl mx-auto mesh-gradient overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col space-y-8 md:space-y-12"
      >
        <div className="flex items-center space-x-4">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-outline">Digital Architecturalism</span>
          <div className="h-px w-12 bg-outline-variant opacity-40" />
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">EST. 2024</span>
        </div>

        <h1 className="w-full md:w-[90%] font-sans font-black text-[12vw] md:text-[8vw] leading-[0.85] tracking-tighter uppercase text-on-surface">
          Defining the <span className="text-primary">Void</span> <br />
          through <span className="italic font-light opacity-80">Cinematic</span> <br />
          precision
        </h1>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mt-8">
          <p className="max-w-xl text-lg md:text-xl text-on-surface-variant font-light leading-relaxed">
            A multidisciplinary design practice operating at the intersection of high-fashion editorial and technical brutality. We craft digital experiences that don't just exist—they command presence.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative group bg-surface-lowest border border-primary text-primary px-12 py-6 font-sans font-black uppercase tracking-widest text-lg transition-all hover:bg-primary hover:text-on-primary overflow-hidden"
          >
            <span className="relative z-10">Begin Exploration</span>
            <motion.div
              className="absolute inset-0 bg-primary"
              initial={{ x: "-100%" }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            />
          </motion.button>
        </div>
      </motion.div>

      {/* Decorative background element */}
      <motion.div
        className="absolute -right-20 top-1/4 w-[60vw] h-[60vw] border border-outline-variant/10 rounded-full pointer-events-none"
        animate={{
          rotate: 360,
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </section>
  );
}
