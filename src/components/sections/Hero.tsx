"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  Mail,
  Github,
  Linkedin,
  BarChart2,
  TrendingUp,
  Database,
  LineChart,
} from "lucide-react";
import { resumeData } from "@/data/resume";

const floatingIcons = [
  { icon: BarChart2, x: "10%", y: "20%", delay: 0, size: "w-10 h-10" },
  { icon: Database, x: "80%", y: "15%", delay: 0.5, size: "w-8 h-8" },
  { icon: TrendingUp, x: "85%", y: "70%", delay: 1, size: "w-10 h-10" },
  { icon: LineChart, x: "5%", y: "75%", delay: 1.5, size: "w-8 h-8" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white dark:bg-[#0a0e1a]">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid opacity-60" />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      {/* Floating icons */}
      {floatingIcons.map(({ icon: Icon, x, y, delay, size }, i) => (
        <motion.div
          key={i}
          className="absolute hidden lg:flex items-center justify-center w-16 h-16 rounded-2xl glass-card"
          style={{ left: x, top: y }}
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 3,
            delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Icon className={`${size} text-blue-500/60 dark:text-blue-400/60`} />
        </motion.div>
      ))}

      <div className="relative section-container">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-medium mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            Available for opportunities
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white mb-4 leading-tight"
          >
            Hi, I&apos;m{" "}
            <span className="gradient-text">{resumeData.name}</span>
          </motion.h1>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-10 h-0.5 bg-gradient-to-r from-blue-600 to-cyan-500" />
            <span className="text-xl sm:text-2xl font-semibold text-slate-600 dark:text-slate-300">
              {resumeData.title}
            </span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-2xl leading-relaxed"
          >
            {resumeData.summary.substring(0, 200)}...
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4 mb-10"
          >
            {resumeData.stats.map((stat, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-4 py-2 glass-card rounded-xl"
              >
                <span className="text-xl">{stat.icon}</span>
                <div>
                  <div className="text-lg font-bold gradient-text leading-none">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link href="/contact" className="btn-primary">
              <Mail className="w-4 h-4" />
              Get in Touch
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/projects" className="btn-outline">
              View Projects
            </Link>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-medium text-sm transition-colors group"
            >
              <Download className="w-4 h-4 group-hover:scale-110 transition-transform" />
              Resume
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center gap-3 mt-8"
          >
            <span className="text-sm text-slate-500 dark:text-slate-500">
              Find me on
            </span>
            <a
              href={resumeData.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:scale-110 transition-all"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={resumeData.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:scale-110 transition-all"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${resumeData.contact.email}`}
              className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:scale-110 transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-slate-300 dark:border-slate-700 flex items-start justify-center p-1">
          <div className="w-1.5 h-2.5 rounded-full bg-blue-500 animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}
