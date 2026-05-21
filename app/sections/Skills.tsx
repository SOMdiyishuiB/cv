"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Database,
  Search,
  BarChart3,
  MessageSquare,
  Code2,
  LineChart,
  FileSpreadsheet,
  Brain,
  Presentation,
  Globe,
  FlaskConical,
  PenTool,
} from "lucide-react";

const skillCategories = [
  {
    title: "Data Analysis",
    icon: Database,
    skills: [
      { name: "Python", level: 90, icon: Code2 },
      { name: "SQL", level: 80, icon: Database },
      { name: "R", level: 75, icon: LineChart },
      { name: "SPSS", level: 85, icon: FileSpreadsheet },
      { name: "Tableau", level: 82, icon: BarChart3 },
    ],
  },
  {
    title: "Research",
    icon: FlaskConical,
    skills: [
      { name: "Regression Analysis", level: 92, icon: LineChart },
      { name: "Survey Design", level: 88, icon: PenTool },
      { name: "Text Mining", level: 85, icon: Search },
      { name: "Statistical Inference", level: 90, icon: Brain },
      { name: "User Research", level: 87, icon: MessageSquare },
    ],
  },
  {
    title: "Visualization",
    icon: BarChart3,
    skills: [
      { name: "Tableau", level: 82, icon: BarChart3 },
      { name: "Power BI", level: 70, icon: BarChart3 },
      { name: "Recharts / D3", level: 78, icon: LineChart },
      { name: "Excel (VLOOKUP+)", level: 90, icon: FileSpreadsheet },
    ],
  },
  {
    title: "Soft Skills",
    icon: MessageSquare,
    skills: [
      { name: "Structured Thinking", level: 93, icon: Brain },
      { name: "Presentation", level: 88, icon: Presentation },
      { name: "Strategic Analysis", level: 85, icon: LineChart },
      { name: "Cross-cultural Communication", level: 90, icon: Globe },
    ],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="py-24 md:py-32 bg-neutral-50" ref={ref}>
      <div className="section-padding max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-navy-600 mb-4 block">
            Skills
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
            Technical & analytical capabilities
          </h2>
          <p className="text-neutral-500 max-w-2xl">
            Proficient across the full research and analytics stack — from data
            collection and statistical modeling to insight visualization and
            strategic communication.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="bg-white rounded-xl border border-neutral-200 p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-navy-50 rounded-lg">
                  <category.icon className="w-5 h-5 text-navy-600" />
                </div>
                <h3 className="text-lg font-bold text-neutral-900">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-5">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <skill.icon className="w-3.5 h-3.5 text-neutral-400" />
                        <span className="text-sm font-medium text-neutral-700">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-xs text-neutral-400 font-mono">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{
                          duration: 0.8,
                          delay: catIndex * 0.1 + 0.3,
                          ease: "easeOut",
                        }}
                        className="h-full bg-navy-600 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
