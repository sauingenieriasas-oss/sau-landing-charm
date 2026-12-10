import aguaD from "@/assets/banner-agua-potable-escritorio.webp.asset.json";
import aguaM from "@/assets/banner-agua-potable-movil.webp.asset.json";
import asesoriaD from "@/assets/banner-asesoria-ambiental-escritorio.webp.asset.json";
import asesoriaM from "@/assets/banner-asesoria-ambiental-movil.webp.asset.json";
import lixD from "@/assets/banner-lixiviados-escritorio.webp.asset.json";
import lixM from "@/assets/banner-lixiviados-movil.webp.asset.json";

// Orden del carrusel. Falta el banner 2 (optimización PTAR): agregarlo aquí cuando llegue.
export const HERO_BANNERS = [
  {
    id: "agua-potable",
    href: "/contacto?servicio=agua-potable",
    desktop: aguaD.url,
    mobile: aguaM.url,
    alt: "Agua más clara sin cambiar tu planta: optimización de PTAP con test de jarras – SAU Ingeniería",
  },
  {
    id: "lixiviados",
    href: "/contacto?servicio=lixiviados",
    desktop: lixD.url,
    mobile: lixM.url,
    alt: "Tratamiento de lixiviados: optimizamos tu PTL con coagulantes formulados para cada necesidad – SAU Ingeniería",
  },
  {
    id: "asesoria-ambiental",
    href: "/contacto?servicio=asesoria-ambiental",
    desktop: asesoriaD.url,
    mobile: asesoriaM.url,
    alt: "Asesoría y cumplimiento ambiental: permisos, licencias, requerimientos y procesos sancionatorios – SAU Ingeniería",
  },
];

/** Valor del parámetro ?servicio= → título de la opción del formulario. */
export const SERVICE_PARAM_TO_OPTION: Record<string, string> = {
  "agua-potable": "Tratamiento de agua potable",
  "optimizacion-ptap-ptar": "Optimización de PTAP y PTAR",
  "asesoria-ambiental": "Asesoría y cumplimiento ambiental",
  lixiviados: "Tratamiento de lixiviados",
};
