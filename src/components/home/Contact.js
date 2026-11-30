import { SocialLinks } from "./shared";

export default function Contact() {
  return (
    <footer
      id="contact"
      className="px-4 md:px-10 lg:px-20 contact-spacing pb-8 bg-accent-900"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="font-heading text-3xl md:text-5xl font-semibold text-background-50">
          Contact
        </h2>
        <p className="mt-4 text-background-200">
          <strong>Email</strong>:{" "}
          <a
            href="mailto:iagosuarz@gmail.com"
            className="text-primary-300 hover:text-primary-200 underline underline-offset-4 text-lg cursor-pointer"
          >
            iagosuarz@gmail.com
          </a>
        </p>
        <SocialLinks
          className="mt-8 flex flex-wrap gap-3"
          linkClassName="flex items-center gap-2 px-4 py-2 rounded-full border border-background-50/25 text-background-50 hover:bg-background-50 hover:text-accent-900 text-sm whitespace-nowrap cursor-pointer transition-colors"
        />
        <div className="mt-16 pt-6 border-t border-background-50/15 flex flex-col sm:flex-row justify-between gap-2 text-xs text-background-300">
          <span>© 2026 Iago Suárez</span>
          <a
            href="#top"
            className="hover:text-background-50 cursor-pointer whitespace-nowrap"
          >
            Back to top <i aria-hidden="true" className="ri-arrow-up-line" />
          </a>
        </div>
      </div>
    </footer>
  );
}
