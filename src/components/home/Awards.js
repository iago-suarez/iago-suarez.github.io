import { awards } from "../../data/home";
import { Section, ResourceLink } from "./shared";

export default function Awards() {
  return (
    <Section
      id="awards"
      title="Honors and Awards"
      background="bg-primary-50"
    >
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
        {awards.map((award) => (
          <li
            key={award.text}
            className="grid grid-cols-[3rem_1fr] gap-3 border-b border-primary-200 py-2"
          >
            <span className="font-label text-sm font-semibold text-primary-600">{award.year}</span>
            <div className="text-sm text-foreground-800">
              {award.text}
              {award.links.map((link) => (
                <span key={link.href}>
                  ,{" "}
                  <ResourceLink
                    href={link.href}
                    className="text-primary-600 underline underline-offset-2 cursor-pointer"
                  >
                    {link.label}
                  </ResourceLink>
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
