"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Download, FileText, Award, Briefcase, GraduationCap } from "lucide-react";

const internships = [
  "Consulting",
  "Business Analytics",
  "Strategy",
  "Product Operations",
  "Data Analysis",
];

const awards = [
  {
    title: "National Statistical Modeling Competition",
    level: "Provincial First Prize",
    year: "2025",
  },
  {
    title: "CUMCM (Gaojiao Cup) Mathematical Modeling",
    level: "Provincial First Prize",
    year: "2025",
  },
  {
    title: "Challenge Cup Academic Competition",
    level: "University Level",
    year: "2025",
  },
  {
    title: "5-Minute Research English Speech Contest",
    level: "National First Prize",
    year: "2025",
  },
];

export default function Resume() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="resume" className="py-24 md:py-32 bg-white" ref={ref}>
      <div className="section-padding max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-navy-600 mb-4 block">
            Resume
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
            Credentials & experience
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Resume card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="bg-neutral-900 text-white rounded-xl p-8 sticky top-24">
              <div className="p-4 bg-white/10 rounded-lg w-fit mb-6">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Download Resume</h3>
              <p className="text-sm text-neutral-400 mb-6">
                PDF format, updated May 2026
              </p>
              <button className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-white text-neutral-900 text-sm font-medium rounded-lg hover:bg-neutral-100 transition-colors">
                <Download className="w-4 h-4" />
                Download PDF
              </button>

              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-3">
                  Target Internships
                </p>
                <div className="flex flex-wrap gap-2">
                  {internships.map((role) => (
                    <span
                      key={role}
                      className="px-3 py-1 text-xs bg-white/10 text-neutral-300 rounded-full"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Awards & Education */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Education */}
            <div className="bg-neutral-50 rounded-xl border border-neutral-200 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-navy-50 rounded-lg">
                  <GraduationCap className="w-5 h-5 text-navy-600" />
                </div>
                <h3 className="text-lg font-bold text-neutral-900">
                  Education
                </h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-neutral-900">
                      Harbin Institute of Technology
                    </p>
                    <p className="text-sm text-neutral-500">
                      B.E. in Information Management and Information Systems
                    </p>
                    <p className="text-sm text-neutral-400 mt-1">
                      Operations Research, Management Statistics, Human Factors
                      Engineering, AI, Information Systems Analysis & Design,
                      Data Structures & Algorithms
                    </p>
                  </div>
                  <span className="text-xs text-neutral-400 whitespace-nowrap">
                    2024 — Present
                  </span>
                </div>
              </div>
            </div>

            {/* Awards */}
            <div className="bg-neutral-50 rounded-xl border border-neutral-200 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-navy-50 rounded-lg">
                  <Award className="w-5 h-5 text-navy-600" />
                </div>
                <h3 className="text-lg font-bold text-neutral-900">
                  Awards & Honors
                </h3>
              </div>
              <div className="space-y-4">
                {awards.map((award, i) => (
                  <div
                    key={i}
                    className="flex items-start justify-between py-3 border-b border-neutral-200 last:border-0"
                  >
                    <div>
                      <p className="font-medium text-neutral-900 text-sm">
                        {award.title}
                      </p>
                      <p className="text-xs text-navy-600 mt-0.5">
                        {award.level}
                      </p>
                    </div>
                    <span className="text-xs text-neutral-400">
                      {award.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Honors */}
            <div className="bg-neutral-50 rounded-xl border border-neutral-200 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-navy-50 rounded-lg">
                  <Briefcase className="w-5 h-5 text-navy-600" />
                </div>
                <h3 className="text-lg font-bold text-neutral-900">Honors</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  "Outstanding Student Cadre (University Level)",
                  "Outstanding League Cadre (School Level)",
                ].map((h) => (
                  <span
                    key={h}
                    className="px-3 py-1.5 text-sm bg-white text-neutral-700 rounded-lg border border-neutral-200"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
