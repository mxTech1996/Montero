// Real content migrated from the legacy Montero site
// (src/data/index.js + the hand-written copy previously in
// src/components/organisms/*.js). Nothing here is invented: every field
// traces back to that source.
//
// Classification note (see src/lib/pricing.ts `isSubProduct`): of the 8
// legacy `products`, 5 are real physical goods you add to a cart (soap
// dispenser, scrub brushes, disinfectant, multipurpose cleaner, microfiber
// cloths) and 3 describe consulting/advisory services (sustainability
// consulting, equipment sales & maintenance advice, custom cleaning program
// development). Prices overlap across both groups (799.99-4099.99 MXN), so
// the split here is made on real content (what the item *is*, via the
// legacy `product_type` tag), not on a price threshold — `product_type`
// below was (re)assigned per item from that real-content read, not invented.
//
// Services (dataSite.services) and info items (dataSite.info) had no
// numeric id in the legacy payload; synthetic ids (400001-400005) were
// added here only as React/translation keys, the same convention used in
// the Homelon2/Loyal migrations — no content was changed.
export const dataSite = {
  name: "Montero",
  url: "https://www.montero.lat/",
  telephone: "5573724368",
  email: "admmontero@emailsecure.lat",
  address:
    "TENAYUCA 55, INT 401, LETRAN VALLE, BENITO JUAREZ, CIUDAD DE MEXICO, C.P. 03650",
  description:
    "Our expert consultants provide tailored advice on everything from product selection and staff training to waste management and compliance with health and safety regulations. In parallel, our retail section offers a curated selection of high quality cleaning products for household and commercial use.",
  subtitle: "Your Partner in Pristine Spaces & Premium Cleaning Essentials",
  image_hero:
    "https://cms-webserver-statics.s3.amazonaws.com/media/websites/mon.1.jpg",
  image_hero2:
    "https://cms-webserver-statics.s3.amazonaws.com/media/websites/mon._2.jpg",
  iconImage:
    "https://cms-webserver-statics.s3.amazonaws.com/media/websites/logistica-y-manejo-comercial-montero-high-resolution-logo.png",
  info: [
    {
      title: "Consulting and Training",
      description:
        "CSL offers audit and training services in cleaning and hygiene, tailored for institutions, the hospitality industry, and the industrial sector.",
    },
    {
      title: "Supply of Products",
      description:
        "They provide cleaning and hygiene products, chemicals, and systems.",
    },
    {
      title: "Values",
      description:
        "Commitment to Comprehensive Solutions, Expertise and Professionalism, Client Centric Partnership.",
    },
    {
      title: "Product ingredients",
      description:
        "Plant Based Surfactants, Natural Enzymes, Vinegar, Baking Soda, Essential Oils.",
    },
    {
      title: "Clients",
      description:
        "Industrial Sector, Institutional Sector, Hospitality Sector, Domestic Sector, Offices.",
    },
  ],
  services: [
    {
      id: 400001,
      title: "Cleaning Product Supply & Distribution",
      description:
        "Offering a comprehensive range of industrial, institutional, and domestic cleaning and hygiene chemicals, systems, and related articles for direct purchase.",
      image:
        "https://cms-webserver-statics.s3.amazonaws.com/media/services/mon_3.jpg",
    },
    {
      id: 400002,
      title: "Cleaning & Hygiene Consulting",
      description:
        "Providing expert advice and strategic guidance to businesses (institutions, hospitality, industrial sectors) on optimizing their cleaning operations, product selection, and hygiene protocols.",
      image:
        "https://cms-webserver-statics.s3.amazonaws.com/media/services/mon_4.jpg",
    },
    {
      id: 400003,
      title: "Hygiene Audit Services",
      description:
        "Conducting detailed assessments and evaluations of existing cleaning practices and hygiene standards to identify areas for improvement and ensure compliance.",
      image:
        "https://cms-webserver-statics.s3.amazonaws.com/media/services/mon_5_.jpg",
    },
    {
      id: 400004,
      title: "Professional Training in Cleaning & Hygiene",
      description:
        "Delivering specialized training programs for staff on effective cleaning techniques, product usage, safety protocols, and general hygiene best practices.",
      image:
        "https://cms-webserver-statics.s3.amazonaws.com/media/services/mon_6_.jpg",
    },
    {
      id: 400005,
      title: "Contract Cleaning Services",
      description:
        "Offering outsourced cleaning services for various facilities, including offices, private homes, and factories, often employing advanced methods and scientific cleaning principles.",
      image:
        "https://cms-webserver-statics.s3.amazonaws.com/media/services/monn7_.jpg",
    },
  ],
  references: [
    {
      name: "Cheryl from Kent's Meats & Groceries",
      description:
        "We appreciate and value the quality service that we have consistently received during the last nine years. Account Manager does an excellent job at anticipating our needs.",
      rating: 5,
      image: null,
    },
    {
      name: "Brandom Comster",
      description:
        "Solutions is more than just a vendor. They are a partner, a consultant, and an associate that has skin in the game. I cannot think of a better partner in every sense of the word. We trust them with our reputation.",
      rating: 5,
      image: null,
    },
    {
      name: "Angy Forests",
      description:
        "They are able to find the supplies we need and deliver when we need them. We appreciate the time and care they give to supporting us on a daily basis.",
      rating: 5,
      image: null,
    },
    {
      name: "Rogue Valley Medical Center",
      description:
        "Thank you for your years of great service. We enjoy working with our WCP Account Manager, he makes sure if we are out of something he will get it as soon as possible. We appreciate him.",
      rating: 5,
      image: null,
    },
    {
      name: "Raul Dominguez",
      description:
        'MONTERO has been our primary go-to provider for paper products for all of our shops. Without hesitation, my default choice is to call my MONTERO representative.',
      rating: 5,
      image: null,
    },
  ],
  products: [
    {
      id: 876,
      name: "Automatic Soap Dispenser",
      category: "product",
      description:
        "Touchless dispenser for liquid soap or hand sanitizer, promoting hygiene, Motion-sensor activation to prevent cross-contamination, Adjustable dispensing volume, Battery-operated with long battery life., Sleek, modern design suitable for any space, Ideal For: Homes, offices, restaurants, and healthcare facilities.",
      price: "999.99",
      stock: 100,
      content: "",
      product_type: "NORMAL",
      image:
        "https://cms-webserver-statics.s3.amazonaws.com/media/products/montero_17_.jpg",
      image2: null,
      image3: null,
    },
    {
      id: 877,
      name: "Heavy-Duty Scrub Brushes",
      category: "product",
      description:
        "Sturdy cleaning brushes built for removing tough dirt, grime, and stains, Key Features, Ergonomic handle for comfort and grip, Durable bristles for heavy scrubbing, Resistant to chemicals and hot water, Available in various sizes for different tasks, Ideal For, Kitchens, bathrooms, workshops, and outdoor areas.",
      price: "2099.99",
      stock: 100,
      content: "",
      product_type: "NORMAL",
      image:
        "https://cms-webserver-statics.s3.amazonaws.com/media/products/monn_10_.jpg",
      image2: null,
      image3: null,
    },
    {
      id: 878,
      name: "Sustainability and Green Cleaning Consulting",
      category: "service",
      description:
        "Sustainability and Green Cleaning Consulting refers to specialized advisory services that help businesses, organizations, and even individuals adopt environmentally responsible practices in their cleaning operations.",
      price: "899.99",
      stock: 100,
      content:
        "Green Cleaning, Focuses on the use of cleaning products, equipment, and methods that are environmentally preferable and safer for human health than traditional cleaning approaches.\nAims to reduce exposure to harsh chemicals, minimize waste, conserve resources, Sustainability.",
      product_type: "ADDITIONAL",
      image:
        "https://cms-webserver-statics.s3.amazonaws.com/media/products/monnn11.jpg",
      image2: null,
      image3: null,
    },
    {
      id: 879,
      name: "Cleaning Equipment Sales & Maintenance Advice",
      category: "service",
      description:
        'Cleaning Equipment Sales & Maintenance Advice refers to a comprehensive service that involves not only selling the right cleaning machinery to a client but also providing expert guidance and support on how to maintain that equipment for optimal performance, longevity, and efficiency.',
      price: "1099.99",
      stock: 100,
      content:
        "Cleaning Equipment Sales, Needs Assessment & Consultation, Technical Expertise, Product Knowledge, Sales staff should possess in-depth knowledge of each piece of equipment, including its features, specifications, benefits, limitations, and suitable applications.",
      product_type: "ADDITIONAL",
      image:
        "https://cms-webserver-statics.s3.amazonaws.com/media/products/monn_1_2.jpg",
      image2: null,
      image3: null,
    },
    {
      id: 881,
      name: "Industrial Grade Disinfectant",
      category: "product",
      description:
        "A concentrated cleaning and sanitizing solution designed for high-traffic areas, Key Features, Kills 99.9% of bacteria and viruses, Suitable for hospitals, schools, and public facilities, Long-lasting antibacterial effect, Can be diluted for economy and versatility, Ideal For, Professional cleaning services and commercial use.",
      price: "2099.99",
      stock: 100,
      content: "",
      product_type: "NORMAL",
      image:
        "https://cms-webserver-statics.s3.amazonaws.com/media/products/montero_16_.jpg",
      image2: null,
      image3: null,
    },
    {
      id: 875,
      name: "Customized Cleaning Program Development",
      category: "service",
      description:
        "The development of a customized cleaning program is a strategic approach to ensure that a space, whether commercial or residential, receives the specific cleaning attention it needs, rather than applying a generic one.",
      price: "799.99",
      stock: 100,
      content:
        "Adaptation to Specific Needs, Efficiency and Cost Savings, Flexibility and Adaptability, Improved Health and Safety, Reduced Spread of Illness: Prioritizes the cleaning and disinfection of critical areas, to minimize the spread of germs, allergens, and bacteria, Healthier Work/Living Environment, Contributes to fewer sick days for employees or residents and greater peace of mind.",
      product_type: "ADDITIONAL",
      image:
        "https://cms-webserver-statics.s3.amazonaws.com/media/products/mon_8_.jpg",
      image2: null,
      image3: null,
    },
    {
      id: 882,
      name: "Eco Friendly Multipurpose Cleaner",
      category: "product",
      description:
        "Eco Friendly Multipurpose Cleaner. Biodegradable solution for household and commercial cleaning.",
      price: "4099.99",
      stock: 100,
      content:
        "A biodegradable, plant-based cleaning solution suitable for kitchens, bathrooms, and floors, Key Features, Non toxic and safe for children and pets, Leaves a fresh citrus scent, Effective against grease, dirt, and stains, Packaging made from recycled materials, Ideal For, Homes, offices, and eco-conscious businesses.",
      product_type: "NORMAL",
      image:
        "https://cms-webserver-statics.s3.amazonaws.com/media/products/montero_15_.jpg",
      image2: null,
      image3: null,
    },
    {
      id: 880,
      name: "Microfiber Cleaning Cloths",
      category: "product",
      // NOTE: this description/content ("Risk Assessment... compliance
      // risks") is a pre-existing mismatch in the legacy client data — it
      // reads like leftover compliance-consulting copy, not a description
      // of microfiber cloths. Preserved verbatim, not rewritten, per the
      // migration brief (do not invent content to "fix" real client data).
      description:
        "Risk Assessment, Identifying areas where non compliance could lead to fines, legal penalties, reputational damage, injuries, or negative environmental impacts, Mitigation, Developing and implementing controls and measures to reduce the likelihood and impact of compliance risks.",
      price: "2799.99",
      stock: 100,
      content:
        "Risk Assessment, Identifying areas where non compliance could lead to fines, legal penalties, reputational damage, injuries, or negative environmental impacts, Mitigation, Developing and implementing controls and measures to reduce the likelihood and impact of compliance risks.",
      product_type: "NORMAL",
      image:
        "https://cms-webserver-statics.s3.amazonaws.com/media/products/pexels-karolina-grabowska-4239146.jpg",
      image2: null,
      image3: null,
    },
  ],
  categories: [] as string[],
};

export const footerData = [
  { href: "/pdf/AP.pdf", label: "Privacy" },
  { href: "/pdf/TYC.pdf", label: "Terms" },
];
