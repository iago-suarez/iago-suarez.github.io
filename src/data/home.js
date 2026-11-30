import lightGlueStick from "../images/LightGlueStick.jpg";
import wireframeDetector from "../images/WireframeDetector.gif";
import gluestick from "../images/gluestick.gif";
import elsedImage from "../images/ELSED.jpg";
import imgRAL21 from "../images/ImgRAL21.gif";
import beblidImg from "../images/BeblidImg.png";
import belidImg from "../images/BelidImg.png";
import fsgIros18 from "../images/FsgIros18.gif";
import mlCircleBackground from "../images/MlCircleBackground.jpg";
import cardiaBackground from "../images/CardiaBackground.jpg";
import cardiaDemo from "../videos/cardia_demo.mp4";
import xoiaBackground from "../images/XoiaBackground.jpg";
import graffterBackground from "../images/GraffterBackground.jpg";
import bookkerBackground from "../images/BookkerBackground.jpg";
import whiteMirrorBackground from "../images/WhiteMirrorBackground.jpg";
import slidesPhDIago from "../documents/Slides_PhD_iago.pdf";
import slidesTFMIago from "../documents/Slides_TFM_iago.pdf";
import deepLearningGuide from "../documents/GA_10AZ_103000856_2S_2020-21.pdf";
import patternRecognitionGuide from "../documents/GA_10II_105000059_1S_2020-21.pdf";
import summerCampMIL23 from "../documents/SummerCampMIL23.pdf";
import posterICVSS22IagoSuarez from "../documents/Poster_ICVSS22_Iago_Suarez.pdf";
import slidesIbPRIA19 from "../documents/Slides_IbPRIA19.pdf";
import slidesIROS18 from "../documents/Slides_IROS18.pdf";
import posterPhDSymposium19 from "../documents/Poster_PhDSymposium19.pdf";

