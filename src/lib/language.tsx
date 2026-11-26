"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Language = "en" | "es";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: keyof typeof translations.en) => string;
};

const translations = {
  en: {
    // Header / nav
    navAbout: "About",
    navWhyUs: "Approach",
    navServices: "Services",
    navProducts: "Shop",
    navTestimonials: "Reviews",
    navContact: "Contact",
    goToCart: "Go to Cart",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    shoppingCart: "Shopping Cart",
    languageLabel: "Language",

    // Hero (dataSite.subtitle / description, real copy)
    heroEyebrow: "Hygiene & Cleaning Consulting + Retail",
    heroCta: "Browse Products",
    heroSecondaryCta: "Our Services",
    heroCaption: "A clean record, verified.",

    // Intro / stats band (legacy CleaningRetailIntro.js — real copy, not in
    // dataSite, used here per migration-notes permission)
    introEyebrow: "Excellence in Cleaning Retail",
    introHeading: "Driving Success in Your Cleaning Supply Store",
    introParagraph:
      "In a competitive market, efficient management is crucial. We help retailers make strategic decisions that optimize operations, enhance the customer experience, and drive sustainable growth.",
    introQuote: "We develop custom retail strategies for your business.",
    introCta: "About Us",
    introCoreServicesLabel: "Core Services",
    introStatsLabel: "Track Record",

    // About / Cornerstones (dataSite.info, 5 real items)
    aboutEyebrow: "Who We Are",
    aboutHeading: "The Cornerstones of Our Business",
    aboutParagraph:
      "From the materials we source to the clients we serve, every detail is logged and accounted for in how we run this business.",

    // Why choose us / "Core Pillars" tabs (legacy InfoSection.js — real
    // copy, not in dataSite)
    whyUsEyebrow: "Explore Our Core Pillars",
    whyUsHeading: "Four Fields, One Standard",
    whyUsParagraph:
      "Discover the foundational elements of our business, from expert consulting to our commitment to quality.",

    // Benefits (legacy BenefitsSection.js — real copy, not in dataSite)
    benefitsEyebrow: "The Benefits",
    benefitsHeading:
      "We Can Strategically Enhance Your Retail Business Together",

    // Services (dataSite.services, 5 real items)
    servicesEyebrow: "What We Offer",
    servicesHeading: "Our Professional Services",
    servicesParagraph:
      "Consulting, audits, training, and distribution — the full chain from assessment to the products on the shelf.",

    // Products / additionals (dataSite.products, 13 items split by
    // product_type)
    productsEyebrow: "Shop",
    productsHeading: "Cleaning Products",
    productsParagraph:
      "Professional-grade supplies for industrial, institutional, hospitality, and domestic use — in stock and ready to order.",
    additionalsEyebrow: "Advisory Services",
    additionalsHeading: "Consulting & Program Development",
    additionalsParagraph:
      "Beyond the shelf: audits, equipment guidance, and custom cleaning programs built around your facility.",
    addToCart: "Add to Cart",
    removeFromCart: "Remove from Cart",
    inCart: "In Cart",
    specLabel: "Spec",

    // Testimonials (dataSite.references, 5 real items)
    testimonialsEyebrow: "Client Record",
    testimonialsHeading: "What our clients are saying.",
    verifiedStamp: "Verified Client",

    // Contact section (home) + contact page
    contactTitle: "Request a hygiene assessment.",
    contactDescription:
      "Tell us about your facility, your current supplier, or an order you need. Our team responds within one business day.",
    discussSituation: "Get in Touch",
    contactPageHeading: "Let's talk about your facility.",
    contactPageSubheading:
      "Tell us about the space you need to clean, the products you're ordering, or a service you'd like to schedule.",
    contactSendHeading: "Send us the details",
    formName: "Your name",
    formNamePlaceholder: "Your full name",
    formEmail: "Email",
    formEmailPlaceholder: "you@email.com",
    formMessage: "How can we help?",
    formMessagePlaceholder: "Tell us about your facility or order.",
    formSubmit: "Send message",
    formNameError: "Name must be at least 2 characters.",
    formEmailError: "Please enter a valid email address.",
    formMessageError: "Message must be at least 10 characters.",
    toastSuccessTitle: "Message sent!",
    toastSuccessDescription:
      "Thank you for reaching out. We'll be in touch soon.",
    toastErrorTitle: "Something went wrong.",
    toastErrorDescription:
      "There was a problem with your request. Please try again.",
    phoneLabel: "Phone",
    emailLabel: "Email",
    addressLabel: "Address",

    // Footer
    footerDescription:
      "Hygiene and cleaning consulting plus a curated retail catalog of professional-grade cleaning products, for industrial, institutional, hospitality, and domestic clients.",
    quickLinks: "Quick Links",
    aboutUs: "About",
    termsOfService: "Terms",
    privacyPolicy: "Privacy",
    paymentMethods: "Payment methods",
    allRightsReserved: "All rights reserved.",
  },
  es: {
    // Header / nav
    navAbout: "Nosotros",
    navWhyUs: "Enfoque",
    navServices: "Servicios",
    navProducts: "Tienda",
    navTestimonials: "Opiniones",
    navContact: "Contacto",
    goToCart: "Ir al carrito",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    shoppingCart: "Carrito de compras",
    languageLabel: "Idioma",

    // Hero
    heroEyebrow: "Consultoría de Higiene y Limpieza + Venta al Detalle",
    heroCta: "Ver Productos",
    heroSecondaryCta: "Nuestros Servicios",
    heroCaption: "Un historial impecable, verificado.",

    // Intro / stats
    introEyebrow: "Excelencia en Retail de Limpieza",
    introHeading: "Impulsando el Éxito de tu Tienda de Productos de Limpieza",
    introParagraph:
      "En un mercado competitivo, una gestión eficiente es crucial. Ayudamos a los minoristas a tomar decisiones estratégicas que optimizan sus operaciones, mejoran la experiencia del cliente e impulsan un crecimiento sostenible.",
    introQuote:
      "Desarrollamos estrategias de retail a la medida de tu negocio.",
    introCta: "Nosotros",
    introCoreServicesLabel: "Servicios Centrales",
    introStatsLabel: "Trayectoria",

    // About / Cornerstones
    aboutEyebrow: "Quiénes Somos",
    aboutHeading: "Los Pilares de Nuestro Negocio",
    aboutParagraph:
      "Desde los materiales que utilizamos hasta los clientes a quienes servimos, cada detalle queda registrado en la forma en que operamos.",

    // Why choose us / Core Pillars
    whyUsEyebrow: "Explora Nuestros Pilares",
    whyUsHeading: "Cuatro Campos, Un Mismo Estándar",
    whyUsParagraph:
      "Descubre los elementos fundamentales de nuestro negocio, desde la consultoría experta hasta nuestro compromiso con la calidad.",

    // Benefits
    benefitsEyebrow: "Los Beneficios",
    benefitsHeading:
      "Juntos Podemos Potenciar Estratégicamente tu Negocio de Retail",

    // Services
    servicesEyebrow: "Lo Que Ofrecemos",
    servicesHeading: "Nuestros Servicios Profesionales",
    servicesParagraph:
      "Consultoría, auditorías, capacitación y distribución: toda la cadena, desde el diagnóstico hasta el producto en el anaquel.",

    // Products / additionals
    productsEyebrow: "Tienda",
    productsHeading: "Productos de Limpieza",
    productsParagraph:
      "Insumos de grado profesional para uso industrial, institucional, hotelero y doméstico, en existencia y listos para pedido.",
    additionalsEyebrow: "Servicios de Asesoría",
    additionalsHeading: "Consultoría y Desarrollo de Programas",
    additionalsParagraph:
      "Más allá del anaquel: auditorías, asesoría en equipo y programas de limpieza hechos a la medida de tu instalación.",
    addToCart: "Agregar al carrito",
    removeFromCart: "Quitar del carrito",
    inCart: "En el carrito",
    specLabel: "Ficha",

    // Testimonials
    testimonialsEyebrow: "Historial de Clientes",
    testimonialsHeading: "Lo que dicen nuestros clientes.",
    verifiedStamp: "Cliente Verificado",

    // Contact
    contactTitle: "Solicita una evaluación de higiene.",
    contactDescription:
      "Cuéntanos sobre tu instalación, tu proveedor actual o un pedido que necesites. Nuestro equipo responde en menos de un día hábil.",
    discussSituation: "Contáctanos",
    contactPageHeading: "Hablemos de tu instalación.",
    contactPageSubheading:
      "Cuéntanos sobre el espacio que necesitas limpiar, los productos que quieres pedir o un servicio que te gustaría programar.",
    contactSendHeading: "Envíanos los detalles",
    formName: "Tu nombre",
    formNamePlaceholder: "Tu nombre completo",
    formEmail: "Correo electrónico",
    formEmailPlaceholder: "tucorreo@email.com",
    formMessage: "¿Cómo podemos ayudarte?",
    formMessagePlaceholder: "Cuéntanos sobre tu instalación o pedido.",
    formSubmit: "Enviar mensaje",
    formNameError: "El nombre debe tener al menos 2 caracteres.",
    formEmailError: "Ingresa un correo electrónico válido.",
    formMessageError: "El mensaje debe tener al menos 10 caracteres.",
    toastSuccessTitle: "¡Mensaje enviado!",
    toastSuccessDescription:
      "Gracias por contactarnos. Te responderemos pronto.",
    toastErrorTitle: "Algo salió mal.",
    toastErrorDescription:
      "Hubo un problema con tu solicitud. Inténtalo de nuevo.",
    phoneLabel: "Teléfono",
    emailLabel: "Correo",
    addressLabel: "Dirección",

    // Footer
    footerDescription:
      "Consultoría de higiene y limpieza, además de un catálogo de venta al detalle de productos de limpieza de grado profesional, para clientes industriales, institucionales, hoteleros y domésticos.",
    quickLinks: "Enlaces rápidos",
    aboutUs: "Nosotros",
    termsOfService: "Términos",
    privacyPolicy: "Privacidad",
    paymentMethods: "Métodos de pago",
    allRightsReserved: "Todos los derechos reservados.",
  },
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Montero's raw data is natively English; default to English and let
  // visitors switch to Spanish (same direction as Homelon2, inverse of
  // Loyal/Auxida, whose native content is Spanish).
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem("montero-language");
    if (stored === "en" || stored === "es") setLanguageState(stored);
  }, []);

  const setLanguage = (nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    window.localStorage.setItem("montero-language", nextLanguage);
    document.documentElement.lang = nextLanguage;
  };

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t: (key) => translations[language][key] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context)
    throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}

