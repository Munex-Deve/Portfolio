import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Dribbble, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-surface-lowest w-full py-24 border-t border-outline-variant/10 flex flex-col items-center px-6 md:px-12 overflow-hidden">
      <div className="w-full max-w-screen-2xl flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
        <div className="space-y-4">
          <p className="font-mono text-xs text-outline uppercase tracking-[0.3em]">Ready to start?</p>
          <a
            href="mailto:hello@studio-noir.com"
            className="text-4xl md:text-6xl font-sans font-black tracking-tighter hover:text-primary transition-colors uppercase"
          >
            hello@studio-noir.com
          </a>
        </div>

        <div className="flex gap-8">
          <a href="#" className="font-mono text-outline hover:text-primary transition-all uppercase tracking-widest text-sm">
            Instagram
          </a>
          <a href="#" className="font-mono text-outline hover:text-primary transition-all uppercase tracking-widest text-sm">
            Dribbble
          </a>
          <a href="#" className="font-mono text-outline hover:text-primary transition-all uppercase tracking-widest text-sm">
            LinkedIn
          </a>
        </div>
      </div>

      <div className="w-full select-none overflow-hidden py-12">
        <h2 className="text-[15vw] font-mono font-black leading-none opacity-5 hover:opacity-100 hover:text-primary uppercase transition-all duration-700 whitespace-nowrap text-center">
          STUDIO NOIR.
        </h2>
      </div>

      <div className="w-full max-w-screen-2xl mt-12 pt-12 border-t border-outline-variant/5 flex flex-col md:flex-row justify-between gap-6">
        <p className="font-mono text-[10px] text-outline/50 uppercase tracking-widest">
          © 2024 STUDIO NOIR. ALL RIGHTS RESERVED.
        </p>
        <p className="font-mono text-[10px] text-outline/50 uppercase tracking-widest">
          BUILT IN THE SHADOWS
        </p>
      </div>
    </footer>
  );
}