export const publications = [
  {
    title:
      "LightGlueStick: a Fast and Robust Glue for Joint Point-Line Matching",
    image: lightGlueStick,
    year: "2025",
    venue: "ICCV 2025 Workshops",
    authors:
      "Ubingazhibov, A., Pautrat, R., Suárez, I., Liu, S., Pollefeys, M., & Larsson, V. (2025)",
    description: " (CroCoDL).",
    links: [
      {
        label: "Paper",
        href: "https://openaccess.thecvf.com/content/ICCV2025W/CroCoDL/papers/Ubingazhibov_LightGlueStick_a_Fast_and_Robust_Glue_for_Joint_Point-Line_Matching_ICCVW_2025_paper.pdf",
      },
      {
        label: "Code",
        href: "https://github.com/aubingazhib/LightGlueStick",
      },
    ],
  },
  {
    title: "Learning to Detect and Describe a Wireframe",
    image: wireframeDetector,
    year: "2025",
    venue: "IbPRIA 2025",
    authors: "Ferre, I., Baumela, L., & Suárez, I. (2025)",
    description: ". Accepted manuscript.",
    links: [
      {
        label: "Paper",
        href: "https://github.com/iferfra/wireframe-detector/blob/main/paper/Learning%20to%20Detect%20and%20Describe%20a%20Wireframe.pdf",
      },
      {
        label: "Code",
        href: "https://github.com/iferfra/wireframe-detector",
      },
      {
        label: "Demo",
        href: "https://huggingface.co/spaces/iferfra/wireframe-detector",
      },
      {
        label: "DOI",
        href: "https://doi.org/10.1007/978-3-031-99565-1_28",
      },
    ],
  },
  {
    title:
      "GlueStick: Robust Image Matching by Sticking Points and Lines Together",
    image: gluestick,
    year: "2023",
    venue: "ICCV 2023",
    authors:
      "Pautrat, R.*, Suárez, I.*, Yu, Y., Pollefeys, M., Larsson, V. (2023)",
    description: ". *Equal contribution.",
    links: [
      {
        label: "Paper",
        href: "https://arxiv.org/pdf/2304.02008.pdf",
      },
      {
        label: "Code",
        href: "https://github.com/cvg/GlueStick",
      },
      {
        label: "Project page",
        href: "https://iago-suarez.com/gluestick",
      },
      {
        label: "Colab Demo",
        href: "https://colab.research.google.com/github/cvg/GlueStick/blob/main/gluestick_matching_demo.ipynb",
      },
    ],
  },
  {
    title: "ELSED: Enhanced Line SEgment Drawing",
    image: elsedImage,
    year: "2022",
    venue: "Pattern Recognition",
    authors: "Suárez, I., Buenaposada, J. M., & Baumela, L. (2022)",
    description: ", 127, 108619.",
    links: [
      {
        label: "Paper",
        href: "https://www.sciencedirect.com/science/article/pii/S0031320322001005/pdfft?md5=30d73760c68b632196efe2f0a1745a94&pid=1-s2.0-S0031320322001005-main.pdf",
      },
      {
        label: "Code (C++)",
        href: "https://github.com/iago-suarez/ELSED",
      },
      {
        label: "DOI",
        href: "https://doi.org/10.1016/j.patcog.2022.108619",
      },
      {
        label: "Project page",
        href: "/elsed",
        internal: true,
      },
    ],
  },
  {
    title:
      "Revisiting Binary Local Image Description for Resource Limited Devices",
    image: imgRAL21,
    year: "2021",
    venue: "IEEE Robotics and Automation Letters",
    authors: "Suárez, I., Buenaposada, J. M., & Baumela, L. (2021)",
    description: ", 6(4), 8317-8324.",
    links: [
      {
        label: "Paper",
        href: "https://arxiv.org/abs/2108.08380",
      },
      {
        label: "Code (C++)",
        href: "https://github.com/iago-suarez/efficient-descriptors",
      },
      {
        label: "DOI",
        href: "https://doi.org/10.1109/LRA.2021.3107024",
      },
      {
        label: "Project page",
        href: "https://iago-suarez.com/efficient-descriptors",
      },
      {
        label: "Video",
        href: "https://youtu.be/3WxjxPjDGSQ",
      },
    ],
  },
  {
    title: "BEBLID: Boosted efficient binary local image descriptor",
    image: beblidImg,
    year: "2020",
    venue: "Pattern Recognition Letters",
    authors: "Suárez, I., Sfeir, G., Buenaposada, J. M., & Baumela, L. (2020).",
    description: ", 133, 366-372.",
    links: [
      {
        label: "Paper",
        href: "http://www.dia.fi.upm.es/~pcr/publications/PRL_2020_web_BEBLID.pdf",
      },
      {
        label: "Code (C++)",
        href: "https://github.com/iago-suarez/BEBLID",
      },
      {
        label: "Python OpenCV Tutorial",
        href: "https://towardsdatascience.com/improving-your-image-matching-results-by-14-with-one-line-of-code-b72ae9ca2b73",
      },
      {
        label: "DOI",
        href: "https://doi.org/10.1016/j.patrec.2020.04.005",
      },
    ],
  },
  {
    title: "BELID: Boosted efficient local image descriptor",
    image: belidImg,
    year: "2019",
    venue:
      "Iberian Conference on Pattern Recognition and Image Analysis (IbPRIA)",
    authors:
      "Suárez, I., Sfeir, G., Buenaposada, J. M., & Baumela, L. (2019, July)",
    description: " (pp. 449-460).",
    links: [
      {
        label: "Paper",
        href: "http://www.dia.fi.upm.es/~pcr/publications/ibpria2019.pdf",
      },
      {
        label: "DOI",
        href: "https://doi.org/10.1007/978-3-030-31332-6_39",
      },
    ],
  },
  {
    title:
      "FSG: A statistical approach to line detection via fast segments grouping",
    image: fsgIros18,
    year: "2018",
    venue: "International Conference on Intelligent Robots and Systems (IROS)",
    authors:
      "Suárez, I., Muñoz, E., Buenaposada, J. M., & Baumela, L. (2018, October)",
    description: " (pp. 97-102).",
    links: [
      {
        label: "Paper",
        href: "http://www.dia.fi.upm.es/~pcr/publications/iros2018.pdf",
      },
      {
        label: "Code (C++)",
        href: "https://github.com/iago-suarez/FSG",
      },
      {
        label: "DOI",
        href: "https://doi.org/10.1109/IROS.2018.8594434",
      },
      {
        label: "Dataset",
        href: "https://github.com/graffter/fsg-benchmark",
      },
      {
        label: "Video",
        href: "https://www.youtube.com/watch?v=RknriYhmeUI",
      },
    ],
  },
];

