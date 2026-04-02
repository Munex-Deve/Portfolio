import React from "react";
import ContactForm from "@/src/components/ContactForm";
import { motion } from "motion/react";
import { MapPin, Clock, Globe } from "lucide-react";

export default function Contact() {
  return (
    <main className="pt-32 min-h-screen">
      <section className="px-6 md:px-12 w-full max-w-screen-2xl mx-auto py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
          <div className="lg:col-span-7 space-y-12">
            <motion.h1
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-6xl md:text-[8rem] font-black leading-[0.85] tracking-tighter uppercase"
            >
              Let's <span className="text-primary">Ignite</span>
              <br />
              The Void.
            </motion.h1>
            <p className="font-mono text-on-surface-variant uppercase tracking-widest max-w-md">
              Currently accepting select commissions for 2024. Reach out to discuss high-end editorial and digital
              experiences.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12">
              <div className="p-8 border border-outline-variant/20 space-y-4">
                <MapPin className="text-primary" size={20} />
                <h3 className="font-sans font-bold uppercase tracking-tight">Location</h3>
                <p className="font-mono text-sm text-on-surface-variant">Berlin / Remote</p>
              </div>
              <div className="p-8 border border-outline-variant/20 space-y-4">
                <Clock className="text-primary" size={20} />
                <h3 className="font-sans font-bold uppercase tracking-tight">Timezone</h3>
                <p className="font-mono text-sm text-on-surface-variant">UTC +1 CEST</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="h-[50vh] relative grayscale hover:grayscale-0 transition-all duration-1000 overflow-hidden">
        <img
          src="https://picsum.photos/seed/hq/1920/1080"
          alt="Studio HQ"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
        <div className="absolute bottom-12 left-12 flex items-center gap-4">
          <div className="w-12 h-[1px] bg-primary" />
          <span className="font-mono text-sm uppercase tracking-widest">Global Operations HQ</span>
        </div>
      </section>
    </main>
  );
}
