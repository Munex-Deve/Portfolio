import React, { useState } from "react";
import { motion } from "motion/react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <div className="w-full">
      <div className="flex items-center gap-4 mb-12">
        <div className="w-8 h-8 rounded-full border border-primary flex items-center justify-center text-primary">
          <span className="text-xs">@</span>
        </div>
        <span className="font-mono text-sm uppercase tracking-widest text-on-surface-variant">Direct Inquiry</span>
      </div>

      {status === "success" ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-surface-low border border-primary/20 p-12 text-center space-y-6"
        >
          <CheckCircle2 className="mx-auto text-primary" size={48} />
          <h3 className="text-3xl font-black uppercase tracking-tighter">Message Sent</h3>
          <p className="text-on-surface-variant">Thank you for reaching out. We will ignite the void together soon.</p>
          <button
            onClick={() => setStatus("idle")}
            className="text-primary font-mono text-xs uppercase tracking-widest border-b border-primary pb-1"
          >
            Send another message
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-12">
          <div className="group relative">
            <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-outline mb-2 group-focus-within:text-primary transition-colors">
              Client Identity
            </label>
            <input
              required
              type="text"
              placeholder="YOUR NAME"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary text-on-surface placeholder:text-neutral-800 transition-all font-sans font-bold uppercase tracking-tighter text-2xl"
            />
          </div>

          <div className="group relative">
            <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-outline mb-2 group-focus-within:text-primary transition-colors">
              Electronic Mail
            </label>
            <input
              required
              type="email"
              placeholder="EMAIL@ADDRESS.COM"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary text-on-surface placeholder:text-neutral-800 transition-all font-sans font-bold uppercase tracking-tighter text-2xl"
            />
          </div>

          <div className="group relative">
            <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-outline mb-2 group-focus-within:text-primary transition-colors">
              The Objective
            </label>
            <textarea
              required
              rows={3}
              placeholder="TELL US ABOUT THE PROJECT"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary text-on-surface placeholder:text-neutral-800 transition-all font-sans font-bold uppercase tracking-tighter text-xl resize-none"
            />
          </div>

          {status === "error" && (
            <div className="flex items-center gap-2 text-red-400 font-mono text-xs uppercase">
              <AlertCircle size={14} />
              <span>Failed to send. Please try again.</span>
            </div>
          )}

          <button
            disabled={status === "loading"}
            type="submit"
            className="w-full py-6 bg-primary text-on-primary font-sans font-black uppercase tracking-tighter text-2xl hover:bg-on-surface hover:text-surface transition-all duration-500 flex justify-between items-center px-8 disabled:opacity-50"
          >
            <span>{status === "loading" ? "SENDING..." : "SEND INQUIRY"}</span>
            <Send size={24} />
          </button>
        </form>
      )}
    </div>
  );
}
