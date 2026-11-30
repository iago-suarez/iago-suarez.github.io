import { courses, advisees } from "../../data/home";
import { Section, ResourceLink } from "./shared";

export default function Teaching() {
  return (
    <Section id="teaching" title="Teaching" background="bg-secondary-900" light>
      <p className="text-background-200 mb-5">
        Teaching assistant in the following courses (2019 - 2021):
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-14">
        {courses.map((course) => (
          <ResourceLink
            key={course.title}
            href={course.href}
            className="group p-6 rounded-2xl bg-secondary-800 hover:bg-secondary-700 transition-colors cursor-pointer"
          >
            <div className="w-11 h-11 flex items-center justify-center rounded-full bg-primary-500 text-background-50 mb-4">
              <i aria-hidden="true" className="ri-book-open-line text-xl" />
            </div>
            <h3 className="font-heading text-xl text-background-50 font-semibold">
              {course.title}
            </h3>
            <p className="text-sm text-background-300 mt-1">
              {course.description}
            </p>
            <span className="inline-flex items-center gap-1 mt-4 text-sm text-primary-300 whitespace-nowrap">
              Learning Guide{" "}
              <i aria-hidden="true" className="ri-arrow-right-up-line" />
            </span>
          </ResourceLink>
        ))}
      </div>
      <p className="text-background-200 mb-5">
        Advisor of the following Bachelor and Master projects:
      </p>
      <ul className="divide-y divide-secondary-700 border-y border-secondary-700">
        {advisees.map((entry) => (
          <li
            key={entry.student}
            className="py-4 grid grid-cols-1 md:grid-cols-[80px_240px_1fr] gap-1 md:gap-4"
          >
            <span className="font-label text-xs text-primary-300 pt-1">
              {entry.year}
            </span>
            <span className="font-semibold text-background-50 text-sm">
              {entry.student}
            </span>
            <span className="text-sm text-background-300">
              {entry.href ? (
                <ResourceLink
                  href={entry.href}
                  className="text-background-100 hover:text-primary-300 underline underline-offset-2 cursor-pointer"
                >
                  {entry.title}
                </ResourceLink>
              ) : (
                <span className="text-background-100">{entry.title}</span>
              )}
              {entry.type}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
