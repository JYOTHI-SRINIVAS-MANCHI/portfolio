import {
  X,
  CheckCircle,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

function ProjectModal({ project, isOpen, onClose }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-slate-800 bg-slate-900"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-6 top-6 rounded-full bg-slate-800 p-2 transition hover:bg-cyan-500 hover:text-black"
            >
              <X size={20} />
            </button>

            <div className="p-10">

              {/* Title */}
              <h2 className="text-4xl font-bold text-white">
                {project.title}
              </h2>

              {/* Category */}
              <p className="mt-3 text-slate-400">
                {project.category}
              </p>

              {/* Dashboard Image */}
              <img
                src={project.image}
                alt={project.title}
                className="mt-8 w-full rounded-2xl border border-slate-700 shadow-2xl"
              />

              {/* Business Challenge */}
              <div className="mt-10">

                <h3 className="text-xl font-semibold text-white">
                  Business Challenge
                </h3>

                <p className="mt-3 leading-7 text-slate-400">
                  {project.problem}
                </p>

              </div>

              {/* Solution */}
              <div className="mt-10">

                <h3 className="text-xl font-semibold text-white">
                  Solution Delivered
                </h3>

                <p className="mt-3 leading-7 text-slate-400">
                  {project.solution}
                </p>

              </div>

              {/* Business Outcomes */}
              <div className="mt-10">

                <h3 className="text-xl font-semibold text-white">
                  Business Outcomes
                </h3>

                <div className="mt-4 space-y-3">

                  {project.insights.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle
                        size={18}
                        className="mt-1 text-cyan-400"
                      />

                      <span className="text-slate-300">
                        {item}
                      </span>
                    </div>
                  ))}

                </div>

              </div>

              {/* Technology Stack */}
              <div className="mt-10">

                <h3 className="text-xl font-semibold text-white">
                  Technology Stack
                </h3>

                <div className="mt-4 flex flex-wrap gap-3">

                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-cyan-300"
                    >
                      {tool}
                    </span>
                  ))}

                </div>

              </div>

            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ProjectModal;