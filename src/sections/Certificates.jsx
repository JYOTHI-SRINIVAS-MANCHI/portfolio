import { useState } from "react";
import certificates from "../data/certificates";
import CertificateCard from "../components/CertificateCard";
import SectionTitle from "../components/SectionTitle";

function Certificates() {
  const featuredCertificates = certificates.filter(
    (certificate) => certificate.featured
  );

  const otherCertificates = certificates.filter(
    (certificate) => !certificate.featured
  );

  const [showAll, setShowAll] = useState(false);

  return (
    <section id="certificates" className="bg-slate-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <SectionTitle
          title="Certifications"
          subtitle="Professional certifications that strengthen my data analytics and AI skills."
        />

        <div className="grid lg:grid-cols-3 gap-8">

          {featuredCertificates.map((certificate) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
            />
          ))}

          {showAll &&
            otherCertificates.map((certificate) => (
              <CertificateCard
                key={certificate.id}
                certificate={certificate}
              />
            ))}

        </div>

        <div className="flex justify-center mt-12">

          <button
            onClick={() => setShowAll(!showAll)}
            className="px-8 py-3 rounded-xl border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black transition duration-300 font-semibold"
          >
            {showAll
              ? "View Less ↑"
              : `View More Certifications (${otherCertificates.length})`}
          </button>

        </div>

      </div>
    </section>
  );
}

export default Certificates;