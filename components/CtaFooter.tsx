"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const FORM_ACTION = "https://docs.google.com/forms/d/e/1FAIpQLScZrMaG0C1gBR-eoqSv4kFNWSVhtgHDDOfTEBJ1cPhTyTDnMA/formResponse";

const inputClass = "w-full bg-[#111] border border-[#2A2A2A] focus:border-[#FF6A00]/50 outline-none px-4 py-3.5 text-sm text-[#CFC3B8] placeholder-[#CFC3B8]/25 font-inter transition-colors duration-200";
const labelClass = "block font-inter text-[10px] uppercase tracking-[0.2em] text-[#CFC3B8]/35 mb-2";

export default function CtaFooter() {
  const [fields, setFields] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const set = (k: keyof typeof fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFields(f => ({ ...f, [k]: e.target.value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const body = new FormData();
    body.append("entry.1718364980", fields.name);
    body.append("entry.1874611457", fields.email);
    body.append("entry.1418373631", fields.subject);
    body.append("entry.1118492339", fields.message);
    try {
      await fetch(FORM_ACTION, { method: "POST", body, mode: "no-cors" });
    } catch {}
    setLoading(false);
    setSubmitted(true);
  }

  return (
    <>
      {/* SECTION 10 — CTA + CONTACT FORM */}
      <section id="contact" className="bg-[#0A0A0A] px-6 py-[120px] relative overflow-hidden">
        {/* Subtle orange glow */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 600px 300px at 50% 30%, rgba(255,106,0,0.07), transparent)' }} />

        <div className="max-w-[1200px] mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid md:grid-cols-2 gap-16 items-start"
          >
            {/* Left — heading */}
            <div>
              <p className="font-inter text-[10px] uppercase tracking-[0.3em] text-[#FF6A00]/60 mb-6">Free Audit</p>
              <h2 className="font-georgia text-[clamp(2rem,5vw,3.5rem)] font-normal text-[#CFC3B8] leading-[1.1] mb-6">
                If the ROAS isn&apos;t there,<br />
                <span className="text-[#FF6A00]">we already know why.</span>
              </h2>
              <p className="font-inter text-[#CFC3B8]/40 text-sm leading-relaxed mb-10">
                Let&apos;s find out what&apos;s possible for your brand. Book a free 30-minute audit — plan in your inbox in 48 hours.
              </p>
              <div className="flex flex-col gap-3">
                {['info@enhanccee.com', 'India · International', 'Meta Certified Partner'].map((pill) => (
                  <span key={pill} className="font-inter text-xs text-[#CFC3B8]/40 border border-[#2A2A2A] px-5 py-2.5 tracking-wide w-fit">
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            {/* Right — form */}
            <div className="border border-[#2A2A2A] p-8 bg-[#0d0d0d]">
              {submitted ? (
                <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
                  <div className="w-14 h-14 border border-[#FF6A00]/30 flex items-center justify-center text-[#FF6A00] text-2xl">✓</div>
                  <p className="font-georgia text-[#CFC3B8] text-lg">Message Sent</p>
                  <p className="font-inter text-[#CFC3B8]/40 text-sm">We&apos;ll get back to you within 48 hours.</p>
                  <button
                    onClick={() => { setSubmitted(false); setFields({ name: "", email: "", subject: "", message: "" }); }}
                    className="mt-4 font-inter text-[10px] uppercase tracking-[0.2em] text-[#CFC3B8]/30 hover:text-[#FF6A00]/60 transition-colors"
                  >
                    Send another →
                  </button>
                </div>
              ) : (
                <>
                  <p className="font-inter text-[10px] uppercase tracking-[0.3em] text-[#CFC3B8]/30 mb-8 text-center">Start the conversation</p>
                  <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                    <div>
                      <label className={labelClass}>Name</label>
                      <input type="text" required value={fields.name} onChange={set("name")} placeholder="Your name" className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Email Address</label>
                      <input type="email" required value={fields.email} onChange={set("email")} placeholder="you@company.com" className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Subject</label>
                      <input type="text" required value={fields.subject} onChange={set("subject")} placeholder="Meta Ads Audit" className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Message</label>
                      <textarea rows={4} required value={fields.message} onChange={set("message")} placeholder="Tell us about your brand and current ad spend..." className={`${inputClass} resize-none`} />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 bg-[#FF6A00] hover:bg-[#CC5500] text-[#0A0A0A] font-inter text-sm font-bold uppercase tracking-[0.2em] transition-all duration-200 disabled:opacity-50 mt-1"
                    >
                      {loading ? "Sending..." : "Book Free Audit →"}
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0A0A0A] border-t border-[#FF6A00]/10 px-6 py-8">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <nav className="flex items-center gap-6">
            {['Services', 'Work', 'Process', 'Contact'].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="font-inter text-xs text-[#CFC3B8]/30 hover:text-[#CFC3B8]/60 uppercase tracking-widest transition-colors duration-200">
                {link}
              </a>
            ))}
          </nav>
          <p className="font-inter text-xs text-[#CFC3B8]/20">
            © 2025 Enhanccee. All rights reserved. · <span className="text-[#CFC3B8]/40">Built for performance.</span>
          </p>
        </div>
      </footer>
    </>
  );
}
