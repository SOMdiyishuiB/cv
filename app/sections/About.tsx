"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Target, Users, LineChart } from "lucide-react";

const interests = [
  { icon: LineChart, label: "Business Analytics" },
  { icon: Target, label: "Strategy" },
  { icon: Users, label: "User Research" },
  { icon: LineChart, label: "Data Analysis" },
  { icon: Users, label: "Cross-cultural Research" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 bg-white" ref={ref}>
      <div className="section-padding max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-navy-600 mb-4 block">
            About
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-8">
            Structured thinking, data-driven insights
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-navy-50 rounded-lg">
                <GraduationCap className="w-5 h-5 text-navy-600" />
              </div>
              <div>
                <h3 className="font-semibold text-neutral-900 mb-1">
                  Harbin Institute of Technology
                </h3>
                <p className="text-sm text-neutral-500">
                  Information Management and Information Systems
                </p>
                <p className="text-sm text-neutral-400 mt-1">
                  GPA: 83.306 / Rank: 74/178
                </p>
              </div>
            </div>

            <p className="text-neutral-600 leading-relaxed">
              Specialized in bridging quantitative research with business
              strategy. Experienced in statistical modeling, machine learning
              interpretation, and cross-cultural user research. Multiple
              provincial and national competition awards in statistical modeling,
              mathematical modeling, and research presentations.
            </p>

            <div className="flex flex-wrap gap-2">
              {["Honors Student Cadre", "Outstanding League Cadre"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium bg-neutral-100 text-neutral-600 rounded-full"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-sm font-semibold text-neutral-900 mb-4 uppercase tracking-wider">
              Research Interests
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {interests.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-4 bg-neutral-50 rounded-lg border border-neutral-100"
                >
                  <item.icon className="w-4 h-4 text-navy-600" />
                  <span className="text-sm font-medium text-neutral-700">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-navy-50 rounded-lg border border-navy-100">
              <p className="text-sm text-navy-800 font-medium mb-2">
                Target Roles
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Consulting",
                  "Business Analytics",
                  "Data Analysis",
                  "Strategy",
                  "Product Operations",
                ].map((role) => (
                  <span
                    key={role}
                    className="px-2 py-1 text-xs bg-white text-navy-700 rounded border border-navy-200"
                  >
                    {role}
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
