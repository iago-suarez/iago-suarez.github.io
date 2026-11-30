import { talks } from "../../data/home";
import { Section, ResourceLinks } from "./shared";

export default function Presentations() {
  return (
    <Section id="presentations" title="Public Presentations">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {talks.map((talk) => (
          <div
            key={talk.title}
            className="p-6 rounded-2xl bg-background-100 border border-background-200 flex flex-col hover:border-primary-300 transition-colors"
          >
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-accent-100 text-accent-700 mb-4">
              <i aria-hidden="true" className="ri-mic-line text-lg" />
            </div>
            <h3 className="font-heading text-lg font-semibold text-foreground-950 leading-snug">
              {talk.title}
            </h3>
            <p className="mt-2 text-sm text-foreground-600 flex-1">
              {talk.description}
            </p>
            {talk.links.length > 0 && (
              <ResourceLinks links={talk.links} variant="talk" />
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
