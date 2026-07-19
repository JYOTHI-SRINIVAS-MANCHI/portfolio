function CertificateCard({ certificate }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-cyan-400 transition duration-300">

      <img
        src={certificate.image}
        alt={certificate.title}
        className="w-full h-56 object-cover"
      />

      <div className="p-6">

        <h3 className="text-xl font-bold text-white">
          {certificate.title}
        </h3>

        <p className="text-cyan-400 mt-2">
          {certificate.provider}
        </p>

      </div>

    </div>
  );
}

export default CertificateCard;