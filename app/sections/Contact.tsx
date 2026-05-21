"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Github, Linkedin, MessageCircle, Copy, Check } from "lucide-react";
import { useState } from "react";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "Mayounan23@163.com",
    href: "mailto:Mayounan23@163.com",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/nan",
    href: "https://github.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/nan",
    href: "https://linkedin.com",
  },
  {
    icon: MessageCircle,
    label: "WeChat",
    value: "SN-030026",
    href: null,
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-neutral-900 text-white" ref={ref}>
      <div className="section-padding max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-neutral-400 mb-4 block">
            Contact
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let&apos;s connect
          </h2>
          <p className="text-neutral-400 max-w-lg mx-auto mb-12">
            Open to internship opportunities in consulting, business analytics,
            strategy, and product operations.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto"
        >
          {contacts.map((contact) => (
            <div
              key={contact.label}
              className="flex items-center gap-4 p-5 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
            >
              <contact.icon className="w-5 h-5 text-neutral-400" />
              <div className="text-left flex-1 min-w-0">
                <p className="text-xs text-neutral-500 uppercase tracking-wider">
                  {contact.label}
                </p>
                <p className="text-sm font-medium text-neutral-200 truncate">
                  {contact.value}
                </p>
              </div>
              {contact.href ? (
                <a
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <Mail className="w-4 h-4 text-neutral-400" />
                </a>
              ) : (
                <button
                  onClick={() => handleCopy(contact.value)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  title="Copy"
                >
                  {copied === contact.value ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4 text-neutral-400" />
                  )}
                </button>
              )}
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 pt-8 border-t border-white/10"
        >
          <p className="text-sm text-neutral-500">
            Harbin Institute of Technology &middot; Information Management and
            Information Systems
          </p>
          <p className="text-xs text-neutral-600 mt-1">
            +86 153-9352-5131
          </p>
        </motion.div>
      </div>
    </section>
  );
}
