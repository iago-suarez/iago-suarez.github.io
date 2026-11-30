import { useEffect, useState } from "react";
import { sections } from "../../data/profile";
import { SocialLinks } from "./shared";

function NavigationLinks({ active, solid, mobile = false, onNavigate }) {
  return (
    <ul
      className={
        mobile ? "flex flex-col py-2" : "hidden lg:flex items-center gap-1"
      }
    >
      {sections.map(([id, label]) => (
        <li key={id}>
          <a
            href={`#${id}`}
            onClick={onNavigate}
            aria-current={active === id ? "location" : undefined}
            className={
              mobile
                ? "block py-3 text-foreground-800 font-medium border-b border-background-200 cursor-pointer"
                : `px-3 py-2 rounded-full text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${active === id ? "bg-primary-500 text-background-50" : solid ? "text-foreground-700 hover:text-primary-600" : "text-background-50/90 hover:text-background-50"}`
            }
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const solid = scrolled || open;
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onKeyDown = (event) => {
      if (
        event.key === "Escape" &&
        document.getElementById("mobile-navigation")
      ) {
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
          onClick={closeMenu}
          className={`font-heading text-xl font-semibold whitespace-nowrap cursor-pointer ${solid ? "text-foreground-950" : "text-background-50"}`}
        >
          Iago Suárez<span className="text-primary-500">.</span>
        </a>
        <NavigationLinks active={active} solid={solid} onNavigate={closeMenu} />
        <SocialLinks
          iconsOnly
          className="hidden lg:flex items-center gap-1"
          linkClassName={`w-9 h-9 flex items-center justify-center rounded-full cursor-pointer transition-colors ${solid ? "text-foreground-700 hover:bg-background-200" : "text-background-50 hover:bg-background-50/15"}`}
        />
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
          <NavigationLinks active={active} mobile onNavigate={closeMenu} />
          <SocialLinks
            className="flex flex-wrap gap-2 pt-3"
            linkClassName="flex items-center gap-1 px-3 py-1.5 rounded-full bg-background-100 text-sm text-foreground-800 whitespace-nowrap cursor-pointer"
          />
        </div>
      )}
    </header>
  );
}
