import { education } from "../../data/home";
import { Section, ResourceLinks } from "./shared";

export default function Education() {
  return (
    <Section id="education" title="Education" layout="education-layout">
      <ol className="relative border-l-2 border-primary-200 ml-2">
        {education.map((entry) => (
          <li key={entry.title} className="pl-8 pb-10 last:pb-0 relative">
            <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-primary-500 ring-4 ring-background-50" />
            <span className="font-label text-xs text-accent-600">
              {entry.year}
            </span>
            <h3 className="font-heading text-lg md:text-xl font-semibold text-foreground-950 mt-1">
              {entry.title}
            </h3>
            {entry.description && (
              <p className="mt-2 text-sm md:text-base text-foreground-700 leading-relaxed">
                {entry.description}
              </p>
            )}
            {entry.project && (
              <p className="mt-2 text-sm font-semibold text-foreground-800">
                {entry.project}
              </p>
            )}
            <ResourceLinks
              links={entry.links}
              variant="text"
              className="mt-3 flex flex-wrap gap-3 text-sm"
            />
          </li>
        ))}
      </ol>
    </Section>
  );
}