// Real product names/descriptions translated to Spanish (same facts as the
// English source in src/lib/data.ts, not reworded content). Keyed by the
// real legacy numeric id.
export const productSpanish: Record<
  number,
  { name: string; description: string }
> = {
  1286963288: {
    name: "Dispensador Automático de Jabón",
    description:
      "Dispensador sin contacto para jabón líquido o gel antibacterial que promueve la higiene. Activación por sensor de movimiento para prevenir la contaminación cruzada. Volumen de dispensado ajustable. Funciona con baterías de larga duración. Diseño moderno y elegante, ideal para hogares, oficinas, restaurantes e instalaciones de salud.",
  },
  707155691: {
    name: "Venta de Equipo de Limpieza y Asesoría en Mantenimiento",
    description:
      "La venta de equipo de limpieza y asesoría en mantenimiento es un servicio integral que incluye la venta de maquinaria adecuada y orientación experta para mantenerla en óptimas condiciones de rendimiento, vida útil y eficiencia.",
  },
  1606746844: {
    name: "Desinfectante de Grado Industrial",
    description:
      "Solución concentrada de limpieza y desinfección para áreas de alto tráfico. Elimina el 99.9% de bacterias y virus. Apta para hospitales, escuelas e instalaciones públicas. Efecto antibacterial de larga duración. Se puede diluir para mayor economía y versatilidad. Ideal para servicios de limpieza profesional y uso comercial.",
  },
  1346094208: {
    name: "Microfibra",
    description:
      "Paños, trapeadores y plumeros de microfibra para limpiar superficies delicadas sin dejar residuos ni rayones.",
  },
  223506605: {
    name: "Limpiador Multiusos Ecológico",
    description:
      "Limpiador multiusos ecológico con solución biodegradable para la limpieza del hogar y espacios comerciales.",
  },
  1523581156: {
    name: "Bolsa para Aspiradora",
    description:
      "Diseñada para retirar polvo, residuos y suciedad de instalaciones comerciales e industriales.",
  },
  513392629: {
    name: "Consultoría en Sostenibilidad y Limpieza Ecológica",
    description:
      "La consultoría en sostenibilidad y limpieza ecológica ofrece asesoría especializada para ayudar a empresas, organizaciones y particulares a adoptar prácticas ambientalmente responsables en sus operaciones de limpieza.",
  },
  1029308448: {
    name: "Paños de Microfibra para Limpieza",
    description:
      "Evaluación de riesgos: identificación de áreas donde el incumplimiento podría ocasionar multas, sanciones legales, daño reputacional, lesiones o impactos ambientales negativos. Mitigación: desarrollo e implementación de controles y medidas para reducir la probabilidad y el impacto de los riesgos de cumplimiento.",
  },
  1226936363: {
    name: "Kits Profesionales de Limpieza",
    description:
      "Kits completos de limpieza que incluyen escobas, trapeadores, cepillos, paños de microfibra y accesorios básicos.",
  },
  803994900: {
    name: "Desarrollo de Programas de Limpieza Personalizados",
    description:
      "El desarrollo de un programa de limpieza personalizado permite que un espacio, comercial o residencial, reciba la atención específica que necesita en lugar de aplicar un plan genérico.",
  },
  1768041707: {
    name: "Líquido para Limpieza de Pisos",
    description:
      "Productos especializados para lavar, pulir y abrillantar distintos tipos de pisos.",
  },
  230882465: {
    name: "Líquido para Limpieza de Ventanas",
    description:
      "Herramientas para limpiar ventanas y superficies de vidrio, como limpiadores, extensiones telescópicas, jaladores y raspadores.",
  },
  1417489520: {
    name: "Cepillos Resistentes para Limpieza Pesada",
    description:
      "Cepillos resistentes para eliminar suciedad, mugre y manchas difíciles. Mango ergonómico para un agarre cómodo. Cerdas duraderas para tallado intenso. Resistentes a químicos y agua caliente. Disponibles en varios tamaños. Ideales para cocinas, baños, talleres y áreas exteriores.",
  },
};

