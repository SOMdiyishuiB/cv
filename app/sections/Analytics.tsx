"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import { TrendingUp, Users, Award, Target } from "lucide-react";

const kpiData = [
  { label: "Competitions", value: "4+", change: "+2 this year", icon: Award },
  { label: "Research Samples", value: "669", change: "Primary data", icon: Users },
  { label: "Projects", value: "5+", change: "Active", icon: Target },
  { label: "Publications", value: "2", change: "In progress", icon: TrendingUp },
];

const skillRadar = [
  { subject: "Statistics", A: 90, fullMark: 100 },
  { subject: "Python", A: 85, fullMark: 100 },
  { subject: "SQL", A: 80, fullMark: 100 },
  { subject: "Visualization", A: 88, fullMark: 100 },
  { subject: "Research", A: 92, fullMark: 100 },
  { subject: "Modeling", A: 86, fullMark: 100 },
];

const competitionData = [
  { name: "Statistical Modeling", score: 95, year: "2025" },
  { name: "Math Modeling", score: 90, year: "2025" },
  { name: "Challenge Cup", score: 85, year: "2025" },
  { name: "English Speech", score: 98, year: "2025" },
];

const projectTypes = [
  { name: "Quantitative", value: 45, color: "#1e3a5f" },
  { name: "Qualitative", value: 25, color: "#3d5a80" },
  { name: "Mixed Methods", value: 30, color: "#98c1d9" },
];

const trendData = [
  { month: "Jan", projects: 1, skills: 3 },
  { month: "Mar", projects: 2, skills: 5 },
  { month: "May", projects: 3, skills: 7 },
  { month: "Jul", projects: 4, skills: 9 },
  { month: "Sep", projects: 5, skills: 11 },
  { month: "Nov", projects: 5, skills: 12 },
];

export default function Analytics() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="analytics" className="py-24 md:py-32 bg-white" ref={ref}>
      <div className="section-padding max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-navy-600 mb-4 block">
            Analytics Dashboard
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
            Performance at a glance
          </h2>
          <p className="text-neutral-500 max-w-2xl">
            Interactive overview of research output, skill development, and
            competition performance.
          </p>
        </motion.div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {kpiData.map((kpi, i) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="p-6 bg-neutral-50 rounded-xl border border-neutral-200"
            >
              <div className="flex items-center justify-between mb-4">
                <kpi.icon className="w-5 h-5 text-navy-600" />
                <span className="text-[10px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  {kpi.change}
                </span>
              </div>
              <div className="text-2xl md:text-3xl font-bold text-neutral-900">
                {kpi.value}
              </div>
              <div className="text-xs text-neutral-500 mt-1">{kpi.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Charts grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Radar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-6 bg-neutral-50 rounded-xl border border-neutral-200"
          >
            <h3 className="text-sm font-semibold text-neutral-900 mb-6">
              Skill Competency Matrix
            </h3>
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={skillRadar}>
                <PolarGrid stroke="#e5e5e5" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fontSize: 11, fill: "#737373" }}
                />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 100]}
                  tick={{ fontSize: 10, fill: "#a3a3a3" }}
                />
                <Radar
                  name="Skills"
                  dataKey="A"
                  stroke="#1e3a5f"
                  fill="#1e3a5f"
                  fillOpacity={0.15}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Competition Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-6 bg-neutral-50 rounded-xl border border-neutral-200"
          >
            <h3 className="text-sm font-semibold text-neutral-900 mb-6">
              Competition Performance Score
            </h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={competitionData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                <YAxis
                  dataKey="name"
                  type="category"
                  tick={{ fontSize: 11, fill: "#525252" }}
                  width={100}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 8,
                    border: "1px solid #e5e5e5",
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="score" fill="#1e3a5f" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Pie Chart */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="p-6 bg-neutral-50 rounded-xl border border-neutral-200"
          >
            <h3 className="text-sm font-semibold text-neutral-900 mb-6">
              Research Methodology Distribution
            </h3>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={projectTypes}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {projectTypes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: 8,
                    border: "1px solid #e5e5e5",
                    fontSize: 12,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-2">
              {projectTypes.map((type) => (
                <div key={type.name} className="flex items-center gap-1.5">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: type.color }}
                  />
                  <span className="text-xs text-neutral-600">{type.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Trend Line */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="p-6 bg-neutral-50 rounded-xl border border-neutral-200"
          >
            <h3 className="text-sm font-semibold text-neutral-900 mb-6">
              Project & Skill Growth Trend
            </h3>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 8,
                    border: "1px solid #e5e5e5",
                    fontSize: 12,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="projects"
                  stroke="#1e3a5f"
                  strokeWidth={2.5}
                  dot={{ fill: "#1e3a5f", r: 4 }}
                  name="Projects"
                />
                <Line
                  type="monotone"
                  dataKey="skills"
                  stroke="#3d5a80"
                  strokeWidth={2.5}
                  dot={{ fill: "#3d5a80", r: 4 }}
                  name="Skills"
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
