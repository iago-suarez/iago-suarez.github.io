import { awards } from "../../data/home";
import { Section, ResourceLink } from "./shared";

export default function Awards() {
  return (
    <Section
      id="awards"
      title="Honors and Awards"
      background="bg-primary-50"
      layout="grid grid-cols-1 lg:grid-cols-[1fr_2fr] awards-layout"
    >
      <ul className="space-y-3">
        {awards.map((award) => (
          <li
            key={award.text}
            className="flex gap-4 items-start p-4 rounded-xl bg-background-50 shadow-sm"
          >
            <div className="w-9 h-9 shrink-0 flex items-center justify-center rounded-full bg-primary-500 text-background-50">
              <i aria-hidden="true" className="ri-award-line" />
            </div>
            <div className="text-sm md:text-base text-foreground-800 pt-1.5">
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
