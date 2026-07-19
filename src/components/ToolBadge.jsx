function ToolBadge({ tool }) {
  return (
    <div className="px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-medium hover:bg-cyan-500 hover:text-black transition duration-300">

      {tool}

    </div>
  );
}

export default ToolBadge;