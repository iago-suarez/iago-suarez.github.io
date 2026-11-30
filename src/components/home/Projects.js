import { projects } from "../../data/home";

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
          <div className="mt-4 flex flex-wrap gap-2">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 rounded-full bg-background-50/15 backdrop-blur text-xs text-background-50 hover:bg-background-50 hover:text-foreground-950 whitespace-nowrap cursor-pointer transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="px-4 md:px-10 lg:px-20 section-spacing bg-foreground-950"
    >
      <div className="max-w-6xl mx-auto">
        <div className="section-heading">
          <h2 className="font-heading text-3xl md:text-5xl font-semibold text-background-50">
            Other Projects
          </h2>
        </div>
        <p className="project-intro text-background-300">
          Companies and projects I am specially proud of:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[320px] gap-4">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
