function ContactCard({ icon, title, value, link }) {
  const handleClick = async (e) => {
    if (link.startsWith("mailto:")) {
      e.preventDefault();

      try {
        await navigator.clipboard.writeText(value);
        alert("✅ Email copied to clipboard!");
      } catch (err) {
        alert("Unable to copy email.");
      }
    }
  };

  return (
    <a
      href={link}
      onClick={handleClick}
      target={link.startsWith("mailto:") ? undefined : "_blank"}
      rel={link.startsWith("mailto:") ? undefined : "noopener noreferrer"}
      className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-cyan-400 transition block"
    >
      <div className="text-cyan-400 text-3xl mb-4">
        {icon}
      </div>

      <h3 className="text-white font-bold text-xl">
        {title}
      </h3>

      <p className="text-slate-400 mt-2 break-all">
        {value}
      </p>
    </a>
  );
}

export default ContactCard;