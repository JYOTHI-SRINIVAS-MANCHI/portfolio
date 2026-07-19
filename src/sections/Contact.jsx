import SectionTitle from "../components/SectionTitle";
import ContactCard from "../components/ContactCard";
import contact from "../data/contact";

function Contact() {
  return (
    <section id="contact" className="bg-slate-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <SectionTitle
          title="Let's Connect"
          subtitle="I'm actively looking for Data Analyst opportunities. Feel free to connect with me."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">

          <ContactCard
            icon="💼"
            title="LinkedIn"
            value="Connect with me"
            link={contact.linkedin}
          />

          <ContactCard
            icon="💻"
            title="GitHub"
            value="View my repositories"
            link={contact.github}
          />

          <ContactCard
            icon="📧"
            title="Email"
            value={contact.email}
            link={`mailto:${contact.email}`}
          />

          <ContactCard
            icon="📍"
            title="Location"
            value={contact.location}
            link="https://maps.google.com"
          />

        </div>

      </div>
    </section>
  );
}

export default Contact;