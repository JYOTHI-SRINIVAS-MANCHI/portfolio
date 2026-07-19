import { motion } from "framer-motion";
import {
  ExternalLink,
  CheckCircle,
  ArrowUpRight,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

function ProjectCard({ project, onClick }) {
  return (
    <motion.div
    whileHover={{ y: -8 }}
    transition={{ duration: 0.3 }}
    onClick={onClick}
    className="group cursor-pointer overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-lg hover:border-cyan-500"
>
      {/* Image */}
      {/* Browser Style Image */}
<div className="overflow-hidden rounded-t-3xl">

  <div className="flex items-center gap-2 bg-slate-800 px-4 py-3">

    <div className="h-3 w-3 rounded-full bg-red-500"></div>
    <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
    <div className="h-3 w-3 rounded-full bg-green-500"></div>

  </div>

  <img
    src={project.image}
    alt={project.title}
    className="aspect-video w-full object-cover transition duration-700 group-hover:scale-110"
  />

</div>

      <div className="p-6">

        {/* Category */}
        <span className="inline-flex rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-400">
          {project.category}
        </span>

        {/* Title */}
        <h3 className="mt-2 text-2xl font-bold text-white">
          {project.title}
        </h3>

        {/* Tools */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300"
            >
              {tool}
            </span>
          ))}
        </div>

        <hr className="my-5 border-slate-800" />

<div className="flex items-center justify-between text-sm">

  <div className="text-center">
    <p className="font-semibold text-white">{project.stats.dataset}</p>
    <span className="text-xs text-slate-500">Dataset</span>
  </div>

  <div className="h-8 w-px bg-slate-800"></div>

  <div className="text-center">
    <p className="font-semibold text-white">{project.stats.visuals}</p>
    <span className="text-xs text-slate-500">Visuals</span>
  </div>

  <div className="h-8 w-px bg-slate-800"></div>

  <div className="text-center">
    <p className="font-semibold text-white">{project.stats.kpis}</p>
    <span className="text-xs text-slate-500">KPIs</span>
  </div>

</div>

<hr className="my-5 border-slate-800" />

        {/* Problem */}
        <div className="mt-6">
          <h4 className="font-semibold text-white">
            Business Problem
          </h4>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            {project.problem}
          </p>
        </div>

        {/* Solution */}
        <div className="mt-5">
          <h4 className="font-semibold text-white">
            Solution
          </h4>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            {project.solution}
          </p>
        </div>

        {/* Insights */}
        <div className="mt-5">
          <h4 className="font-semibold text-white">
            Key Insights
          </h4>

          <ul className="mt-3 space-y-2">
            {project.insights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm text-slate-300"
              >
                <CheckCircle
                  size={18}
                  className="mt-0.5 text-cyan-400"
                />

                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex gap-3">

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-700 py-3 font-medium text-white transition hover:border-cyan-500 hover:bg-cyan-500 hover:text-black"
          >
            <FaGithub size={18} />
            View Code
          </a>

          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-cyan-500 py-3 font-medium text-black transition hover:scale-105"
            >
              <ExternalLink size={18} />
              Live Demo
            </a>
          ) : (
            <button
              disabled
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-800 py-3 font-medium text-slate-500"
            >
              <ArrowUpRight size={18} />
              Coming Soon
            </button>
          )}

        </div>
      </div>
    </motion.div>
  );
}

export default ProjectCard;