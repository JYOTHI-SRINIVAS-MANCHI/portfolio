function TechnicalSkillCard({ category }) {
  return (
    <div className="group bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500 transition-all duration-300 hover:-translate-y-2">

      <div className="flex items-center gap-3 mb-5">
        <span className="text-3xl">{category.icon}</span>

        <h3 className="text-xl font-bold text-white">
          {category.title}
        </h3>
      </div>

      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill, index) => (
          <span
            key={index}
            className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-sm hover:bg-cyan-500 hover:text-black transition"
          >
            {skill}
          </span>
        ))}
      </div>

    </div>
  );
}

export default TechnicalSkillCard;