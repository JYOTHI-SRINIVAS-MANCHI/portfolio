function SkillCard({ skill }) {
  return (
    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-cyan-400 transition">

      <div className="flex justify-between mb-3">
        <h3 className="text-white font-semibold">
          {skill.name}
        </h3>

        <span className="text-cyan-400">
          {skill.level}%
        </span>
      </div>

      <div className="w-full bg-slate-700 rounded-full h-3">
        <div
          className="bg-cyan-400 h-3 rounded-full"
          style={{ width: `${skill.level}%` }}
        ></div>
      </div>

    </div>
  );
}

export default SkillCard;