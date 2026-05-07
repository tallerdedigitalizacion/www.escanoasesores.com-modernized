export type PageSlug = "sobre-nosotros" | "servicios" | "nuestro-trabajo" | "abierto" | "equipo";

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const assetPath = (path: string) => `${basePath}${path}`;

export const contact = {
  phone: "916463111",
  phoneDisplay: "(+34) 916 463 111",
  email: "fiscal@escanoasesores.com",
  address: "CL Ávila 22 local 4, Móstoles, 28937.",
  mapSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976!2d1!3d1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCL+%C3%81vila+22+local+4%2C+M%C3%B3stoles%2C+28937.+!5e0!3m2!1ses!2sES!4v1777941826000",
  whatsapp: "https://wa.me/34916463111"
};

export const navigation = [
  { label: "Inicio", href: "/" },
  { label: "Sobre nosotros", href: "/sobre-nosotros/" },
  { label: "Servicios", href: "/servicios/" },
  { label: "Nuestro Trabajo", href: "/nuestro-trabajo/" },
  { label: "Abierto", href: "/abierto/" },
  { label: "Equipo", href: "/equipo/" }
];

export const services = [
  {
    title: "Asesoramiento en la creación de empresas y autónomos",
    text:
      "El asesoramiento en la creación de empresas y autónomos es esencial para garantizar un inicio exitoso en el mundo empresarial y una adecuada gestión de las obligaciones formales es esencial en su buen funcionamiento.",
    image: assetPath("/assets/service-company.jpeg")
  },
  {
    title: "Gestión y presentación de impuestos (IVA, IRPF, Sociedades, etc.)",
    text:
      "La correcta gestión y presentación de impuestos, como el IVA, IRPF y Sociedades, es primordial para cumplir con nuestras obligaciones fiscales y evitar posibles sanciones.",
    image: assetPath("/assets/service-tax.jpeg")
  },
  {
    title: "Elaboración de contabilidad y presentación de libros contables",
    text:
      "La correcta elaboración de la contabilidad y la presentación de los libros contables son fundamentales para mantener la transparencia y la organización en las finanzas de una empresa.",
    image: assetPath("/assets/service-accounting.jpeg")
  },
  {
    title: "Asesoramiento laboral y gestión de nóminas y Seguridad Social",
    text:
      "Nuestro servicio de asesoramiento laboral y gestión de nóminas y Seguridad Social garantiza el cumplimiento de todas las obligaciones legales y fiscales.",
    image: assetPath("/assets/service-labor.jpeg")
  },
  {
    title: "Realización de trámites administrativos ante organismos públicos",
    text:
      "Realizar los trámites administrativos ante los organismos públicos puede resultar tedioso, pero es necesario para cumplir con nuestras obligaciones y obtener los beneficios que nos corresponden.",
    image: assetPath("/assets/service-admin.jpeg")
  },
  {
    title: "Planificación y optimización fiscal",
    text:
      "La planificación y optimización fiscal son herramientas fundamentales para lograr una gestión eficiente y responsable de nuestros recursos financieros.",
    image: assetPath("/assets/service-planning.jpeg")
  }
];

export const team = [
  {
    name: "Amor Escaño",
    role: "Directora y Asesora fiscal",
    email: "amor@escanoasesores.com",
    initials: "AE"
  },
  {
    name: "Carmen Esteban",
    role: "Asesora contable",
    email: "sociedades@escanoasesores.com",
    initials: "CE"
  },
  {
    name: "María Pérez",
    role: "Administrativa",
    email: "fiscal@escanoasesores.com",
    initials: "MP"
  },
  {
    name: "Ana Coso",
    role: "Asesora laboral",
    email: "laboral@escanoasesores.com",
    initials: "AC"
  }
];

export const testimonials = [
  "Escaño Asesores ha sido un gran aliado para mi empresa desde que la contraté. Su equipo siempre está al día con las últimas normativas y me han ayudado a optimizar mis impuestos y a mantener una gestión contable impecable. Son expertos en su campo y siempre están dispuestos a resolver cualquier duda que tenga!",
  "Gracias a Escaño Asesores he podido centrarme en hacer crecer mi negocio sin preocuparme por los aspectos fiscales y contables! Su asesoramiento personalizado y su eficiencia en la gestión de trámites ha sido fundamental para el éxito de mi empresa. Sin duda, los recomiendo al 100%."
];

export const pages: Record<
  PageSlug,
  {
    title: string;
    eyebrow: string;
    description: string;
    image?: string;
    body?: string[];
  }
> = {
  "sobre-nosotros": {
    title: "Sobre nosotros",
    eyebrow: "Más de 40 años de experiencia",
    description:
      "En Escaño Asesores llevamos más de 40 años ofreciendo un servicio de asesoramiento integral a empresas y autónomos. Nuestro equipo de expertos está altamente especializado en las áreas fiscal, laboral, contable y administrativa, lo que nos permite brindar un servicio completo y personalizado a cada uno de nuestros clientes. Sabemos que cada empresa es única y requiere de un asesoramiento específico, por lo que nos comprometemos a ofrecer un seguimiento continuo y cercano para garantizar el éxito de su negocio.",
    image: assetPath("/assets/about-1.jpeg")
  },
  servicios: {
    title: "Servicios",
    eyebrow: "Asesoramiento integral",
    description:
      "Servicios de asesoramiento fiscal, laboral, contable y administrativo para empresas y autónomos.",
    image: assetPath("/assets/service-company.jpeg")
  },
  "nuestro-trabajo": {
    title: "Nuestro Trabajo",
    eyebrow: "Enfoque personalizado",
    description:
      "Escaño Asesores lleva más de 40 años ofreciendo un servicio de asesoramiento integral a empresas y autónomos. Gracias a su amplia experiencia en áreas fiscal, laboral, contable y administrativa, han logrado convertirse en un referente en el sector de la asesoría contable y fiscal. Lo que hace destacar a Escaño Asesores es su enfoque personalizado para cada cliente.",
    image: assetPath("/assets/work-meeting.jpeg"),
    body: [
      "En el mundo empresarial, las decisiones financieras y fiscales son fundamentales para el éxito de una empresa. Sin embargo, muchas veces estas áreas pueden resultar abrumadoras y complejas para los propietarios de negocios y autónomos. Es por eso que contar con un asesoramiento especializado y de confianza se convierte en una necesidad.",
      "En el mundo empresarial actual, una buena gestión contable y fiscal es esencial para el éxito de cualquier empresa o autónomo. Sin embargo, muchas veces estos aspectos pueden ser abrumadores y consumir una gran cantidad de tiempo y recursos. Es por ello que contar con el apoyo de expertos en la materia se ha vuelto imprescindible."
    ]
  },
  abierto: {
    title: "Abierto",
    eyebrow: "Horario y cita previa",
    description:
      "Lun - Jue: 8:30am - 14:30am y 15:30pm a 17:30pm. Vie: 8:30am - 14:30am."
  },
  equipo: {
    title: "Nuestro equipo",
    eyebrow: "Profesionales especializados",
    description:
      "Nuestro equipo de Escaño Asesores está formado por profesionales altamente cualificados y comprometidos con la excelencia en el asesoramiento empresarial. Con más de 40 años de experiencia, contamos con un profundo conocimiento en las áreas fiscal, laboral, contable y administrativa, lo que nos permite ofrecer un servicio integral y personalizado a cada uno de nuestros clientes."
  }
};
