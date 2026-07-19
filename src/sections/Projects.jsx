import { useState } from "react";
import ProjectModal from "../components/ProjectModal";

import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import SectionTitle from "../components/SectionTitle";



function Projects() {
         const [selectedProject, setSelectedProject] = useState(null);

        const openProject = (project) => {
          setSelectedProject(project);
        };

        const closeProject = () => {
          setSelectedProject(null);
        };


       const featuredProjects = projects.filter(project => project.featured);

      const otherProjects = projects.filter(project => !project.featured);

      console.log("All Projects:", projects);
      console.log("Featured Projects:", featuredProjects);

    const [showAll, setShowAll] = useState(false);
  return (
    <section id="projects" className="bg-slate-900 py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <SectionTitle
          title="Featured Projects"
          subtitle="Real-world business intelligence dashboards built using Power BI, SQL, Excel and Power Query."
        />

        <div className="grid lg:grid-cols-3 gap-8">

        {featuredProjects.map((project) => (
          <ProjectCard
    key={project.id}
    project={project}
    onClick={() => openProject(project)}
/>
          ))}

        {showAll &&
  otherProjects.map((project) => (
    <ProjectCard
      key={project.id}
      project={project}
      onClick={() => openProject(project)}
    />
))
}

          </div>
              <div className="flex justify-center mt-12">
          </div>
          

  <button
    onClick={() => setShowAll(!showAll)}
    className="px-8 py-3 rounded-xl border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black transition duration-300 font-semibold"
  >
    {showAll ? "Show Less ↑" : "Explore All Projects →"}
  </button>

</div>
      <ProjectModal
          project={selectedProject}
          isOpen={selectedProject !== null}
          onClose={closeProject}
      />
    </section>
  );
}

export default Projects;