import { courses, advisees, talks } from "../../data/home";
import { Section, ResourceLink, ResourceLinks } from "./shared";

const panelClass = "p-4 rounded-2xl border border-background-200 bg-background-50 shadow-sm";
const iconClass = "inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-600";

export default function TeachingTalks() {
  return (
    <Section
      id="teaching"
      title="Teaching & Talks"
      background="bg-background-100"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
        <div className={panelClass} aria-labelledby="teaching-heading">
          <h3
            id="teaching-heading"
            className="flex items-center gap-3 font-heading text-xl font-semibold text-foreground-950"
          >
            <span className={iconClass}><i aria-hidden="true" className="ri-book-open-line" /></span>
            Teaching
          </h3>
          <p className="mt-1 text-sm text-foreground-600">
            Teaching assistant, 2019–2021
          </p>
          <ul className="mt-3 space-y-3">
            {courses.map((course) => (
              <li key={course.title} className="border-l-2 border-primary-200 pl-3">
                <ResourceLink
                  href={course.href}
                  title="Learning guide"
                  className="text-sm font-semibold text-primary-600 hover:underline"
                >
                  {course.title}
                </ResourceLink>
                <p className="mt-1 text-sm text-foreground-600">
                  {course.description}
                </p>
              </li>
            ))}
          </ul>
          <details className="academic-details mt-4 text-sm">
            <summary className="font-semibold text-foreground-800 cursor-pointer">
              Supervised projects ({advisees.length})
            </summary>
            <ul className="mt-2 divide-y divide-background-200">
              {advisees.map((entry) => (
                <li key={entry.student} className="py-2">
                  <p className="font-medium text-foreground-800">
                    {entry.student} ({entry.year})
                  </p>
                  <p className="mt-1 text-foreground-600">
                    {entry.href ? (
                      <ResourceLink
                        href={entry.href}
                        className="text-primary-600 hover:underline"
                      >
                        {entry.title}
                      </ResourceLink>
                    ) : (
                      entry.title
                    )}
                    {entry.type}
                  </p>
                </li>
              ))}
            </ul>
          </details>
        </div>
        <div id="presentations" className={panelClass} aria-labelledby="talks-heading">
          <h3
            id="talks-heading"
            className="flex items-center gap-3 font-heading text-xl font-semibold text-foreground-950"
          >
            <span className={iconClass}><i aria-hidden="true" className="ri-mic-line" /></span>
            Public talks
          </h3>
          <ul className="mt-3 divide-y divide-background-200">
            {talks.map((talk) => (
              <li key={talk.title} className="py-2 first:pt-0">
                <details className="academic-details">
                  <summary className="text-sm font-semibold text-foreground-950 leading-snug cursor-pointer">
                    {talk.title}
                  </summary>
                  <p className="mt-1 text-sm text-foreground-600">
                    {talk.description}
                  </p>
                  {talk.links.length > 0 && (
                    <ResourceLinks
                      links={talk.links}
                      variant="text"
                      className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm"
                    />
                  )}
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
