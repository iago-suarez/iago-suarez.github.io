import iagoSuarezResume from "../../documents/iago_suarez_resume.pdf";

export default function Contact() {
  return (
    <footer
      id="contact"
      className="px-4 md:px-10 lg:px-20 contact-spacing pb-8 bg-accent-900"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="font-heading text-3xl md:text-5xl font-semibold text-background-50">
          {"Contact"}
        </h2>
        <p className="mt-4 text-background-200">
          <strong>{"Email"}</strong>
          {": "}
          <a
            href="mailto:iagosuarz@gmail.com"
            className="text-primary-300 hover:text-primary-200 underline underline-offset-4 text-lg cursor-pointer"
          >
            {"iagosuarz@gmail.com"}
          </a>
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="https://github.com/iago-suarez"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-background-50/25 text-background-50 hover:bg-background-50 hover:text-accent-900 text-sm whitespace-nowrap cursor-pointer transition-colors"
          >
            <i className="ri-github-line"></i>
            {"GitHub"}
          </a>
          <a
            href="https://scholar.google.es/citations?user=6CRh05wAAAAJ&hl=es&oi=ao"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-background-50/25 text-background-50 hover:bg-background-50 hover:text-accent-900 text-sm whitespace-nowrap cursor-pointer transition-colors"
          >
            <i className="ri-graduation-cap-line"></i>
            {"Scholar"}
          </a>
          <a
            href="https://twitter.com/IagoSuarez0"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-background-50/25 text-background-50 hover:bg-background-50 hover:text-accent-900 text-sm whitespace-nowrap cursor-pointer transition-colors"
          >
            <i className="ri-twitter-x-line"></i>
            {"Twitter"}
          </a>
          <a
            href="https://www.linkedin.com/in/iago-suarez/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-background-50/25 text-background-50 hover:bg-background-50 hover:text-accent-900 text-sm whitespace-nowrap cursor-pointer transition-colors"
          >
            <i className="ri-linkedin-line"></i>
            {"LinkedIn"}
          </a>
          <a
            href={iagoSuarezResume}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-background-50/25 text-background-50 hover:bg-background-50 hover:text-accent-900 text-sm whitespace-nowrap cursor-pointer transition-colors"
          >
            <i className="ri-file-user-line"></i>
            {"Resume"}
          </a>
        </div>
        <div className="mt-16 pt-6 border-t border-background-50/15 flex flex-col sm:flex-row justify-between gap-2 text-xs text-background-300">
          <span>{"© 2026 Iago Suárez"}</span>
          <a
            href="#top"
            className="hover:text-background-50 cursor-pointer whitespace-nowrap"
          >
            {"Back to top "}
            <i className="ri-arrow-up-line"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}
