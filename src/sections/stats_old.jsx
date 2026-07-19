function Stats() {
  const stats = [
    { number: "5", label: "Projects" },
    { number: "4", label: "Certificates" },
    { number: "Power BI", label: "Advanced" },
    { number: "SQL", label: "Advanced" },
    { number: "Python", label: "Intermediate" },
    { number: "2027", label: "Graduation" },
  ];

  return (
    <section className="bg-slate-950 py-20 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center text-white mb-14">
          Recruiter Snapshot
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-slate-900 rounded-2xl p-8 border border-slate-800 hover:border-cyan-400 transition"
            >
              <h3 className="text-3xl font-bold text-cyan-400">
                {item.number}
              </h3>

              <p className="text-slate-300 mt-3">
                {item.label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Stats;