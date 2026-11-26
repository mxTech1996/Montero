// Real content migrated from the legacy Montero site
// (src/data/index.js + the hand-written copy previously in
// src/components/organisms/*.js). Nothing here is invented: every field
// traces back to that source.
//
// Classification note (see src/lib/pricing.ts `isSubProduct`): consulting
// items use `ADDITIONAL`; physical goods use `NORMAL`. This is based on the
// item itself, not its price.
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
      id: 1286963288,
      name: "Automatic Soap Dispenser",
      category: "product",
      description:
        "Touchless dispenser for liquid soap or hand sanitizer, promoting hygiene,Motion-sensor activation to prevent cross-contamination,Adjustable dispensing volume,Battery-operated with long battery life.,Sleek, modern design suitable for any space,Ideal For: Homes, offices, restaurants, and healthcare facilities.",
      price: "1000",
      stock: 100,
      content: "",
      product_type: "NORMAL",
      image:
        "https://firebasestorage.googleapis.com/v0/b/studio-7228882240-381f4.firebasestorage.app/o/users%2Fw4oe6wkce3accA6Pre774sAN8Ah1%2Fsitios%2FmaIcrmjRMpkRJGB4Ivuq%2Fproducts%2FEK8LGTIACKGCvKEvjmZV_montero_17_.jpg?alt=media&token=55fdd7f5-cc5b-4523-b6be-d6b1f837b9ba",
      image2: null,
      image3: null,
    },
    {
      id: 707155691,
      name: "Cleaning Equipment Sales & Maintenance Advice",
      category: "service",
      description:
        "Cleaning Equipment Sales & Maintenance Advice\" refers to a comprehensive service that involves not only selling the right cleaning machinery to a client but also providing expert guidance and support on how to maintain that equipment for optimal performance, longevity, and efficiency.",
      price: "1100",
      stock: 100,
      content: "",
      product_type: "ADDITIONAL",
      image:
        "https://firebasestorage.googleapis.com/v0/b/studio-7228882240-381f4.firebasestorage.app/o/users%2Fw4oe6wkce3accA6Pre774sAN8Ah1%2Fsitios%2FmaIcrmjRMpkRJGB4Ivuq%2Fproducts%2FFJwJpb8wIrswzITE44UK_monn_1_2.jpg?alt=media&token=dcc34b99-930b-4b2b-9cd5-95ab310683fc",
      image2: null,
      image3: null,
    },
    {
      id: 1606746844,
      name: "Industrial Grade Disinfectant",
      category: "product",
      description:
        "A concentrated cleaning and sanitizing solution designed for high-traffic areas,Key Features,Kills 99.9% of bacteria and viruses,Suitable for hospitals, schools, and public facilities,Long-lasting antibacterial effect,Can be diluted for economy and versatility,Ideal For,Professional cleaning services and commercial use.",
      price: "2100",
      stock: 100,
      content: "",
      product_type: "NORMAL",
      image:
        "https://firebasestorage.googleapis.com/v0/b/studio-7228882240-381f4.firebasestorage.app/o/users%2Fw4oe6wkce3accA6Pre774sAN8Ah1%2Fsitios%2FmaIcrmjRMpkRJGB4Ivuq%2Fproducts%2FLCMPXNxaTRWJ9M9YhOts_montero_16_.jpg?alt=media&token=ccfa12d2-d2e8-4fe5-b5cf-addf6ae5b61c",
      image2: null,
      image3: null,
    },
    {
      id: 1346094208,
      name: "Microfibre",
      category: "product",
      description:
        "Microfibre cloths, mops and duster for cleaning delicate surfaces without leaving residue or scratches.",
      price: "25",
      stock: 100,
      content: "",
      product_type: "NORMAL",
      image:
        "https://firebasestorage.googleapis.com/v0/b/studio-7228882240-381f4.firebasestorage.app/o/users%2Fw4oe6wkce3accA6Pre774sAN8Ah1%2Fsitios%2FmaIcrmjRMpkRJGB4Ivuq%2Fproducts%2Fnew_1795723536068_pexels-towfiqu-barbhuiya-3440682-12349434.jpg?alt=media&token=129f55c1-0071-4264-87dc-0c47e83161c6",
      image2: null,
      image3: null,
    },
    {
      id: 223506605,
      name: "Eco Friendly Multipurpose Cleaner",
      category: "product",
      description:
        "Eco Friendly Multipurpose Cleaner Biodegradable solution for household and commercial cleaning.",
      price: "4100",
      stock: 100,
      content: "",
      product_type: "NORMAL",
      image:
        "https://firebasestorage.googleapis.com/v0/b/studio-7228882240-381f4.firebasestorage.app/o/users%2Fw4oe6wkce3accA6Pre774sAN8Ah1%2Fsitios%2FmaIcrmjRMpkRJGB4Ivuq%2Fproducts%2FRK92e2AATg89UH6RK33V_montero_15_.jpg?alt=media&token=b1017a26-9fab-46fc-be27-e9e361751d12",
      image2: null,
      image3: null,
    },
    {
      id: 1523581156,
      name: "Vacuum cleaner bag",
      category: "product",
      description:
        "Designed to remove dust, debris and dirt from commercial and industrial premises.",
      price: "15",
      stock: 100,
      content: "",
      product_type: "NORMAL",
      image:
        "https://firebasestorage.googleapis.com/v0/b/studio-7228882240-381f4.firebasestorage.app/o/users%2Fw4oe6wkce3accA6Pre774sAN8Ah1%2Fsitios%2FmaIcrmjRMpkRJGB4Ivuq%2Fproducts%2Fnew_1795723464375_pexels-cottonbro-4107257.jpg?alt=media&token=2f438549-abb3-4d49-a63e-5fb781df29e9",
      image2: null,
      image3: null,
    },
    {
      id: 513392629,
      name: "Sustainability and Green Cleaning Consulting",
      category: "service",
      description:
        "Sustainability and Green Cleaning Consulting\nSustainability and Green Cleaning Consulting refers to specialized advisory services that help businesses, organizations, and even individuals adopt environmentally responsible practices in their cleaning operations.",
      price: "900",
      stock: 100,
      content: "",
      product_type: "ADDITIONAL",
      image:
        "https://firebasestorage.googleapis.com/v0/b/studio-7228882240-381f4.firebasestorage.app/o/users%2Fw4oe6wkce3accA6Pre774sAN8Ah1%2Fsitios%2FmaIcrmjRMpkRJGB4Ivuq%2Fproducts%2FWcAM2R3kUYqTxdr8hq3l_monnn11.jpg?alt=media&token=b70ec245-6ba6-4797-b44e-e998b8d74107",
      image2: null,
      image3: null,
    },
    {
      id: 1029308448,
      name: "Microfiber Cleaning Cloths",
      category: "product",
      description:
        "Risk Assessment,Identifying areas where non compliance could lead to fines, legal penalties, reputational damage, injuries, or negative environmental impacts,Mitigation,Developing and implementing controls and measures to reduce the likelihood and impact of compliance risks.",
      price: "2800",
      stock: 100,
      content: "",
      product_type: "NORMAL",
      image:
        "https://firebasestorage.googleapis.com/v0/b/studio-7228882240-381f4.firebasestorage.app/o/users%2Fw4oe6wkce3accA6Pre774sAN8Ah1%2Fsitios%2FmaIcrmjRMpkRJGB4Ivuq%2Fproducts%2FoAzdAGRImpDNwmOnGrVp_pexels-karolina-grabowska-4239146.jpg?alt=media&token=16180895-8f3f-4cdd-ba09-f7170a445198",
      image2: null,
      image3: null,
    },
    {
      id: 1226936363,
      name: "Professional Cleaning Kits",
      category: "product",
      description:
        "Professional Cleaning Kits: Complete cleaning kits including brooms, mops, brushes, microfibre cloths and basic accessories.",
      price: "50",
      stock: 100,
      content: "",
      product_type: "NORMAL",
      image:
        "https://firebasestorage.googleapis.com/v0/b/studio-7228882240-381f4.firebasestorage.app/o/users%2Fw4oe6wkce3accA6Pre774sAN8Ah1%2Fsitios%2FmaIcrmjRMpkRJGB4Ivuq%2Fproducts%2Fnew_1795723376644_pexels-ron-lach-10573241.jpg?alt=media&token=e0029447-8f0b-4aaa-869f-6dc936f5b256",
      image2: null,
      image3: null,
    },
    {
      id: 803994900,
      name: "Customized Cleaning Program Development",
      category: "service",
      description:
        "Customized Cleaning Program Development\nThe development of a customized cleaning program is a strategic approach to ensure that a space, whether commercial or residential, receives the specific cleaning attention it needs, rather than applying a generic.",
      price: "800",
      stock: 100,
      content: "",
      product_type: "ADDITIONAL",
      image:
        "https://firebasestorage.googleapis.com/v0/b/studio-7228882240-381f4.firebasestorage.app/o/users%2Fw4oe6wkce3accA6Pre774sAN8Ah1%2Fsitios%2FmaIcrmjRMpkRJGB4Ivuq%2Fproducts%2FrZRsXgrS9sIMbwj9jbno_mon_8_.jpg?alt=media&token=ceff210e-296d-4702-9deb-c5a1f72390cc",
      image2: null,
      image3: null,
    },
    {
      id: 1768041707,
      name: "Floor cleaning liquid",
      category: "product",
      description:
        "Specialised products for washing, polishing and buffing different types of floors.",
      price: "35",
      stock: 100,
      content: "",
      product_type: "NORMAL",
      image:
        "https://firebasestorage.googleapis.com/v0/b/studio-7228882240-381f4.firebasestorage.app/o/users%2Fw4oe6wkce3accA6Pre774sAN8Ah1%2Fsitios%2FmaIcrmjRMpkRJGB4Ivuq%2Fproducts%2Fnew_1795723615891_new_1795723608655_pexels-shvetsa-5217888.jpg?alt=media&token=47d3c293-9d14-4b6c-95ef-f98321bcadcb",
      image2: null,
      image3: null,
    },
    {
      id: 230882465,
      name: "Window cleaning liquid:",
      category: "product",
      description:
        "Tools for cleaning windows and glass surfaces, such as window cleaners, telescopic extensions, squeegees and scrapers.",
      price: "45",
      stock: 100,
      content: "",
      product_type: "NORMAL",
      image:
        "https://firebasestorage.googleapis.com/v0/b/studio-7228882240-381f4.firebasestorage.app/o/users%2Fw4oe6wkce3accA6Pre774sAN8Ah1%2Fsitios%2FmaIcrmjRMpkRJGB4Ivuq%2Fproducts%2Fnew_1795723654703_pexels-liliana-drew-9462107.jpg?alt=media&token=7a03ce5e-edf9-4e9d-8324-a1334a139e61",
      image2: null,
      image3: null,
    },
    {
      id: 1417489520,
      name: "Heavy-Duty Scrub Brushes",
      category: "product",
      description:
        "Sturdy cleaning brushes built for removing tough dirt, grime, and stains,Key Features,Ergonomic handle for comfort and grip,Durable bristles for heavy scrubbing,Resistant to chemicals and hot water,Available in various sizes for different tasks,Ideal For, Kitchens, bathrooms, workshops, and outdoor areas.",
      price: "2100",
      stock: 100,
      content: "",
      product_type: "NORMAL",
      image:
        "https://firebasestorage.googleapis.com/v0/b/studio-7228882240-381f4.firebasestorage.app/o/users%2Fw4oe6wkce3accA6Pre774sAN8Ah1%2Fsitios%2FmaIcrmjRMpkRJGB4Ivuq%2Fproducts%2FthnRvL9ZVMh6CDXFba4b_monn_10_.jpg?alt=media&token=229136f8-5f2d-4912-8abb-548947453c42",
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
