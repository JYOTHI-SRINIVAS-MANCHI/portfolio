function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black pt-28 px-6"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center min-h-[85vh]">

        {/* Left Side */}

        <div>

          <p className="text-cyan-400 text-lg font-semibold mb-4">
            👋 Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
            Jyothi
            <br />
            <span className="text-cyan-400">
              Srinivas Manchi
            </span>
          </h1>

          <h2 className="text-3xl text-slate-300 mt-6">
            Aspiring Data Analyst
          </h2>

          <p className="text-slate-400 text-lg mt-8 leading-8 max-w-xl">
            I transform raw data into meaningful business insights
            using Power BI, SQL, Python and Excel.
            Passionate about building dashboards,
            solving business problems and making
            data-driven decisions.
          </p>

          <div className="flex gap-5 mt-10">

            <button className="bg-cyan-500 hover:bg-cyan-400 transition px-8 py-4 rounded-xl text-black font-bold">
              View Projects
            </button>

            <a
              href="/resume/Jyothi_Srinivas_Manchi_Resume.pdf"
              download
              className="border border-cyan-400 hover:bg-cyan-400 hover:text-black transition px-8 py-4 rounded-xl text-cyan-400 font-bold"
            >
              Download Resume
            </a>

          </div>

        </div>

        {/* Right Side */}

        <div className="flex justify-center">

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 w-full max-w-md">

            <img
              src="/images/profile.png"
              alt="Profile"
              className="w-52 h-52 rounded-full object-cover mx-auto border-4 border-cyan-400"
            />

            <h3 className="text-white text-3xl font-bold text-center mt-8">
              Recruiter Snapshot
            </h3>

            <div className="grid grid-cols-2 gap-4 mt-8">

              <div className="bg-slate-800 rounded-xl p-5 text-center">
                <h4 className="text-cyan-400 text-3xl font-bold">
                  5
                </h4>

                <p className="text-slate-300">
                  Projects
                </p>
              </div>

              <div className="bg-slate-800 rounded-xl p-5 text-center">
                <h4 className="text-cyan-400 text-3xl font-bold">
                  4
                </h4>

                <p className="text-slate-300">
                  Certificates
                </p>
              </div>

              <div className="bg-slate-800 rounded-xl p-5 text-center">
                <h4 className="text-cyan-400 text-xl font-bold">
                  Power BI
                </h4>

                <p className="text-slate-300">
                  Advanced
                </p>
              </div>

              <div className="bg-slate-800 rounded-xl p-5 text-center">
                <h4 className="text-cyan-400 text-xl font-bold">
                  SQL
                </h4>

                <p className="text-slate-300">
                  Advanced
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;