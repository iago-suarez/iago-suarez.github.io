import { publications } from "../../data/home";
import { Section, ResourceLinks } from "./shared";

function PublicationCard({ publication }) {
  return (
    <article className="publication-card group grid bg-background-50 rounded-2xl overflow-hidden border border-background-200 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
      <div className="publication-image bg-background-50 overflow-hidden">
        <img
          src={publication.image}
          alt={publication.title}
          title={publication.title}
          loading="lazy"
          decoding="async"
          className="publication-thumbnail object-contain group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="publication-details flex flex-col">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="font-label text-xs px-2 py-0.5 rounded bg-primary-100 text-primary-800">
            {publication.year}
          </span>
          <span className="text-xs md:text-sm font-semibold text-accent-700">
            {publication.venue}
          </span>
        </div>
        <h3 className="font-heading text-lg md:text-xl font-semibold text-foreground-950 leading-snug">
          {publication.title}
        </h3>
        <p className="mt-2 text-sm text-foreground-600">
          {publication.authors}
        </p>
        <p className="text-xs md:text-sm text-foreground-500 italic">
          <span className="not-italic font-medium">{publication.venue}</span>
          {publication.description}
        </p>
        <ResourceLinks
          links={publication.links}
          className="publication-links flex flex-wrap gap-2"
        />
      </div>
    </article>
  );
}

export default function Publications() {
  return (
    <Section
      id="publications"
      title="Publications"
      background="bg-background-100"
    >
      <div className="grid grid-cols-1 gap-5">
        {publications.map((publication) => (
          <PublicationCard key={publication.title} publication={publication} />
        ))}
      </div>
    </Section>
  );
}
