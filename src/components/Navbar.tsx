import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { cn } from "@/src/lib/utils";

const navLinks = [
  { name: "Works", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/40 backdrop-blur-md border-b border-outline-variant/10">
      <div className="flex justify-between items-center px-6 md:px-12 py-6 w-full max-w-screen-2xl mx-auto">
        <Link to="/" className="text-2xl font-black tracking-tighter text-on-surface uppercase font-sans">
          STUDIO_NOIR
        </Link>

        <div className="hidden md:flex space-x-12">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "relative text-sm font-bold uppercase tracking-widest transition-colors duration-300",
                  isActive ? "text-primary" : "text-on-surface-variant hover:text-on-surface"
                )}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="nav-dot"
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </div>

        <Link
          to="/contact"
          className="bg-primary text-on-primary px-6 py-2 font-bold uppercase tracking-widest text-xs hover:brightness-110 transition-all"
        >
          Hire Me
        </Link>
      </div>
    </nav>
  );
}
