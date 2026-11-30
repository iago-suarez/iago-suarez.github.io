import slidesPhDIago from "../../documents/Slides_PhD_iago.pdf";
import slidesTFMIago from "../../documents/Slides_TFM_iago.pdf";

export default function Education() {
  return (
    <section
      id="education"
      className="px-4 md:px-10 lg:px-20 section-spacing bg-background-50"
    >
      <div className="max-w-6xl mx-auto education-layout">
        <div className="section-heading">
          <h2 className="font-heading text-3xl md:text-5xl font-semibold text-foreground-950">
            {"Education"}
          </h2>
        </div>
        <ol className="relative border-l-2 border-primary-200 ml-2">
          <li className="pl-8 pb-10 last:pb-0 relative">
            <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-primary-500 ring-4 ring-background-50"></span>
            <span className="font-label text-xs text-accent-600">{"2021"}</span>
            <h3 className="font-heading text-lg md:text-xl font-semibold text-foreground-950 mt-1">
              {"Research Internship - ETH Zürich"}
            </h3>
            <p className="mt-2 text-sm md:text-base text-foreground-700 leading-relaxed">
              {
                "During three amazing months I have been working in CVG group of ETH under the supervision of Prof. Marc Pollefeys. I developed a project about geometric-aware line segment matching for SLAM systems."
              }
            </p>
            <div className="mt-3 flex flex-wrap gap-3 text-sm">
              <a
                href="https://www.cvg.ethz.ch/"
                target="_blank"
                rel="noreferrer"
                className="text-primary-600 hover:text-primary-800 underline underline-offset-2 cursor-pointer"
              >
                {"CVG"}
              </a>
            </div>
          </li>
          <li className="pl-8 pb-10 last:pb-0 relative">
            <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-primary-500 ring-4 ring-background-50"></span>
            <span className="font-label text-xs text-accent-600">{"2021"}</span>
            <h3 className="font-heading text-lg md:text-xl font-semibold text-foreground-950 mt-1">
              {
                "PhD - Universidad Politécnica de Madrid: Augmented Reality in Urban Environments"
              }
            </h3>
            <p className="mt-2 text-sm md:text-base text-foreground-700 leading-relaxed">
              {
                "In my PhD I created and improved the basics of Augmented Reality to move it towards Urban Environments. My research is centered in efficient detectors and descriptors for local image features such as corners or line segments where we have already published two articles. We are also working with RANSAC based geometric techniques to improve the estimation of the device pose in the world."
              }
            </p>
            <div className="mt-3 flex flex-wrap gap-3 text-sm">
              <a
                href="https://oa.upm.es/69043"
                target="_blank"
                rel="noreferrer"
                className="text-primary-600 hover:text-primary-800 underline underline-offset-2 cursor-pointer"
              >
                {"thesis"}
              </a>
              <a
                href={slidesPhDIago}
                target="_blank"
                rel="noreferrer"
                className="text-primary-600 hover:text-primary-800 underline underline-offset-2 cursor-pointer"
              >
                {"slides"}
              </a>
            </div>
          </li>
          <li className="pl-8 pb-10 last:pb-0 relative">
            <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-primary-500 ring-4 ring-background-50"></span>
            <span className="font-label text-xs text-accent-600">{"2016"}</span>
            <h3 className="font-heading text-lg md:text-xl font-semibold text-foreground-950 mt-1">
              {
                "Master in Artificial Intelligence - Universidad Politécnica de Madrid"
              }
            </h3>
            <p className="mt-2 text-sm md:text-base text-foreground-700 leading-relaxed">
              {
                "In this master I could learn about some important AI topics such as: Machine Learning, Computer Vision, Evolutionary Computing or Advanced Neural Networks. It was also one introduction to the research world and a first step into my PhD."
              }
            </p>
            <p className="mt-2 text-sm font-semibold text-foreground-800">
              {
                "Project: Prototipo de motor de realidad aumentada tridimensional para dispositivos móviles"
              }
            </p>
            <div className="mt-3 flex flex-wrap gap-3 text-sm">
              <a
                href="https://oa.upm.es/43350/1/TFM_XOANIAGO_SUAREZ_CANOSA.pdf"
                target="_blank"
                rel="noreferrer"
                className="text-primary-600 hover:text-primary-800 underline underline-offset-2 cursor-pointer"
              >
                {"thesis"}
              </a>
              <a
                href={slidesTFMIago}
                target="_blank"
                rel="noreferrer"
                className="text-primary-600 hover:text-primary-800 underline underline-offset-2 cursor-pointer"
              >
                {"slides"}
              </a>
              <a
                href="https://youtu.be/NnIveZCbigk"
                target="_blank"
                rel="noreferrer"
                className="text-primary-600 hover:text-primary-800 underline underline-offset-2 cursor-pointer"
              >
                {"video"}
              </a>
            </div>
          </li>
          <li className="pl-8 pb-10 last:pb-0 relative">
            <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-primary-500 ring-4 ring-background-50"></span>
            <span className="font-label text-xs text-accent-600">{"2015"}</span>
            <h3 className="font-heading text-lg md:text-xl font-semibold text-foreground-950 mt-1">
              {"Bachelor in Computer Science - Universidade da Coruña"}
            </h3>
            <p className="mt-2 text-sm font-semibold text-foreground-800">
              {
                "Bachelor project: Web application for the analysis of human behavior"
              }
            </p>
            <div className="mt-3 flex flex-wrap gap-3 text-sm">
              <a
                href="https://www.youtube.com/watch?v=VtWA3Z4OhHQ"
                target="_blank"
                rel="noreferrer"
                className="text-primary-600 hover:text-primary-800 underline underline-offset-2 cursor-pointer"
              >
                {"video"}
              </a>
              <a
                href="https://github.com/iago-suarez/ancoweb-TFG"
                target="_blank"
                rel="noreferrer"
                className="text-primary-600 hover:text-primary-800 underline underline-offset-2 cursor-pointer"
              >
                {"source code"}
              </a>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
