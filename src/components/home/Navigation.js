import { useEffect, useState } from "react";
import resume from "../../documents/iago_suarez_resume.pdf";

const sections = [
  ["about", "About"],
  ["publications", "Publications"],
  ["education", "Education"],
  ["teaching", "Teaching"],
  ["presentations", "Talks"],
  ["awards", "Awards"],
  ["projects", "Projects"],
  ["contact", "Contact"],
];
const socials = [
  ["GitHub", "https://github.com/iago-suarez", "ri-github-line"],
  [
    "Scholar",
    "https://scholar.google.es/citations?user=6CRh05wAAAAJ&hl=es&oi=ao",
    "ri-graduation-cap-line",
  ],
  ["Twitter", "https://twitter.com/IagoSuarez0", "ri-twitter-x-line"],
  ["LinkedIn", "https://www.linkedin.com/in/iago-suarez/", "ri-linkedin-line"],
  ["Resume", resume, "ri-file-user-line"],
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const solid = scrolled || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach(([id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${solid ? "bg-background-50/90 backdrop-blur-md shadow-sm" : "bg-transparent"}`}
    >
      <nav
        aria-label="Main navigation"
        className="flex items-center justify-between h-16 px-4 md:px-10"
      >
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className={`font-heading text-xl font-semibold whitespace-nowrap cursor-pointer ${solid ? "text-foreground-950" : "text-background-50"}`}
        >
          Iago Suárez<span className="text-primary-500">.</span>
        </a>
        <ul className="hidden lg:flex items-center gap-1">
          {sections.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                className={`px-3 py-2 rounded-full text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${active === id ? "bg-primary-500 text-background-50" : solid ? "text-foreground-700 hover:text-primary-600" : "text-background-50/90 hover:text-background-50"}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden lg:flex items-center gap-1">
          {socials.map(([label, href, icon]) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              title={label}
              className={`w-9 h-9 flex items-center justify-center rounded-full cursor-pointer transition-colors ${solid ? "text-foreground-700 hover:bg-background-200" : "text-background-50 hover:bg-background-50/15"}`}
            >
              <i aria-hidden="true" className={`${icon} text-lg`} />
            </a>
          ))}
        </div>
        <button
          id="menu-toggle"
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
          className={`lg:hidden w-10 h-10 flex items-center justify-center cursor-pointer whitespace-nowrap ${solid ? "text-foreground-950" : "text-background-50"}`}
        >
          <i
            aria-hidden="true"
            className={`${open ? "ri-close-line" : "ri-menu-line"} text-2xl`}
          />
        </button>
      </nav>
      {open && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-background-50 border-t border-background-200 px-4 pb-6 mobile-navigation"
        >
          <ul className="flex flex-col py-2">
            {sections.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === id ? "location" : undefined}
                  className="block py-3 text-foreground-800 font-medium border-b border-background-200 cursor-pointer"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2 pt-3">
            {socials.map(([label, href, icon]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-background-100 text-sm text-foreground-800 whitespace-nowrap cursor-pointer"
              >
                <i aria-hidden="true" className={icon} />
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
