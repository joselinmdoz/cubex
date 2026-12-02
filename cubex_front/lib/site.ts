export const site = {
  name: "CUBEX",
  phoneDisplay: "63229500",
  phoneInternational: "+53 63229500",
  phoneHref: "tel:+5363229500",
  whatsappNumber: "5363229500",
  email: "qbexgs@gmail.com",
  address: "Calle 1 #13 entre J Espinosa y Cristino Barreda",
  description:
    "Alimentos, productos de aseo, electrodomésticos y combos para tu familia en Cuba. Elige desde el exterior o desde Cuba y coordina todo por WhatsApp.",
};

export const whatsappUrl = (message?: string) => {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.address}, Cuba`
)}`;

export const navItems = [
  { label: "Productos", href: "/#productos" },
  { label: "Combos", href: "/#combos" },
  { label: "Cómo funciona", href: "/#como-funciona" },
  { label: "Preguntas", href: "/#preguntas" },
  { label: "Contacto", href: "/#contacto" },
];

export const categories = [
  {
    index: "01",
    tag: "Despensa",
    title: "Alimentos",
    description:
      "Arroz, aceite, café, leche, enlatados y lo que no puede faltar en la despensa.",
    image: "/images/alimentos.jpg",
    alt: "Granos de arroz como ejemplo de productos de despensa",
    message:
      "Hola, quiero información sobre alimentos para mi familia en Cuba.",
    wide: true,
  },
  {
    index: "02",
    tag: "Hogar",
    title: "Aseo y hogar",
    description:
      "Limpieza, cuidado personal y esos detalles que mantienen la casa en orden.",
    image: "/images/aseo.jpg",
    alt: "Baño limpio y ordenado como ejemplo de productos de aseo para el hogar",
    message:
      "Hola, quiero información sobre productos de aseo y hogar para mi familia.",
    wide: false,
  },
  {
    index: "03",
    tag: "Equipos",
    title: "Electrodomésticos",
    description:
      "Pequeños equipos para cocinar, conservar y hacer más fácil el día a día.",
    image: "/images/electrodomesticos.jpg",
    alt: "Horno eléctrico pequeño como ejemplo de electrodomésticos disponibles",
    message:
      "Hola, quiero información sobre electrodomésticos para mi familia.",
    wide: false,
  },
  {
    index: "04",
    tag: "Listo para ajustar",
    title: "Combos",
    description:
      "Una base lista para ajustar: quita lo que no usen y agrega lo que falte.",
    image: "/images/combos-family.jpg",
    alt: "Bolsas de compra con alimentos y productos para una familia",
    message: "Hola, quiero información sobre los combos de CUBEX.",
    wide: true,
  },
];

export const combos = [
  {
    index: "01",
    tag: "Para empezar la semana",
    title: "Despensa esencial",
    items: ["Arroz", "Aceite", "Azúcar", "Café", "Leche", "Enlatados"],
    message:
      "Hola, me interesa el combo Despensa esencial. Quiero conocer disponibilidad y precio.",
  },
  {
    index: "02",
    tag: "Para tener la casa a punto",
    title: "Hogar y aseo",
    items: [
      "Jabón",
      "Detergente",
      "Pasta dental",
      "Papel",
      "Productos de limpieza",
    ],
    message:
      "Hola, me interesa el combo Hogar y aseo. Quiero conocer disponibilidad y precio.",
  },
  {
    index: "03",
    tag: "Para equipar la cocina",
    title: "Cocina y equipos",
    items: ["Olla arrocera", "Sartén", "Vajilla", "Utensilios"],
    message:
      "Hola, me interesa el combo Cocina y equipos. Quiero conocer disponibilidad y precio.",
  },
];

export const steps = [
  {
    index: "01",
    title: "Cuéntanos qué necesitas",
    description:
      "Escríbenos por WhatsApp con tu lista, un combo o solo una idea. Si no sabes por dónde empezar, te ayudamos a armarlo.",
  },
  {
    index: "02",
    title: "Confirmamos disponibilidad y total",
    description:
      "Revisamos lo que hay, ajustamos el combo si hace falta y te pasamos el detalle con el precio. Todo claro antes de pagar.",
  },
  {
    index: "03",
    title: "Coordinamos la entrega",
    description:
      "Acordamos contigo el pago y la forma de entrega. Tu familia solo tiene que esperar su pedido.",
  },
];