export const serviceSpanish: Record<
  number,
  { title: string; description: string }
> = {
  400001: {
    title: "Suministro y Distribución de Productos de Limpieza",
    description:
      "Ofrecemos una amplia gama de químicos, sistemas y artículos de limpieza e higiene industrial, institucional y doméstica para compra directa.",
  },
  400002: {
    title: "Consultoría en Limpieza e Higiene",
    description:
      "Brindamos asesoría experta y orientación estratégica a empresas (instituciones, hotelería, sector industrial) para optimizar sus operaciones de limpieza, selección de productos y protocolos de higiene.",
  },
  400003: {
    title: "Servicios de Auditoría de Higiene",
    description:
      "Realizamos evaluaciones detalladas de las prácticas de limpieza y los estándares de higiene existentes para identificar áreas de mejora y asegurar el cumplimiento normativo.",
  },
  400004: {
    title: "Capacitación Profesional en Limpieza e Higiene",
    description:
      "Impartimos programas de capacitación especializados para el personal sobre técnicas de limpieza efectivas, uso de productos, protocolos de seguridad y mejores prácticas de higiene en general.",
  },
  400005: {
    title: "Servicios de Limpieza por Contrato",
    description:
      "Ofrecemos servicios de limpieza externalizados para distintas instalaciones, incluyendo oficinas, hogares privados y fábricas, a menudo con métodos avanzados y principios de limpieza científica.",
  },
};

