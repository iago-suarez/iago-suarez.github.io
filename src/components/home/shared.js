import { Link } from "react-router-dom";
import { socials } from "../../data/profile";

export function Section({
  id,
  title,
  background = "bg-background-50",
  light = false,
  layout = "",
  children,
}) {
  return (
    <section
      id={id}
      className={`px-4 md:px-10 lg:px-20 section-spacing ${background}`}
    >
      <div className={`max-w-6xl mx-auto ${layout}`}>
        <div className="section-heading">
          <h2
            className={`font-heading text-3xl md:text-5xl font-semibold ${light ? "text-background-50" : "text-foreground-950"}`}
          >
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}

export function ResourceLink({ href, internal = false, children, ...props }) {
  return internal ? (
    <Link to={href} {...props}>
      {children}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noreferrer" {...props}>
      {children}
    </a>
  );
}

const linkStyles = {
  publication:
    "px-3 py-1.5 rounded-full border border-background-300 text-xs font-medium text-foreground-800 hover:bg-foreground-950 hover:text-background-50 hover:border-foreground-950 whitespace-nowrap cursor-pointer transition-colors",
  talk: "px-3 py-1 rounded-full bg-background-50 border border-background-300 text-xs text-foreground-800 hover:bg-primary-500 hover:text-background-50 hover:border-primary-500 whitespace-nowrap cursor-pointer transition-colors",
  project:
    "px-3 py-1 rounded-full bg-background-50/15 backdrop-blur text-xs text-background-50 hover:bg-background-50 hover:text-foreground-950 whitespace-nowrap cursor-pointer transition-colors",
  text: "text-primary-600 hover:text-primary-800 underline underline-offset-2 cursor-pointer",
};

export function ResourceLinks({
  links,
  variant = "publication",
  className = "mt-4 flex flex-wrap gap-2",
}) {
  return (
    <div className={className}>
      {links.map(({ href, label, internal }) => (
        <ResourceLink
          key={href}
          href={href}
          internal={internal}
          className={linkStyles[variant]}
        >
          {label}
        </ResourceLink>
      ))}
    </div>
  );
}

export function SocialLinks({ className, linkClassName, iconsOnly = false }) {
  return (
    <div className={className}>
      {socials.map(({ label, href, icon }) => (
        <ResourceLink
          key={label}
          href={href}
          className={linkClassName}
          aria-label={iconsOnly ? label : undefined}
          title={iconsOnly ? label : undefined}
        >
          <i
            aria-hidden="true"
            className={`${icon}${iconsOnly ? " text-lg" : ""}`}
          />
          {!iconsOnly && label}
        </ResourceLink>
      ))}
    </div>
  );
}