export const projects = [
  {
    title: "ML Circle",
    image: mlCircleBackground,
    layout: "md:col-span-2",
    category: "AI Community",
    description:
      "A vibrant community connecting machine learning enthusiasts, researchers, and practitioners in Madrid and beyond.",
    links: [
      {
        label: "Webpage",
        href: "https://mlcircle.org/",
      },
      {
        label: "Meetup",
        href: "https://www.meetup.com/madrid-machine-learning-meetup/",
      },
      {
        label: "Previous Talks",
        href: "https://youtube.com/playlist?list=PLHeG8vnHL6C8mOU8K8vs2j9I7dSMYCgJQ&si=QQAqaV9PpU4w8aNZ",
      },
    ],
  },
  {
    title: "New Horizon Technologies · Apolo AI",
    image: cardiaBackground,
    layout: "md:row-span-2",
    category: "AI Technology",
    description:
      "Cutting-edge AI solutions spanning medical imaging, video surveillance, and robotics. Creator of the Cardia cardiac analysis platform.",
    links: [
      {
        label: "Apolo AI",
        href: "https://www.apoloai.com/",
      },
      {
        label: "Cardia",
        href: "https://cardia.ai/",
      },
      {
        label: "Video",
        href: cardiaDemo,
      },
    ],
  },
  {
    title: "XOIA Software Development",
    image: xoiaBackground,
    layout: "",
    category: "XR Development",
    description:
      "Co-founded XR startup pioneering Augmented Reality solutions for historical heritage.",
    links: [
      {
        label: "Project 1",
        href: "https://youtu.be/gJum_Qv_Ws8",
      },
      {
        label: "Project 2",
        href: "https://youtu.be/74K1lK3kQJM",
      },
      {
        label: "Facebook",
        href: "https://www.facebook.com/XOIAextendingreality/",
      },
    ],
  },
  {
    title: "The Graffter",
    image: graffterBackground,
    layout: "",
    category: "Outdoor Reconstruction and Localization",
    description:
      "Mobile XR platform transforming how we interact with and visualize building facades in urban environments.",
    links: [
      {
        label: "Webpage",
        href: "http://www.thegraffter.com/en/",
      },
      {
        label: "Videos",
        href: "https://www.youtube.com/channel/UCaA4tTBqW6Wbkxz1Ep-4szw",
      },
      {
        label: "Demo Video",
        href: "https://youtu.be/XIBLZUiOKmc",
      },
    ],
  },
  {
    title: "Bookker",
    image: bookkerBackground,
    layout: "md:col-span-2",
    category: "Workspace Management Tech",
    description:
      "Comprehensive booking and workspace management platform for modern offices and hospitality businesses.",
    links: [
      {
        label: "Webpage",
        href: "https://www.bookkercorp.com/",
      },
      {
        label: "Video 1",
        href: "https://youtu.be/hM3mOG7bLEU",
      },
      {
        label: "Video 2",
        href: "https://youtu.be/pYOwr3o-AWY",
      },
    ],
  },
  {
    title: "White Mirror",
    image: whiteMirrorBackground,
    layout: "",
    category: "Digital Fashion",
    description:
      "Creative digital agency delivering immersive AR experiences, including a live online demo for Paloma Wool.",
    links: [
      {
        label: "Webpage",
        href: "https://www.whitemirror.es/",
      },
      {
        label: "Online Demo",
        href: "https://iago-suarez.com/wool-ar/",
      },
    ],
  },
];