// dataSite.info translated (index-keyed: 0 Consulting and Training, 1
// Supply of Products, 2 Values, 3 Product ingredients, 4 Clients).
export const infoSpanish: Record<
  number,
  { title: string; description: string }
> = {
  0: {
    title: "Consultoría y Capacitación",
    description:
      "CSL ofrece servicios de auditoría y capacitación en limpieza e higiene, adaptados a instituciones, la industria hotelera y el sector industrial.",
  },
  1: {
    title: "Suministro de Productos",
    description:
      "Proveemos productos, químicos y sistemas de limpieza e higiene.",
  },
  2: {
    title: "Valores",
    description:
      "Compromiso con soluciones integrales, experiencia y profesionalismo, asociación centrada en el cliente.",
  },
  3: {
    title: "Ingredientes de nuestros productos",
    description:
      "Surfactantes de origen vegetal, enzimas naturales, vinagre, bicarbonato de sodio, aceites esenciales.",
  },
  4: {
    title: "Clientes",
    description:
      "Sector industrial, sector institucional, sector hotelero, sector doméstico, oficinas.",
  },
};

// dataSite.references translated (index-keyed, same 5 testimonials/order).
export const referenceSpanish: Record<number, { description: string }> = {
  0: {
    description:
      "Apreciamos y valoramos el servicio de calidad que hemos recibido de manera consistente durante los últimos nueve años. Nuestro gerente de cuenta hace un excelente trabajo anticipando nuestras necesidades.",
  },
  1: {
    description:
      "Solutions es más que un proveedor. Son un socio, un consultor y un aliado que se compromete por completo. No podría pedir un mejor socio en todos los sentidos. Confiamos en ellos con nuestra reputación.",
  },
  2: {
    description:
      "Son capaces de encontrar los suministros que necesitamos y entregarlos cuando los necesitamos. Apreciamos el tiempo y el cuidado que dedican a apoyarnos día con día.",
  },
  3: {
    description:
      "Gracias por sus años de excelente servicio. Disfrutamos trabajar con nuestro gerente de cuenta de WCP; siempre se asegura de conseguirnos lo que nos falta lo antes posible. Lo apreciamos mucho.",
  },
  4: {
    description:
      "MONTERO ha sido nuestro proveedor principal de productos de papel para todas nuestras tiendas. Sin dudarlo, mi primera opción siempre es llamar a mi representante de MONTERO.",
  },
};

