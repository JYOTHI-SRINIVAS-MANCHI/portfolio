import SectionTitle from "../components/SectionTitle";
import TechnicalSkillCard from "../components/TechnicalSkillCard";
import {
  technicalSkills,
  professionalSkills,
  tools,
} from "../data/skills";

function Skills() {
  return (
    <section id="skills" className="bg-slate-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <SectionTitle
          title="Technical Skills"
          subtitle="Technologies and tools I use to build business intelligence solutions."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technicalSkills.map((category) => (
  <TechnicalSkillCard
    key={category.title}
    category={category}
  />
))}
        </div>

      </div>
    </section>
  );
}

export default Skills;