export const education = [
  {
    year: "2021",
    title: "Research Internship - ETH Zürich",
    description:
      "During three amazing months I have been working in CVG group of ETH under the supervision of Prof. Marc Pollefeys. I developed a project about geometric-aware line segment matching for SLAM systems.",
    links: [
      {
        label: "CVG",
        href: "https://www.cvg.ethz.ch/",
      },
    ],
  },
  {
    year: "2021",
    title:
      "PhD - Universidad Politécnica de Madrid: Augmented Reality in Urban Environments",
    description:
      "In my PhD I created and improved the basics of Augmented Reality to move it towards Urban Environments. My research is centered in efficient detectors and descriptors for local image features such as corners or line segments where we have already published two articles. We are also working with RANSAC based geometric techniques to improve the estimation of the device pose in the world.",
    links: [
      {
        label: "thesis",
        href: "https://oa.upm.es/69043",
      },
      {
        label: "slides",
        href: slidesPhDIago,
      },
    ],
  },
  {
    year: "2016",
    title:
      "Master in Artificial Intelligence - Universidad Politécnica de Madrid",
    description:
      "In this master I could learn about some important AI topics such as: Machine Learning, Computer Vision, Evolutionary Computing or Advanced Neural Networks. It was also one introduction to the research world and a first step into my PhD.",
    project:
      "Project: Prototipo de motor de realidad aumentada tridimensional para dispositivos móviles",
    links: [
      {
        label: "thesis",
        href: "https://oa.upm.es/43350/1/TFM_XOANIAGO_SUAREZ_CANOSA.pdf",
      },
      {
        label: "slides",
        href: slidesTFMIago,
      },
      {
        label: "video",
        href: "https://youtu.be/NnIveZCbigk",
      },
    ],
  },
  {
    year: "2015",
    title: "Bachelor in Computer Science - Universidade da Coruña",
    project:
      "Bachelor project: Web application for the analysis of human behavior",
    links: [
      {
        label: "video",
        href: "https://www.youtube.com/watch?v=VtWA3Z4OhHQ",
      },
      {
        label: "source code",
        href: "https://github.com/iago-suarez/ancoweb-TFG",
      },
    ],
  },
];

export const courses = [
  {
    title: "Deep Learning",
    description:
      "Master's Programme in Digital Innovation: Data Science. (English)",
    href: deepLearningGuide,
  },
  {
    title: "Pattern Recognition",
    description: "Computer Engineering degree. (Spanish)",
    href: patternRecognitionGuide,
  },
];

export const advisees = [
  {
    year: "2023",
    student: "Lomas, Vanesa",
    title: "Detección de personas en imágenes omnidireccionales",
    type: ". Thesis (Master thesis).",
  },
  {
    year: "2021",
    student: "García-Siñeriz Sánchez, Ignacio",
    title: "Interfaz gráfica para el uso de Realidad Aumentada en Unity3D",
    href: "http://oa.upm.es/68051/1/TFG_IGNACIO_GARCIA_SINERIZ_SANCHEZ.pdf",
    type: ". Proyecto Fin de Carrera.",
  },
  {
    year: "2021",
    student: "Díaz Álvarez, Jorge",
    title: "Visión por computador para el uso de Realidad Aumentada en Unity3D",
    href: "http://oa.upm.es/68007/1/TFG_JORGE_DIAZ_ALVAREZ.pdf",
    type: ". Proyecto Fin de Carrera.",
  },
  {
    year: "2020",
    student: "Wei, Tingyun",
    title: "A multi-platform comparison of local feature description methods",
    href: "http://oa.upm.es/65861/1/TFM_TINGYUN_WEI.pdf",
    type: ". Thesis (Master thesis).",
  },
  {
    year: "2020",
    student: "Olivares Gil, Alicia",
    title: "Estudio sobre detectores y descriptores de segmentos rectilíneos",
    href: "http://oa.upm.es/63767/1/TFM_ALICIA_OLIVARES_GIL.pdf",
    type: ". Thesis (Master thesis)",
  },
  {
    year: "2019",
    student: "Cobo Cabornero, Alejandro",
    title: "Evaluación y optimización de un descriptor de características",
    href: "http://oa.upm.es/55778/1/TFG_ALEJANDRO_COBO_CABORNERO.pdf",
    type: ". Proyecto Fin de Carrera.",
  },
  {
    year: "2019",
    student: "Audante Ramos, Néstor Rafael",
    title:
      "Simulación de entornos urbanos para el aprendizaje de descriptores locales de apariencia",
    href: "http://oa.upm.es/56021/1/TFM_NESTOR_RAFAEL_AUDANTE_RAMOS.pdf",
    type: ". Thesis (Master thesis)",
  },
  {
    year: "2019",
    student: "Sfeir Malavé, Ghesn Daniel",
    title: "Learning highly efficient local image descriptors",
    href: "http://oa.upm.es/55889/1/TFM_GHESN_DANIEL_SFEIR_MALAVE.pdf",
    type: ". Thesis (Master thesis)",
  },
];

