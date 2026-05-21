"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ArrowUpRight,
  Users,
  Brain,
  BarChart3,
  MessageCircle,
  Search,
  FileText,
} from "lucide-react";

const projects = [
  {
    id: 1,
    title: "International Student Cross-cultural Adaptation Research",
    problem:
      "Lack of structured understanding of how social anxiety affects cross-cultural adaptation in educational environments.",
    methodology:
      "Mixed-methods: 14-country survey, 146-minute depth interviews, three-dimensional indicator modeling.",
    tools: ["SPSS", "Python", "Qualitative Coding", "Regression Analysis"],
    findings:
      "Social anxiety significantly mediates cross-cultural adaptation; three key intervention points identified.",
    impact:
      "University-level project approval; 3 actionable intervention recommendations adopted.",
    icon: Users,
    tags: ["600+ samples", "Interpretable ML", "User Research"],
    color: "navy",
  },
  {
    id: 2,
    title: "Xiaohongshu Sentiment Analysis Project",
    problem:
      "Youth consumer behavior and product strategy insights buried in unstructured social media text data.",
    methodology:
      "Python crawler → jieba tokenization → custom stop-word filtering → sentiment polarity analysis → LDA topic modeling.",
    tools: ["Python", "jieba", "LDA", "Regex", "NLP"],
    findings:
      "Extracted core user concerns and sentiment biases across topics; identified product strategy gaps.",
    impact:
      "Structured unstructured data into actionable business insights for product teams.",
    icon: MessageCircle,
    tags: ["Python Crawler", "Sentiment Analysis", "LDA Modeling"],
    color: "emerald",
  },
  {
    id: 3,
    title: "Part-time Job Satisfaction Statistical Modeling",
    problem:
      "Limited empirical understanding of factors driving college student part-time job satisfaction.",
    methodology:
      "Literature review → questionnaire design → pilot study (669 responses) → data cleaning → statistical inference → hypothesis testing.",
    tools: ["SPSS", "Python", "Survey Design", "Regression"],
    findings:
      "Key satisfaction drivers identified and validated; predictive model built with statistical significance.",
    impact:
      "Provincial First Prize, National Statistical Modeling Competition.",
    icon: BarChart3,
    tags: ["Survey Analysis", "Statistical Inference", "Regression"],
    color: "amber",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="py-24 md:py-32 bg-neutral-50" ref={ref}>
      <div className="section-padding max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-navy-600 mb-4 block">
            Featured Projects
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
            Case studies in data & strategy
          </h2>
          <p className="text-neutral-500 max-w-2xl">
            Each project follows a structured consulting framework: Background →
            Problem → Methodology → Analysis → Findings → Insight →
            Recommendation.
          </p>
        </motion.div>

        <div className="grid gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group bg-white rounded-xl border border-neutral-200 overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="p-8 md:p-10">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-neutral-100 rounded-lg group-hover:bg-navy-50 transition-colors">
                      <project.icon className="w-6 h-6 text-neutral-700 group-hover:text-navy-600 transition-colors" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-neutral-900 group-hover:text-navy-700 transition-colors">
                        {project.title}
                      </h3>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 text-[11px] font-medium bg-neutral-100 text-neutral-600 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-neutral-400 group-hover:text-navy-600 transition-colors" />
                </div>

                <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                      Problem Statement
                    </h4>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {project.problem}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                      Methodology
                    </h4>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {project.methodology}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                      Key Findings
                    </h4>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {project.findings}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                      Business Impact
                    </h4>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {project.impact}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-neutral-100">
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 text-xs font-medium text-navy-700 bg-navy-50 rounded-full"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
