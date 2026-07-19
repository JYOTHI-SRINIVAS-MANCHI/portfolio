import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="text-center">

          <h2 className="text-3xl font-bold text-cyan-400">
            Jyothi <span className="text-cyan-400">Srinivas Manchi</span>
          </h2>

          <p className="text-cyan-400 mt-3 font-medium">
            Data Analyst | Power BI Developer
          </p>

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto leading-7">
            Turning business data into actionable insights using
            Power BI, SQL, Python and Excel.
          </p>

          <div className="flex justify-center gap-8 mt-8 text-2xl">

            <a
              href="https://github.com/JYOTHI-SRINIVAS-MANCHI"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-cyan-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/jyothi-srinivas-manchi-7933a2419/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-cyan-400 transition"
            >
              <FaLinkedin />
            </a>

            <button
  onClick={() => {
    navigator.clipboard.writeText("manchisrinivas330@gmail.com");
    alert("✅ Email copied to clipboard!");
  }}
  className="text-slate-400 hover:text-cyan-400 transition"
>
  <FaEnvelope />
</button>

          </div>

          <div className="border-t border-slate-800 mt-10 pt-6">

            <p className="text-slate-500 text-sm">
              © 2026 Jyothi Srinivas Manchi. All Rights Reserved.
            </p>

            <p className="text-slate-600 text-sm mt-2">
              Built with React • Tailwind CSS • Framer Motion
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;