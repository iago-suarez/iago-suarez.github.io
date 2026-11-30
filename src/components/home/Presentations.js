import summerCampMIL23 from "../../documents/SummerCampMIL23.pdf";
import posterICVSS22IagoSuarez from "../../documents/Poster_ICVSS22_Iago_Suarez.pdf";
import slidesIbPRIA19 from "../../documents/Slides_IbPRIA19.pdf";
import slidesIROS18 from "../../documents/Slides_IROS18.pdf";

export default function Presentations() {
  return (
    <section
      id="presentations"
      className="px-4 md:px-10 lg:px-20 section-spacing bg-background-50"
    >
      <div className="max-w-6xl mx-auto">
        <div className="section-heading">
          <h2 className="font-heading text-3xl md:text-5xl font-semibold text-foreground-950">
            {"Public Presentations"}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl bg-background-100 border border-background-200 flex flex-col hover:border-primary-300 transition-colors">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-accent-100 text-accent-700 mb-4">
              <i className="ri-mic-line text-lg"></i>
            </div>
            <h3 className="font-heading text-lg font-semibold text-foreground-950 leading-snug">
              {"Extended Reality: Towards Spatial Intelligence"}
            </h3>
            <p className="mt-2 text-sm text-foreground-600 flex-1">
              {"Madrid Innovation Lab Summer Camp (2023)."}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href="https://milmadrid.es/disfruta-el-verano-a-mil-summer-camp-2023/"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 rounded-full bg-background-50 border border-background-300 text-xs text-foreground-800 hover:bg-primary-500 hover:text-background-50 hover:border-primary-500 whitespace-nowrap cursor-pointer transition-colors"
              >
                {"Summer Camp"}
              </a>
              <a
                href={summerCampMIL23}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 rounded-full bg-background-50 border border-background-300 text-xs text-foreground-800 hover:bg-primary-500 hover:text-background-50 hover:border-primary-500 whitespace-nowrap cursor-pointer transition-colors"
              >
                {"slides.pdf"}
              </a>
              <a
                href="https://docs.google.com/presentation/d/1EM4jQSoufcEDOPeYmybGYD3QeBP7XHYx/edit?usp=sharing&ouid=103357012295063844651&rtpof=true&sd=true"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 rounded-full bg-background-50 border border-background-300 text-xs text-foreground-800 hover:bg-primary-500 hover:text-background-50 hover:border-primary-500 whitespace-nowrap cursor-pointer transition-colors"
              >
                {"slides.pptx"}
              </a>
              <a
                href="https://youtu.be/vkUojbPE_3o"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 rounded-full bg-background-50 border border-background-300 text-xs text-foreground-800 hover:bg-primary-500 hover:text-background-50 hover:border-primary-500 whitespace-nowrap cursor-pointer transition-colors"
              >
                {"video (spanish)"}
              </a>
            </div>
          </div>
          <div className="p-6 rounded-2xl bg-background-100 border border-background-200 flex flex-col hover:border-primary-300 transition-colors">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-accent-100 text-accent-700 mb-4">
              <i className="ri-mic-line text-lg"></i>
            </div>
            <h3 className="font-heading text-lg font-semibold text-foreground-950 leading-snug">
              {"Sticking Points and Lines for Improved Image Matching"}
            </h3>
            <p className="mt-2 text-sm text-foreground-600 flex-1">
              {"International Computer Vision Summer School (ICVSS) 2022."}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={posterICVSS22IagoSuarez}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 rounded-full bg-background-50 border border-background-300 text-xs text-foreground-800 hover:bg-primary-500 hover:text-background-50 hover:border-primary-500 whitespace-nowrap cursor-pointer transition-colors"
              >
                {"poster"}
              </a>
            </div>
          </div>
          <div className="p-6 rounded-2xl bg-background-100 border border-background-200 flex flex-col hover:border-primary-300 transition-colors">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-accent-100 text-accent-700 mb-4">
              <i className="ri-mic-line text-lg"></i>
            </div>
            <h3 className="font-heading text-lg font-semibold text-foreground-950 leading-snug">
              {"Master Universitario en Vision Artificial (URJC) 2021, 2020"}
            </h3>
            <p className="mt-2 text-sm text-foreground-600 flex-1">
              {"Augmented Reality in Urban Environments Seminar."}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href="https://youtu.be/zijWdXDjwb0"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 rounded-full bg-background-50 border border-background-300 text-xs text-foreground-800 hover:bg-primary-500 hover:text-background-50 hover:border-primary-500 whitespace-nowrap cursor-pointer transition-colors"
              >
                {"video"}
              </a>
            </div>
          </div>
          <div className="p-6 rounded-2xl bg-background-100 border border-background-200 flex flex-col hover:border-primary-300 transition-colors">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-accent-100 text-accent-700 mb-4">
              <i className="ri-mic-line text-lg"></i>
            </div>
            <h3 className="font-heading text-lg font-semibold text-foreground-950 leading-snug">
              {
                "2019: 9th Iberian Conference on Pattern Recognition and Image Analysis (IbPRIA)"
              }
            </h3>
            <p className="mt-2 text-sm text-foreground-600 flex-1">
              {"BELID: Boosted Efficient Local Image Descriptor."}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={slidesIbPRIA19}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 rounded-full bg-background-50 border border-background-300 text-xs text-foreground-800 hover:bg-primary-500 hover:text-background-50 hover:border-primary-500 whitespace-nowrap cursor-pointer transition-colors"
              >
                {"slides"}
              </a>
            </div>
          </div>
          <div className="p-6 rounded-2xl bg-background-100 border border-background-200 flex flex-col hover:border-primary-300 transition-colors">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-accent-100 text-accent-700 mb-4">
              <i className="ri-mic-line text-lg"></i>
            </div>
            <h3 className="font-heading text-lg font-semibold text-foreground-950 leading-snug">
              {
                "2018 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)"
              }
            </h3>
            <p className="mt-2 text-sm text-foreground-600 flex-1">
              {
                "FSG: A statistical approach to line detection via fast segments grouping."
              }
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={slidesIROS18}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 rounded-full bg-background-50 border border-background-300 text-xs text-foreground-800 hover:bg-primary-500 hover:text-background-50 hover:border-primary-500 whitespace-nowrap cursor-pointer transition-colors"
              >
                {"slides"}
              </a>
            </div>
          </div>
          <div className="p-6 rounded-2xl bg-background-100 border border-background-200 flex flex-col hover:border-primary-300 transition-colors">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-accent-100 text-accent-700 mb-4">
              <i className="ri-mic-line text-lg"></i>
            </div>
            <h3 className="font-heading text-lg font-semibold text-foreground-950 leading-snug">
              {"TEDx OviedoUniversity 2017"}
            </h3>
            <p className="mt-2 text-sm text-foreground-600 flex-1">
              {"The power of the Augmented Reality (Workshop Speaker)"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
