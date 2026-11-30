import { Link } from "react-router-dom";
import { publications } from "../../data/home";

function PublicationLink({ href, children }) {
  const className =
    "px-3 py-1.5 rounded-full border border-background-300 text-xs font-medium text-foreground-800 hover:bg-foreground-950 hover:text-background-50 hover:border-foreground-950 whitespace-nowrap cursor-pointer transition-colors";
  return href === "/elsed" ? (
    <Link to={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  );
}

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
        {publication.authors}
        {publication.description}
        <div className="publication-links flex flex-wrap gap-2">
          {publication.links.map((link) => (
            <PublicationLink key={link.href} href={link.href}>
              {link.label}
            </PublicationLink>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Publications() {
  return (
    <section
      id="publications"
      className="px-4 md:px-10 lg:px-20 section-spacing bg-background-100"
    >
      <div className="max-w-6xl mx-auto">
        <div className="section-heading">
          <h2 className="font-heading text-3xl md:text-5xl font-semibold text-foreground-950">
            Publications
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5">
          {publications.map((publication) => (
            <PublicationCard
              key={publication.title}
              publication={publication}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
