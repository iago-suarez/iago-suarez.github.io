import heroPhoto from "../../images/IMG_7800_Original.jpeg";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative w-full min-h-[560px] md:h-[min(100vh,760px)] overflow-hidden"
    >
      <img
        alt="Iago Suárez at a viewpoint overlooking the landscape"
        title="Iago Suárez - Computer Vision Researcher"
        className="hero-photo absolute inset-0 w-full h-full"
        src={heroPhoto}
      />
      <div aria-hidden="true" className="hero-text-shade absolute inset-0"></div>
      <div aria-hidden="true" className="hero-edge-shade absolute inset-0"></div>
      <div className="relative z-10 w-full h-full min-h-[560px] flex items-center px-4 md:px-10 lg:px-20">
        <div className="max-w-2xl pt-16 animate-rise">
          <span className="inline-block font-label text-xs tracking-widest uppercase text-primary-200 mb-4">
            {"Qualcomm XR Labs Europe"}
          </span>
          <h1 className="font-heading text-4xl md:text-6xl font-semibold leading-[1.05] text-background-50">
            {"Staff ML Engineer"}
            <br />
            <span className="italic text-primary-300">{"Computer Vision"}</span>
            {" Researcher"}
          </h1>
          <p className="mt-5 text-base md:text-lg text-background-100/90 max-w-xl">
            {
              "Computer vision, 3D geometry, and deep learning. Building production-grade SLAM and SfM systems for the next generation of AR/VR headsets."
            }
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#publications"
              className="px-6 py-3 rounded-full bg-primary-500 hover:bg-primary-600 text-background-50 font-semibold text-sm whitespace-nowrap cursor-pointer transition-colors"
            >
              {"View Publications"}
            </a>
            <a
              href="#education"
              className="px-5 py-3 rounded-full border border-background-50/40 text-background-50 hover:bg-background-50/15 backdrop-blur-sm text-sm font-medium whitespace-nowrap cursor-pointer transition-colors"
            >
              {"Education"}
            </a>
            <a
              href="#teaching"
              className="px-5 py-3 rounded-full border border-background-50/40 text-background-50 hover:bg-background-50/15 backdrop-blur-sm text-sm font-medium whitespace-nowrap cursor-pointer transition-colors"
            >
              {"Teaching"}
            </a>
            <a
              href="#presentations"
              className="px-5 py-3 rounded-full border border-background-50/40 text-background-50 hover:bg-background-50/15 backdrop-blur-sm text-sm font-medium whitespace-nowrap cursor-pointer transition-colors"
            >
              {"Presentations"}
            </a>
          </div>
        </div>
      </div>
      <a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 w-10 h-10 flex items-center justify-center text-background-50 animate-bounce cursor-pointer"
      >
        <i className="ri-arrow-down-line text-2xl"></i>
      </a>
    </section>
  );
}
