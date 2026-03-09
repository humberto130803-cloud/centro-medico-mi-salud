export const siteConfig = {
  businessName: "Centro Médico Mi Salud",
  tagline: "Tu salud, nuestra prioridad — Atención médica 24 horas",
  phone: "399-6636",
  whatsapp: "6881-4633",
  whatsappLink: "https://wa.me/50768814633?text=Hola%2C%20me%20gustar%C3%ADa%20obtener%20información%20sobre%20sus%20servicios",
  whatsappLinkSimple: "https://wa.me/50768814633",
  instagram: "https://www.instagram.com/c.m.misalud",
  instagramHandle: "@c.m.misalud",
  address: "El Parador, Ciudad de Panamá, Provincia de Panamá",
  hours: "Abierto las 24 horas (Sede Parador)",
  logo: "/logo.jpg",

  branches: [
    { name: "Parador (Sede Principal)", phone: "399-6636", cell: "6881-4633", hours: "24 horas", isMain: true },
    { name: "Mañanitas", phone: "399-6717", cell: null, hours: "Horario regular" },
    { name: "24 de Diciembre", phone: "384-3604", cell: null, hours: "Horario regular" },
    { name: "Brisas del Golf", phone: "391-9098", cell: "6368-6244", hours: "8:00am – 5:00pm" },
    { name: "Los Andes", phone: "309-8289", cell: "6659-2059", hours: "9:00am – 5:00pm" },
    { name: "San Miguelito", phone: null, cell: null, hours: "Próximamente", comingSoon: true },
  ],

  services: [
    {
      title: "Medicina General",
      description: "Atención médica general las 24 horas del día en nuestra sede principal. Sin cita previa.",
      icon: "FaStethoscope",
    },
    {
      title: "Ortopedia",
      description: "Consulta, procedimientos, evaluación, seguimiento y terapia ortopédica con especialistas.",
      icon: "FaBone",
    },
    {
      title: "Ginecología",
      description: "Cuidado integral de la salud femenina con profesionales dedicados.",
      icon: "FaFemale",
    },
    {
      title: "Psicología",
      description: "Consulta, certificados de buena salud mental, evaluación psicológica y terapia.",
      icon: "FaBrain",
    },
    {
      title: "Laboratorio Clínico",
      description: "Hemograma, glucosa, urianálisis, perfil lipídico, VIH, VDRL y más. ¡Sin cita previa!",
      icon: "FaFlask",
    },
    {
      title: "Urgencias",
      description: "Atención de emergencias: mordeduras, heridas y más. Disponible las 24 horas.",
      icon: "FaAmbulance",
    },
  ],

  promos: [
    {
      title: "Exámenes Generales",
      price: "$25",
      items: ["Hemograma", "Glucosa", "Urianálisis", "Parasitología en heces", "Colesterol", "Triglicéridos", "Ácido úrico"],
    },
    {
      title: "Perfil Lipídico",
      price: "$20",
      items: ["Colesterol", "Triglicéridos", "HDL", "LDL"],
      badge: "¡Sin cita previa!",
    },
    {
      title: "Paquete Matrimonial",
      price: "$50",
      items: ["Hemograma", "VDRL", "Urianálisis", "Electroforesis de Hb", "Colesterol", "VIH", "Certificado prenupcial"],
      badge: "¡Precio por pareja!",
    },
  ],

  reviews: [
    {
      name: "ItsBryanTM",
      rating: 5,
      text: "Fui a la Clínica porque un perro me mordió y me atendieron súper excelente, las 2 jóvenes fueron muy amables conmigo.",
    },
    {
      name: "Evelyn Linares Pérez",
      rating: 4,
      text: "Tiene buena atención y es bastante económica.",
    },
  ],

  faq: [
    {
      q: "¿Necesito cita previa para el laboratorio?",
      a: "No, nuestro laboratorio clínico atiende sin cita previa. Solo preséntese en cualquiera de nuestras sucursales.",
    },
    {
      q: "¿Cuál es el horario de la sede principal?",
      a: "Nuestra sede en El Parador atiende las 24 horas del día, los 7 días de la semana, incluyendo feriados.",
    },
    {
      q: "¿Qué incluye el paquete de exámenes generales?",
      a: "Incluye hemograma, glucosa, urianálisis, parasitología en heces, colesterol, triglicéridos y ácido úrico, todo por solo $25.",
    },
    {
      q: "¿Atienden emergencias?",
      a: "Sí, en nuestra sede principal (El Parador) atendemos urgencias y emergencias las 24 horas.",
    },
    {
      q: "¿Cuántas sucursales tienen?",
      a: "Contamos con 5 sucursales activas en Ciudad de Panamá: Parador, Mañanitas, 24 de Diciembre, Brisas del Golf y Los Andes. Próximamente abriremos en San Miguelito.",
    },
    {
      q: "¿Cómo puedo agendar una consulta con un especialista?",
      a: "Puede contactarnos por WhatsApp al 6881-4633 para consultar la disponibilidad de nuestros especialistas en ortopedia, ginecología y psicología.",
    },
  ],
};
