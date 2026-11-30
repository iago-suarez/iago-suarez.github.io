import posterPhDSymposium19 from "../../documents/Poster_PhDSymposium19.pdf";

export default function Awards() {
  return (
    <section
      id="awards"
      className="px-4 md:px-10 lg:px-20 section-spacing bg-primary-50"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_2fr] awards-layout">
        <div className="section-heading">
          <h2 className="font-heading text-3xl md:text-5xl font-semibold text-foreground-950">
            {"Honors and Awards"}
          </h2>
        </div>
        <ul className="space-y-3">
          <li className="flex gap-4 items-start p-4 rounded-xl bg-background-50 shadow-sm">
            <div className="w-9 h-9 shrink-0 flex items-center justify-center rounded-full bg-primary-500 text-background-50">
              <i className="ri-award-line"></i>
            </div>
            <div className="text-sm md:text-base text-foreground-800 pt-1.5">
              {
                "Excellent PhD Award, Computer Science Faculty, Universidad Politécnica de Madrid (January, 2024)"
              }
              <span>
                {", "}
                <a
                  href="https://youtu.be/lznCqRtA6TE?si=0ImUd6yYpzXWebI7&t=6047"
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary-600 underline underline-offset-2 cursor-pointer"
                >
                  {"recording"}
                </a>
              </span>
            </div>
          </li>
          <li className="flex gap-4 items-start p-4 rounded-xl bg-background-50 shadow-sm">
            <div className="w-9 h-9 shrink-0 flex items-center justify-center rounded-full bg-primary-500 text-background-50">
              <i className="ri-award-line"></i>
            </div>
            <div className="text-sm md:text-base text-foreground-800 pt-1.5">
              {
                "Reading Group Competition Award. International Computer Vision Summer School (ICVSS), 2022"
              }
            </div>
          </li>
          <li className="flex gap-4 items-start p-4 rounded-xl bg-background-50 shadow-sm">
            <div className="w-9 h-9 shrink-0 flex items-center justify-center rounded-full bg-primary-500 text-background-50">
              <i className="ri-award-line"></i>
            </div>
            <div className="text-sm md:text-base text-foreground-800 pt-1.5">
              {"Cum Laude PhD (November, 2021)"}
            </div>
          </li>
          <li className="flex gap-4 items-start p-4 rounded-xl bg-background-50 shadow-sm">
            <div className="w-9 h-9 shrink-0 flex items-center justify-center rounded-full bg-primary-500 text-background-50">
              <i className="ri-award-line"></i>
            </div>
            <div className="text-sm md:text-base text-foreground-800 pt-1.5">
              {"Best Student Paper Award of ibPRIA 2019"}
            </div>
          </li>
          <li className="flex gap-4 items-start p-4 rounded-xl bg-background-50 shadow-sm">
            <div className="w-9 h-9 shrink-0 flex items-center justify-center rounded-full bg-primary-500 text-background-50">
              <i className="ri-award-line"></i>
            </div>
            <div className="text-sm md:text-base text-foreground-800 pt-1.5">
              {
                "Best PhD Thesis Award in the ICT field of the Polytechnic University of Madrid (May, 2019)"
              }
              <span>
                {", "}
                <a
                  href="https://youtu.be/pJN94oZgqWY"
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary-600 underline underline-offset-2 cursor-pointer"
                >
                  {"video"}
                </a>
              </span>
              <span>
                {", "}
                <a
                  href={posterPhDSymposium19}
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary-600 underline underline-offset-2 cursor-pointer"
                >
                  {"poster"}
                </a>
              </span>
            </div>
          </li>
          <li className="flex gap-4 items-start p-4 rounded-xl bg-background-50 shadow-sm">
            <div className="w-9 h-9 shrink-0 flex items-center justify-center rounded-full bg-primary-500 text-background-50">
              <i className="ri-award-line"></i>
            </div>
            <div className="text-sm md:text-base text-foreground-800 pt-1.5">
              {
                "Primer Premio al mejor Trabajo Fin de Grado de Soft. Libre (November, 2015)"
              }
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
