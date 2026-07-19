function About() {
  return (
    <section
      id="about"
      className="bg-slate-900 py-28 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-white mb-20">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left Side */}

          <div className="flex justify-center">

            <img
              src="/images/profile.png"
              alt="Profile"
              className="w-80 h-80 rounded-3xl object-cover border-4 border-cyan-500 shadow-2xl"
            />

          </div>

          {/* Right Side */}

          <div>

            <h3 className="text-3xl font-bold text-white mb-6">

              Hi, I'm Jyothi Srinivas Manchi 👋

            </h3>

            <p className="text-slate-300 leading-9 text-lg">

              I am a Final Year Electrical Engineering student
              passionate about Data Analytics and Business Intelligence.

              My interest lies in transforming raw datasets into
              meaningful business insights through interactive dashboards,
              SQL analysis, Python and Power BI.

              I enjoy solving business problems using data and
              continuously improving my analytical skills.

            </p>

            <div className="grid grid-cols-2 gap-6 mt-10">

              <div>

                <h4 className="text-cyan-400 font-semibold">
                  Education
                </h4>

                <p className="text-slate-300">
                  B.Tech Electrical Engineering
                </p>

              </div>

              <div>

                <h4 className="text-cyan-400 font-semibold">
                  Graduation
                </h4>

                <p className="text-slate-300">
                  2027
                </p>

              </div>

              <div>

                <h4 className="text-cyan-400 font-semibold">
                  Location
                </h4>

                <p className="text-slate-300">
                  Andhra Pradesh, India
                </p>

              </div>

              <div>

                <h4 className="text-cyan-400 font-semibold">
                  Career Goal
                </h4>

                <p className="text-slate-300">
                  Data Analyst
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;