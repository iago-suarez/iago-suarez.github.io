import gA10AZ1030008562S202021 from "../../documents/GA_10AZ_103000856_2S_2020-21.pdf";
import gA10II1050000591S202021 from "../../documents/GA_10II_105000059_1S_2020-21.pdf";

export default function Teaching() {
  return (
    <section
      id="teaching"
      className="px-4 md:px-10 lg:px-20 section-spacing bg-secondary-900"
    >
      <div className="max-w-6xl mx-auto">
        <div className="section-heading">
          <h2 className="font-heading text-3xl md:text-5xl font-semibold text-background-50">
            {"Teaching"}
          </h2>
        </div>
        <p className="text-background-200 mb-5">
          {"Teaching assistant in the following courses (2019 - 2021):"}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-14">
          <a
            href={gA10AZ1030008562S202021}
            target="_blank"
            rel="noreferrer"
            className="group p-6 rounded-2xl bg-secondary-800 hover:bg-secondary-700 transition-colors cursor-pointer"
          >
            <div className="w-11 h-11 flex items-center justify-center rounded-full bg-primary-500 text-background-50 mb-4">
              <i className="ri-book-open-line text-xl"></i>
            </div>
            <h3 className="font-heading text-xl text-background-50 font-semibold">
              {"Deep Learning"}
            </h3>
            <p className="text-sm text-background-300 mt-1">
              {
                "Master's Programme in Digital Innovation: Data Science. (English)"
              }
            </p>
            <span className="inline-flex items-center gap-1 mt-4 text-sm text-primary-300 whitespace-nowrap">
              {"Learning Guide "}
              <i className="ri-arrow-right-up-line"></i>
            </span>
          </a>
          <a
            href={gA10II1050000591S202021}
            target="_blank"
            rel="noreferrer"
            className="group p-6 rounded-2xl bg-secondary-800 hover:bg-secondary-700 transition-colors cursor-pointer"
          >
            <div className="w-11 h-11 flex items-center justify-center rounded-full bg-primary-500 text-background-50 mb-4">
              <i className="ri-book-open-line text-xl"></i>
            </div>
            <h3 className="font-heading text-xl text-background-50 font-semibold">
              {"Pattern Recognition"}
            </h3>
            <p className="text-sm text-background-300 mt-1">
              {"Computer Engineering degree. (Spanish)"}
            </p>
            <span className="inline-flex items-center gap-1 mt-4 text-sm text-primary-300 whitespace-nowrap">
              {"Learning Guide "}
              <i className="ri-arrow-right-up-line"></i>
            </span>
          </a>
        </div>
        <p className="text-background-200 mb-5">
          {"Advisor of the following Bachelor and Master projects:"}
        </p>
        <ul className="divide-y divide-secondary-700 border-y border-secondary-700">
          <li className="py-4 grid grid-cols-1 md:grid-cols-[80px_240px_1fr] gap-1 md:gap-4">
            <span className="font-label text-xs text-primary-300 pt-1">
              {"2023"}
            </span>
            <span className="font-semibold text-background-50 text-sm">
              {"Lomas, Vanesa"}
            </span>
            <span className="text-sm text-background-300">
              <span className="text-background-100">
                {"Detección de personas en imágenes omnidireccionales"}
              </span>
              {". Thesis (Master thesis)."}
            </span>
          </li>
          <li className="py-4 grid grid-cols-1 md:grid-cols-[80px_240px_1fr] gap-1 md:gap-4">
            <span className="font-label text-xs text-primary-300 pt-1">
              {"2021"}
            </span>
            <span className="font-semibold text-background-50 text-sm">
              {"García-Siñeriz Sánchez, Ignacio"}
            </span>
            <span className="text-sm text-background-300">
              <a
                href="http://oa.upm.es/68051/1/TFG_IGNACIO_GARCIA_SINERIZ_SANCHEZ.pdf"
                target="_blank"
                rel="noreferrer"
                className="text-background-100 hover:text-primary-300 underline underline-offset-2 cursor-pointer"
              >
                {
                  "Interfaz gráfica para el uso de Realidad Aumentada en Unity3D"
                }
              </a>
              {". Proyecto Fin de Carrera."}
            </span>
          </li>
          <li className="py-4 grid grid-cols-1 md:grid-cols-[80px_240px_1fr] gap-1 md:gap-4">
            <span className="font-label text-xs text-primary-300 pt-1">
              {"2021"}
            </span>
            <span className="font-semibold text-background-50 text-sm">
              {"Díaz Álvarez, Jorge"}
            </span>
            <span className="text-sm text-background-300">
              <a
                href="http://oa.upm.es/68007/1/TFG_JORGE_DIAZ_ALVAREZ.pdf"
                target="_blank"
                rel="noreferrer"
                className="text-background-100 hover:text-primary-300 underline underline-offset-2 cursor-pointer"
              >
                {
                  "Visión por computador para el uso de Realidad Aumentada en Unity3D"
                }
              </a>
              {". Proyecto Fin de Carrera."}
            </span>
          </li>
          <li className="py-4 grid grid-cols-1 md:grid-cols-[80px_240px_1fr] gap-1 md:gap-4">
            <span className="font-label text-xs text-primary-300 pt-1">
              {"2020"}
            </span>
            <span className="font-semibold text-background-50 text-sm">
              {"Wei, Tingyun"}
            </span>
            <span className="text-sm text-background-300">
              <a
                href="http://oa.upm.es/65861/1/TFM_TINGYUN_WEI.pdf"
                target="_blank"
                rel="noreferrer"
                className="text-background-100 hover:text-primary-300 underline underline-offset-2 cursor-pointer"
              >
                {
                  "A multi-platform comparison of local feature description methods"
                }
              </a>
              {". Thesis (Master thesis)."}
            </span>
          </li>
          <li className="py-4 grid grid-cols-1 md:grid-cols-[80px_240px_1fr] gap-1 md:gap-4">
            <span className="font-label text-xs text-primary-300 pt-1">
              {"2020"}
            </span>
            <span className="font-semibold text-background-50 text-sm">
              {"Olivares Gil, Alicia"}
            </span>
            <span className="text-sm text-background-300">
              <a
                href="http://oa.upm.es/63767/1/TFM_ALICIA_OLIVARES_GIL.pdf"
                target="_blank"
                rel="noreferrer"
                className="text-background-100 hover:text-primary-300 underline underline-offset-2 cursor-pointer"
              >
                {
                  "Estudio sobre detectores y descriptores de segmentos rectilíneos"
                }
              </a>
              {". Thesis (Master thesis)"}
            </span>
          </li>
          <li className="py-4 grid grid-cols-1 md:grid-cols-[80px_240px_1fr] gap-1 md:gap-4">
            <span className="font-label text-xs text-primary-300 pt-1">
              {"2019"}
            </span>
            <span className="font-semibold text-background-50 text-sm">
              {"Cobo Cabornero, Alejandro"}
            </span>
            <span className="text-sm text-background-300">
              <a
                href="http://oa.upm.es/55778/1/TFG_ALEJANDRO_COBO_CABORNERO.pdf"
                target="_blank"
                rel="noreferrer"
                className="text-background-100 hover:text-primary-300 underline underline-offset-2 cursor-pointer"
              >
                {
                  "Evaluación y optimización de un descriptor de características"
                }
              </a>
              {". Proyecto Fin de Carrera."}
            </span>
          </li>
          <li className="py-4 grid grid-cols-1 md:grid-cols-[80px_240px_1fr] gap-1 md:gap-4">
            <span className="font-label text-xs text-primary-300 pt-1">
              {"2019"}
            </span>
            <span className="font-semibold text-background-50 text-sm">
              {"Audante Ramos, Néstor Rafael"}
            </span>
            <span className="text-sm text-background-300">
              <a
                href="http://oa.upm.es/56021/1/TFM_NESTOR_RAFAEL_AUDANTE_RAMOS.pdf"
                target="_blank"
                rel="noreferrer"
                className="text-background-100 hover:text-primary-300 underline underline-offset-2 cursor-pointer"
              >
                {
                  "Simulación de entornos urbanos para el aprendizaje de descriptores locales de apariencia"
                }
              </a>
              {". Thesis (Master thesis)"}
            </span>
          </li>
          <li className="py-4 grid grid-cols-1 md:grid-cols-[80px_240px_1fr] gap-1 md:gap-4">
            <span className="font-label text-xs text-primary-300 pt-1">
              {"2019"}
            </span>
            <span className="font-semibold text-background-50 text-sm">
              {"Sfeir Malavé, Ghesn Daniel"}
            </span>
            <span className="text-sm text-background-300">
              <a
                href="http://oa.upm.es/55889/1/TFM_GHESN_DANIEL_SFEIR_MALAVE.pdf"
                target="_blank"
                rel="noreferrer"
                className="text-background-100 hover:text-primary-300 underline underline-offset-2 cursor-pointer"
              >
                {"Learning highly efficient local image descriptors"}
              </a>
              {". Thesis (Master thesis)"}
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
