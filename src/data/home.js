// Portfolio content from the approved new_look design.
import React from "react";
import lightGlueStick from "../images/LightGlueStick.jpg";
import wireframeDetector from "../images/WireframeDetector.gif";
import gluestick from "../images/gluestick.gif";
import eLSED from "../images/ELSED.jpg";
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

export const publications = [
  {
    title:
      "LightGlueStick: a Fast and Robust Glue for Joint Point-Line Matching",
    image: lightGlueStick,
    year: "2025",
    venue: "ICCV 2025 Workshops",
    authors: (
      <p className="mt-2 text-sm text-foreground-600">
        {
          "Ubingazhibov, A., Pautrat, R., Suárez, I., Liu, S., Pollefeys, M., & Larsson, V. (2025)"
        }
      </p>
    ),
    description: (
      <p className="text-xs md:text-sm text-foreground-500 italic">
        <span className="not-italic font-medium">{"ICCV 2025 Workshops"}</span>
        {" (CroCoDL)."}
      </p>
    ),
    links: [
      {
        label: "Paper",
        href: "https://openaccess.thecvf.com/content/ICCV2025W/CroCoDL/papers/Ubingazhibov_LightGlueStick_a_Fast_and_Robust_Glue_for_Joint_Point-Line_Matching_ICCVW_2025_paper.pdf",
      },
      { label: "Code", href: "https://github.com/aubingazhib/LightGlueStick" },
    ],
  },
  {
    title: "Learning to Detect and Describe a Wireframe",
    image: wireframeDetector,
    year: "2025",
    venue: "IbPRIA 2025",
    authors: (
      <p className="mt-2 text-sm text-foreground-600">
        {"Ferre, I., Baumela, L., & Suárez, I. (2025)"}
      </p>
    ),
    description: (
      <p className="text-xs md:text-sm text-foreground-500 italic">
        <span className="not-italic font-medium">{"IbPRIA 2025"}</span>
        {". Accepted manuscript."}
      </p>
    ),
    links: [
      {
        label: "Paper",
        href: "https://github.com/iferfra/wireframe-detector/blob/main/paper/Learning%20to%20Detect%20and%20Describe%20a%20Wireframe.pdf",
      },
      { label: "Code", href: "https://github.com/iferfra/wireframe-detector" },
      {
        label: "Demo",
        href: "https://huggingface.co/spaces/iferfra/wireframe-detector",
      },
      { label: "DOI", href: "https://doi.org/10.1007/978-3-031-99565-1_28" },
    ],
  },
  {
    title:
      "GlueStick: Robust Image Matching by Sticking Points and Lines Together",
    image: gluestick,
    year: "2023",
    venue: "ICCV 2023",
    authors: (
      <p className="mt-2 text-sm text-foreground-600">
        {"Pautrat, R.*, Suárez, I.*, Yu, Y., Pollefeys, M., Larsson, V. (2023)"}
      </p>
    ),
    description: (
      <p className="text-xs md:text-sm text-foreground-500 italic">
        <span className="not-italic font-medium">{"ICCV 2023"}</span>
        {". *Equal contribution."}
      </p>
    ),
    links: [
      { label: "Paper", href: "https://arxiv.org/pdf/2304.02008.pdf" },
      { label: "Code", href: "https://github.com/cvg/GlueStick" },
      { label: "Project page", href: "https://iago-suarez.com/gluestick" },
      {
        label: "Colab Demo",
        href: "https://colab.research.google.com/github/cvg/GlueStick/blob/main/gluestick_matching_demo.ipynb",
      },
    ],
  },
  {
    title: "ELSED: Enhanced Line SEgment Drawing",
    image: eLSED,
    year: "2022",
    venue: "Pattern Recognition",
    authors: (
      <p className="mt-2 text-sm text-foreground-600">
        {"Suárez, I., Buenaposada, J. M., & Baumela, L. (2022)"}
      </p>
    ),
    description: (
      <p className="text-xs md:text-sm text-foreground-500 italic">
        <span className="not-italic font-medium">{"Pattern Recognition"}</span>
        {", 127, 108619."}
      </p>
    ),
    links: [
      {
        label: "Paper",
        href: "https://www.sciencedirect.com/science/article/pii/S0031320322001005/pdfft?md5=30d73760c68b632196efe2f0a1745a94&pid=1-s2.0-S0031320322001005-main.pdf",
      },
      { label: "Code (C++)", href: "https://github.com/iago-suarez/ELSED" },
      { label: "DOI", href: "https://doi.org/10.1016/j.patcog.2022.108619" },
      { label: "Project page", href: "/elsed" },
    ],
  },
  {
    title:
      "Revisiting Binary Local Image Description for Resource Limited Devices",
    image: imgRAL21,
    year: "2021",
    venue: "IEEE Robotics and Automation Letters",
    authors: (
      <p className="mt-2 text-sm text-foreground-600">
        {"Suárez, I., Buenaposada, J. M., & Baumela, L. (2021)"}
      </p>
    ),
    description: (
      <p className="text-xs md:text-sm text-foreground-500 italic">
        <span className="not-italic font-medium">
          {"IEEE Robotics and Automation Letters"}
        </span>
        {", 6(4), 8317-8324."}
      </p>
    ),
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2108.08380" },
      {
        label: "Code (C++)",
        href: "https://github.com/iago-suarez/efficient-descriptors",
      },
      { label: "DOI", href: "https://doi.org/10.1109/LRA.2021.3107024" },
      {
        label: "Project page",
        href: "https://iago-suarez.com/efficient-descriptors",
      },
      { label: "Video", href: "https://youtu.be/3WxjxPjDGSQ" },
    ],
  },
  {
    title: "BEBLID: Boosted efficient binary local image descriptor",
    image: beblidImg,
    year: "2020",
    venue: "Pattern Recognition Letters",
    authors: (
      <p className="mt-2 text-sm text-foreground-600">
        {"Suárez, I., Sfeir, G., Buenaposada, J. M., & Baumela, L. (2020)."}
      </p>
    ),
    description: (
      <p className="text-xs md:text-sm text-foreground-500 italic">
        <span className="not-italic font-medium">
          {"Pattern Recognition Letters"}
        </span>
        {", 133, 366-372."}
      </p>
    ),
    links: [
      {
        label: "Paper",
        href: "http://www.dia.fi.upm.es/~pcr/publications/PRL_2020_web_BEBLID.pdf",
      },
      { label: "Code (C++)", href: "https://github.com/iago-suarez/BEBLID" },
      {
        label: "Python OpenCV Tutorial",
        href: "https://towardsdatascience.com/improving-your-image-matching-results-by-14-with-one-line-of-code-b72ae9ca2b73",
      },
      { label: "DOI", href: "https://doi.org/10.1016/j.patrec.2020.04.005" },
    ],
  },
  {
    title: "BELID: Boosted efficient local image descriptor",
    image: belidImg,
    year: "2019",
    venue:
      "Iberian Conference on Pattern Recognition and Image Analysis (IbPRIA)",
    authors: (
      <p className="mt-2 text-sm text-foreground-600">
        {
          "Suárez, I., Sfeir, G., Buenaposada, J. M., & Baumela, L. (2019, July)"
        }
      </p>
    ),
    description: (
      <p className="text-xs md:text-sm text-foreground-500 italic">
        <span className="not-italic font-medium">
          {
            "Iberian Conference on Pattern Recognition and Image Analysis (IbPRIA)"
          }
        </span>
        {" (pp. 449-460)."}
      </p>
    ),
    links: [
      {
        label: "Paper",
        href: "http://www.dia.fi.upm.es/~pcr/publications/ibpria2019.pdf",
      },
      { label: "DOI", href: "https://doi.org/10.1007/978-3-030-31332-6_39" },
    ],
  },
  {
    title:
      "FSG: A statistical approach to line detection via fast segments grouping",
    image: fsgIros18,
    year: "2018",
    venue: "International Conference on Intelligent Robots and Systems (IROS)",
    authors: (
      <p className="mt-2 text-sm text-foreground-600">
        {
          "Suárez, I., Muñoz, E., Buenaposada, J. M., & Baumela, L. (2018, October)"
        }
      </p>
    ),
    description: (
      <p className="text-xs md:text-sm text-foreground-500 italic">
        <span className="not-italic font-medium">
          {"International Conference on Intelligent Robots and Systems (IROS)"}
        </span>
        {" (pp. 97-102)."}
      </p>
    ),
    links: [
      {
        label: "Paper",
        href: "http://www.dia.fi.upm.es/~pcr/publications/iros2018.pdf",
      },
      { label: "Code (C++)", href: "https://github.com/iago-suarez/FSG" },
      { label: "DOI", href: "https://doi.org/10.1109/IROS.2018.8594434" },
      { label: "Dataset", href: "https://github.com/graffter/fsg-benchmark" },
      { label: "Video", href: "https://www.youtube.com/watch?v=RknriYhmeUI" },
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
      { label: "Webpage", href: "https://mlcircle.org/" },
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
      { label: "Apolo AI", href: "https://www.apoloai.com/" },
      { label: "Cardia", href: "https://cardia.ai/" },
      { label: "Video", href: cardiaDemo },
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
      { label: "Project 1", href: "https://youtu.be/gJum_Qv_Ws8" },
      { label: "Project 2", href: "https://youtu.be/74K1lK3kQJM" },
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
      { label: "Webpage", href: "http://www.thegraffter.com/en/" },
      {
        label: "Videos",
        href: "https://www.youtube.com/channel/UCaA4tTBqW6Wbkxz1Ep-4szw",
      },
      { label: "Demo Video", href: "https://youtu.be/XIBLZUiOKmc" },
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
      { label: "Webpage", href: "https://www.bookkercorp.com/" },
      { label: "Video 1", href: "https://youtu.be/hM3mOG7bLEU" },
      { label: "Video 2", href: "https://youtu.be/pYOwr3o-AWY" },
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
      { label: "Webpage", href: "https://www.whitemirror.es/" },
      { label: "Online Demo", href: "https://iago-suarez.com/wool-ar/" },
    ],
  },
];
