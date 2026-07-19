import { motion } from "framer-motion";

import {
    FaGithub,
    FaLinkedin,
    FaEnvelope,
} from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-950 flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-6">
              Available for Opportunities
            </span>

            <p className="text-slate-400 text-xl mb-2">
              Hi, I'm
            </p>

            <h1 className="text-5xl lg:text-7xl font-black leading-tight">
                  <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Jyothi Srinivas </span>
                    <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Manchi
                  </span>
            </h1>

            <h2 className="text-3xl text-cyan-400 font-semibold mt-8">
              Data Analyst
            </h2>

            <p className="text-slate-400 text-lg leading-8 mt-6 max-w-xl">
              I transform raw data into meaningful business insights using
              Power BI, SQL, Python and Excel. Passionate about creating
              dashboards, uncovering trends and solving real-world business
              problems through data.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">

              <span className="px-5 py-2 rounded-full bg-slate-800 text-cyan-300 border border-slate-700 hover:border-cyan-400 transition">
                Power BI
              </span>

              <span className="px-5 py-2 rounded-full bg-slate-800 text-cyan-300 border border-slate-700 hover:border-cyan-400 transition">
                SQL
              </span>

              <span className="px-5 py-2 rounded-full bg-slate-800 text-cyan-300 border border-slate-700 hover:border-cyan-400 transition">
                Python
              </span>

              <span className="px-5 py-2 rounded-full bg-slate-800 text-cyan-300 border border-slate-700 hover:border-cyan-400 transition">
                Excel
              </span>

            </div>

            <div className="flex gap-5 mt-10 flex-wrap">

  <div className="flex gap-6 mt-4 items-center">

    <a
      href="https://github.com/JYOTHI-SRINIVAS-MANCHI"
      target="_blank"
      rel="noopener noreferrer"
      className="text-slate-400 hover:text-cyan-400 transition text-2xl"
    >
      <FaGithub />
    </a>

    <a
      href="https://www.linkedin.com/in/jyothi-srinivas-manchi-7933a2419"
      target="_blank"
      rel="noopener noreferrer"
      className="text-slate-400 hover:text-cyan-400 transition text-2xl"
    >
      <FaLinkedin />
    </a>

    <button
      type="button"
      onClick={() => {
        navigator.clipboard.writeText("manchisrinivas330@gmail.com");
        alert("✅ Email copied to clipboard!");
      }}
      className="text-slate-400 hover:text-cyan-400 transition text-2xl cursor-pointer"
    >
      <FaEnvelope />
    </button>

  </div>

  <a
    href="#projects"
    className="bg-cyan-500 hover:bg-cyan-600 px-7 py-4 rounded-xl font-semibold transition"
  >
    View Projects
  </a>

  <a
    href="/resume/resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="border border-slate-600 text-white hover:text-cyan-400 hover:border-cyan-400 px-7 py-4 rounded-xl transition duration-300"
  >
    Download Resume
  </a>

</div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="flex justify-center"
          >

            <div className="relative">

              <div className="absolute inset-0 rounded-3xl bg-cyan-500 blur-3xl opacity-20"></div>

              <img
                src="/images/profile.png"
                alt="Jyothi Srinivas Manchi"
                className="relative w-[380px] rounded-3xl border border-slate-700 shadow-2xl"
              />

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Hero;