// Intro band: stats counters + core services (legacy CleaningRetailIntro.js,
// real copy not sourced from dataSite — see migration notes).
export const introStats: Record<Language, { value: number; label: string }[]> =
  {
    en: [
      { value: 12, label: "Successful Projects" },
      { value: 5, label: "Years of Experience" },
      { value: 15, label: "Satisfied Clients" },
      { value: 20, label: "Strategies Implemented" },
    ],
    es: [
      { value: 12, label: "Proyectos Exitosos" },
      { value: 5, label: "Años de Experiencia" },
      { value: 15, label: "Clientes Satisfechos" },
      { value: 20, label: "Estrategias Implementadas" },
    ],
  };

export const introCoreServices: Record<
  Language,
  { code: string; title: string }[]
> = {
  en: [
    { code: "01", title: "Product Assortment Optimization" },
    { code: "02", title: "Inventory & Supply Chain Management" },
  ],
  es: [
    { code: "01", title: "Optimización del Surtido de Productos" },
    { code: "02", title: "Gestión de Inventario y Cadena de Suministro" },
  ],
};

// "Core Pillars" tabs (legacy InfoSection.js — real copy, not sourced from
// dataSite). Images reuse existing dataSite assets, per migration notes.
export const corePillars: Record<
  Language,
  { field: string; title: string; description: string; image: string }[]
