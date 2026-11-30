import { projects } from "../../data/home";
import { Section, ResourceLinks } from "./shared";

function ProjectCard({ project }) {
  return (
    <div
      className={`group relative rounded-2xl overflow-hidden ${project.layout}`}
    >
      <img
        src={project.image}
        alt={project.title}
        title={project.title}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground-950 via-foreground-950/60 to-foreground-950/10" />
      <div className="relative h-full p-5 md:p-6 flex flex-col justify-between">
        <span className="self-start font-label text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary-500 text-background-50">
          {project.category}
        </span>
        <div>
          <h3 className="font-heading text-xl md:text-2xl font-semibold text-background-50">
            {project.title}
          </h3>
          <p className="mt-2 text-sm text-background-200 leading-relaxed">
            {project.description}
          </p>
          <ResourceLinks links={project.links} variant="project" />
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Other Projects"
      background="bg-foreground-950"
      light
    >
      <p className="project-intro text-background-300">
        Companies and projects I am specially proud of:
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[320px] gap-4">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
}