export const talks = [
  {
    title: "Extended Reality: Towards Spatial Intelligence",
    description: "Madrid Innovation Lab Summer Camp (2023).",
    links: [
      {
        label: "Summer Camp",
        href: "https://milmadrid.es/disfruta-el-verano-a-mil-summer-camp-2023/",
      },
      {
        label: "slides.pdf",
        href: summerCampMIL23,
      },
      {
        label: "slides.pptx",
        href: "https://docs.google.com/presentation/d/1EM4jQSoufcEDOPeYmybGYD3QeBP7XHYx/edit?usp=sharing&ouid=103357012295063844651&rtpof=true&sd=true",
      },
      {
        label: "video (spanish)",
        href: "https://youtu.be/vkUojbPE_3o",
      },
    ],
  },
  {
    title: "Sticking Points and Lines for Improved Image Matching",
    description: "International Computer Vision Summer School (ICVSS) 2022.",
    links: [
      {
        label: "poster",
        href: posterICVSS22IagoSuarez,
      },
    ],
  },
  {
    title: "Master Universitario en Vision Artificial (URJC) 2021, 2020",
    description: "Augmented Reality in Urban Environments Seminar.",
    links: [
      {
        label: "video",
        href: "https://youtu.be/zijWdXDjwb0",
      },
    ],
  },
  {
    title:
      "2019: 9th Iberian Conference on Pattern Recognition and Image Analysis (IbPRIA)",
    description: "BELID: Boosted Efficient Local Image Descriptor.",
    links: [
      {
        label: "slides",
        href: slidesIbPRIA19,
      },
    ],
  },
  {
    title:
      "2018 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)",
    description:
      "FSG: A statistical approach to line detection via fast segments grouping.",
    links: [
      {
        label: "slides",
        href: slidesIROS18,
      },
    ],
  },
  {
    title: "TEDx OviedoUniversity 2017",
    description: "The power of the Augmented Reality (Workshop Speaker)",
    links: [],
  },
];

export const awards = [
  {
    year: 2026,
    text: "Best Full Paper Award at CEIG 2026 for “DesigNet: Learning to Draw Vector Graphics as Designers Do”",
    links: [],
  },
  {
    text: "Excellent PhD Award, Computer Science Faculty, Universidad Politécnica de Madrid (January, 2024)",
    year: 2024,
    links: [
      {
        label: "recording",
        href: "https://youtu.be/lznCqRtA6TE?si=0ImUd6yYpzXWebI7&t=6047",
      },
    ],
  },
  {
    text: "Reading Group Competition Award. International Computer Vision Summer School (ICVSS), 2022",
    year: 2022,
    links: [],
  },
  {
    text: "Cum Laude PhD (November, 2021)",
    year: 2021,
    links: [],
  },
  {
    text: "Best Student Paper Award of ibPRIA 2019",
    year: 2019,
    links: [],
  },
  {
    text: "Best PhD Thesis Award in the ICT field of the Polytechnic University of Madrid (May, 2019)",
    year: 2019,
    links: [
      {
        label: "video",
        href: "https://youtu.be/pJN94oZgqWY",
      },
      {
        label: "poster",
        href: posterPhDSymposium19,
      },
    ],
  },
  {
    text: "Primer Premio al mejor Trabajo Fin de Grado de Soft. Libre (November, 2015)",
    year: 2015,
    links: [],
  },
];