> = {
  en: [
    {
      field: "FIELD 01",
      title: "Retail Strategy & Consulting",
      description:
        "We analyze your market to develop custom strategies for product assortment, pricing, and merchandising that boost sales and customer loyalty.",
      image:
        "https://cms-webserver-statics.s3.amazonaws.com/media/websites/mon.1.jpg",
    },
    {
      field: "FIELD 02",
      title: "Supply Chain & Inventory Management",
      description:
        "Streamline your logistics from supplier to shelf. We help optimize stock levels, reduce waste, and ensure your key products are always available.",
      image:
        "https://cms-webserver-statics.s3.amazonaws.com/media/websites/mon._2.jpg",
    },
    {
      field: "FIELD 03",
      title: "Store Layout & Staff Training",
      description:
        "Design an efficient and welcoming store layout. We also provide training to equip your staff with deep product knowledge and effective sales techniques.",
      image:
        "https://cms-webserver-statics.s3.amazonaws.com/media/services/mon_3.jpg",
    },
    {
      field: "FIELD 04",
      title: "Wholesale Product Supply",
      description:
        "Gain access to our curated catalog of high-quality, professional-grade cleaning products and chemicals at competitive wholesale prices.",
      image:
        "https://cms-webserver-statics.s3.amazonaws.com/media/services/mon_4.jpg",
    },
  ],
  es: [
    {
      field: "CAMPO 01",
      title: "Estrategia y Consultoría de Retail",
      description:
        "Analizamos tu mercado para desarrollar estrategias a la medida en surtido de productos, precios y exhibición que impulsen las ventas y la lealtad de tus clientes.",
      image:
        "https://cms-webserver-statics.s3.amazonaws.com/media/websites/mon.1.jpg",
    },
    {
      field: "CAMPO 02",
      title: "Cadena de Suministro y Gestión de Inventario",
      description:
        "Agilizamos tu logística desde el proveedor hasta el anaquel. Te ayudamos a optimizar niveles de stock, reducir desperdicio y asegurar la disponibilidad de tus productos clave.",
      image:
        "https://cms-webserver-statics.s3.amazonaws.com/media/websites/mon._2.jpg",
    },
    {
      field: "CAMPO 03",
      title: "Distribución de Tienda y Capacitación de Personal",
      description:
        "Diseñamos una distribución de tienda eficiente y acogedora. También capacitamos a tu personal con conocimiento profundo de producto y técnicas de venta efectivas.",
      image:
        "https://cms-webserver-statics.s3.amazonaws.com/media/services/mon_3.jpg",
    },
    {
      field: "CAMPO 04",
      title: "Suministro de Producto al Mayoreo",
      description:
        "Accede a nuestro catálogo seleccionado de productos y químicos de limpieza de grado profesional y alta calidad, a precios de mayoreo competitivos.",
      image:
        "https://cms-webserver-statics.s3.amazonaws.com/media/services/mon_4.jpg",
    },
  ],
};

// "The Benefits" strip (legacy BenefitsSection.js — real copy, not sourced
// from dataSite).
export const benefitsItems: Record<
  Language,
  { title: string; description: string }[]
> = {
  en: [
    {
      title: "Increased Sales of High-Margin Products",
      description:
        "Our strategies highlight your most profitable cleaning products, optimizing shelf space and promotions to maximize your revenue.",
    },
    {
      title: "Optimized Inventory & Logistics",
      description:
        "We help you manage stock levels efficiently, from industrial chemicals to consumer goods, reducing waste and ensuring key products are always available.",
    },
    {
      title: "Superior In-Store Customer Experience",
      description:
        "Create a clean, organized, and helpful shopping environment that builds trust and turns one-time buyers into loyal customers.",
    },
  ],
  es: [
    {
      title: "Más Ventas de Productos de Alto Margen",
      description:
        "Nuestras estrategias destacan tus productos de limpieza más rentables, optimizando el espacio en anaquel y las promociones para maximizar tus ingresos.",
    },
    {
      title: "Inventario y Logística Optimizados",
      description:
        "Te ayudamos a gestionar tus niveles de inventario de forma eficiente, desde químicos industriales hasta bienes de consumo, reduciendo el desperdicio y asegurando la disponibilidad de productos clave.",
    },
    {
      title: "Una Experiencia de Compra Superior",
      description:
        "Creamos un ambiente de compra limpio, organizado y útil que genera confianza y convierte a compradores ocasionales en clientes leales.",
    },
  ],
};