export const benefits = [
  {
    title: "Atención directa",
    description: "Una persona real al otro lado de WhatsApp.",
    icon: "chat" as const,
  },
  {
    title: "Desde el exterior",
    description: "Pensado para quienes compran a distancia.",
    icon: "globe" as const,
  },
  {
    title: "Combos ajustables",
    description: "Quita, agrega y cambia cantidades.",
    icon: "box" as const,
  },
  {
    title: "Punto de atención",
    description: site.address + ", Cuba.",
    icon: "pin" as const,
  },
];

export const faqs = [
  {
    question: "¿Cómo hago un pedido?",
    answer:
      "Escríbenos por WhatsApp al 63229500 o usa el formulario de esta página. Cuéntanos qué necesitas y desde dónde escribes; te respondemos con disponibilidad y total.",
  },
  {
    question: "¿Puedo pagar desde el exterior?",
    answer:
      "Sí. Coordinamos el pago contigo por WhatsApp. Al confirmar tu pedido te indicamos las opciones disponibles según el caso.",
  },
  {
    question: "¿Por qué no aparecen los precios?",
    answer:
      "Los precios dependen de la disponibilidad y de lo que incluya el combo. Antes de cerrar el pedido te confirmamos el total por WhatsApp.",
  },
  {
    question: "¿Qué incluye un combo?",
    answer:
      "Cada combo es una referencia. Puedes quitar productos, cambiar cantidades o agregar lo que tu familia necesite. Lo ajustamos contigo antes de confirmar.",
  },
  {
    question: "¿Cómo se coordina la entrega?",
    answer:
      "Al confirmar el pedido acordamos contigo la forma y el lugar de entrega. Si estás fuera de Cuba, coordinamos directamente con la persona que recibe.",
  },
  {
    question: "¿Puedo pedir algo que no está en la página?",
    answer:
      "Sí. La página muestra una parte de lo que ofrecemos. Escríbenos con lo que buscas y revisamos si está disponible.",
  },
  {
    question: "¿Dónde están ubicados?",
    answer:
      "En Calle 1 #13 entre J Espinosa y Cristino Barreda, Cuba. Escríbenos antes de visitarnos para confirmar atención y disponibilidad.",
  },
];

export const audience = {
  exterior: {
    eyebrow: "Si estás fuera de Cuba",
    title: "Compra a distancia, sin perder el hilo.",
    description:
      "Escríbenos desde cualquier país. Revisamos tu pedido, te confirmamos el total y coordinamos la entrega con tu familia. Todo pasa por el mismo chat.",
    bullets: [
      "Elige productos sueltos o un combo.",
      "Coordina el pago desde el exterior.",
      "Nosotros hablamos con tu familia para entregar.",
    ],
    cta: "Empezar mi pedido",
    message:
      "Hola, estoy fuera de Cuba y quiero hacer un pedido para mi familia.",
    image: "/images/entrega.jpg",
    alt: "Cajas apiladas en un vehículo de entrega",
  },
  cuba: {
    eyebrow: "Si estás en Cuba",
    title: "Ven a CUBEX o escríbenos.",
    description:
      "Si estás en Cuba, puedes coordinar tu pedido por WhatsApp o visitarnos en nuestro punto de atención. Revisamos disponibilidad contigo y armamos lo que necesitas.",
    bullets: [
      "Atención por WhatsApp o en persona.",
      "Pedidos sueltos o combos ajustados.",
      "Coordinamos contigo la forma de entrega.",
    ],
    cta: "Escribir por WhatsApp",
    message: "Hola, estoy en Cuba y quiero coordinar un pedido con CUBEX.",
    image: "/images/combos.jpg",
    alt: "Productos de despensa extendidos sobre una superficie clara",
  },
};

export const formOptions = {
  places: ["Estoy fuera de Cuba", "Estoy en Cuba", "Prefiero decirlo por chat"],
  interests: [
    "Alimentos",
    "Aseo y hogar",
    "Electrodomésticos",
    "Un combo",
    "Otra cosa",
  ],
};
