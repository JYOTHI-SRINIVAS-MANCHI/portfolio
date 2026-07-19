function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center mb-16">
      <h2 className="text-5xl font-bold text-white">
        {title}
      </h2>

      {subtitle && (
        <p className="text-slate-400 mt-4 max-w-2xl mx-auto text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;