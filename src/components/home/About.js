import mypicture from "../../images/mypicture.jpg";

export default function About() {
  return (
    <section
      id="about"
      className="px-4 md:px-10 lg:px-20 section-spacing bg-background-50"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 lg:gap-16 max-w-6xl mx-auto">
        <div>
          <div className="w-40 h-40 rounded-full overflow-hidden ring-4 ring-primary-200">
            <img
              alt="Iago Suárez portrait"
              title="Iago Suárez"
              className="w-full h-full object-cover object-top"
              src={mypicture}
            />
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full bg-secondary-100 text-secondary-800 text-xs font-medium whitespace-nowrap">
              {"B.Sc. CS"}
            </span>
            <span className="px-3 py-1 rounded-full bg-secondary-100 text-secondary-800 text-xs font-medium whitespace-nowrap">
              {"M.Sc. AI"}
            </span>
            <span className="px-3 py-1 rounded-full bg-secondary-100 text-secondary-800 text-xs font-medium whitespace-nowrap">
              {"Ph.D. AI"}
            </span>
            <span className="px-3 py-1 rounded-full bg-secondary-100 text-secondary-800 text-xs font-medium whitespace-nowrap">
              {"OpenCV contributor"}
            </span>
          </div>
        </div>
        <div className="space-y-5">
          <p className="font-heading text-xl md:text-2xl leading-snug text-foreground-950">
            {
              "I hold a B.Sc. in Computer Science, a M.Sc. and a Ph.D. in AI. My research focuses on computer vision, 3D geometry, and deep learning, with peer-reviewed publications in top venues and open-source contributions, including code that has been merged into OpenCV."
            }
          </p>
          <p className="text-base md:text-lg leading-relaxed text-foreground-700">
            {
              "I previously co-founded XOIA Soft Dev., where I led the development of urban AR solutions, and drove computer-vision initiatives at The Graffter and New Horizon Technologies spanning Mixed Reality, robotics, video surveillance, and medical imaging products. As a Staff ML Engineer at Qualcomm XR Labs, I designed production-grade SLAM and SfM for Android XR."
            }
          </p>
          <p className="text-base md:text-lg leading-relaxed text-foreground-700">
            {
              "I currently serve as a Sr. Machine Learning Engineer at Incode Technologies, fine-tuning Image Generators, designing agentic systems, and researching at deepfake detection."
            }
          </p>
        </div>
      </div>
    </section>
  );
}
