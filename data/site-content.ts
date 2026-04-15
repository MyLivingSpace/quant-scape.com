// ---------------------------------------------------------------------------
// QuantScape LLC — Centralized Site Content
// ---------------------------------------------------------------------------

export const siteConfig = {
  name: "QuantScape LLC",
  shortName: "QuantScape",
  tagline: "High-Density Computing Infrastructure Services",
  description:
    "Full-stack operations and maintenance for air-cooling and hydro-cooling mining facilities across North America.",
  email: "info@quant-scape.com",
  phone: "+1 701-484-1993",
  founded: 2024,
  geo: "North America",
  url: "https://quant-scape.com",
};

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------
export type NavItem = { label: string; href: string };

export const navigation: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------
export const hero = {
  headline: "Infrastructure That Runs.",
  subheadline:
    "QuantScape delivers full-stack operations and maintenance for air-cooling and hydro-cooling mining facilities. We keep high-density computing infrastructure online — around the clock, across North America.",
  primaryCta: { label: "Get in Touch", href: "/contact" },
  secondaryCta: { label: "View Our Work", href: "/projects" },
  stats: [
    { value: "200+", label: "MW Supported" },
    { value: "8", label: "States Deployed" },
    { value: "24/7", label: "Onsite & Remote" },
    { value: "2024", label: "Founded" },
  ],
};

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------
export type Service = {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  deliverables: string[];
  icon: string;
};

export const services: Service[] = [
  {
    id: "air-hydro-om",
    title: "Air & Hydro-Cooling Operations & Maintenance",
    shortTitle: "Cooling O&M",
    summary:
      "Full-stack O&M services for air-cooled and hydro-cooled miners — from daily monitoring to complex troubleshooting.",
    description:
      "We manage the full lifecycle of cooling operations for mining infrastructure. Our teams handle setup, monitoring, troubleshooting, and continuous performance tuning across both air-cooled and hydro-cooled deployments. Whether you run dry coolers or immersion-based systems, we keep them at peak efficiency.",
    deliverables: [
      "Preventive & corrective maintenance programs",
      "Coolant system management & leak remediation",
      "Thermal performance monitoring",
      "Fan, pump, and heat exchanger servicing",
      "Emergency response & rapid fault isolation",
    ],
    icon: "Thermometer",
  },
  {
    id: "hydro-container-support",
    title: "Technical Support for All Major Hydro-Cooling Container Models",
    shortTitle: "Container Support",
    summary:
      "Hands-on expertise across ANTSPACE V2, V3, V6, V7 and other major hydro-cooling container platforms.",
    description:
      "Our technicians have direct, field-proven experience with every major hydro-cooling container model deployed in North America. We provide standardized support processes regardless of manufacturer, reducing the complexity of multi-vendor environments.",
    deliverables: [
      "ANTSPACE V2 / V3 / V6 / V7 container servicing",
      "Cooling tower & dry cooler integration",
      "Cross-manufacturer troubleshooting protocols",
      "Firmware coordination & component-level diagnostics",
      "Vendor-agnostic spare parts compatibility",
    ],
    icon: "Container",
  },
  {
    id: "onsite-management",
    title: "On-Site Management & Monitoring",
    shortTitle: "Site Management",
    summary:
      "Dedicated on-site teams running real-time monitoring, preventive maintenance, and immediate incident response.",
    description:
      "We embed operational teams directly at your facility. Our on-site model combines real-time monitoring dashboards, structured maintenance schedules, and immediate troubleshooting capability — ensuring issues are caught and resolved before they impact uptime.",
    deliverables: [
      "24/7 on-site staffing & shift management",
      "Real-time monitoring & alerting systems",
      "Structured preventive maintenance schedules",
      "Incident documentation & root cause analysis",
      "Facility walkthrough & environmental checks",
    ],
    icon: "Monitor",
  },
  {
    id: "installation-commissioning",
    title: "Installation & Commissioning",
    shortTitle: "Install & Commission",
    summary:
      "End-to-end installation of miners, containers, cooling systems, and supporting infrastructure.",
    description:
      "From unloading equipment to energizing the first miner, our installation teams handle every phase of deployment. We manage container placement, miner racking, cooling system integration, electrical termination coordination, and full system commissioning.",
    deliverables: [
      "Container positioning & leveling",
      "Miner installation & racking",
      "Cooling system plumbing & connection",
      "Pre-energization checks & commissioning protocols",
      "Handover documentation & as-built records",
    ],
    icon: "Wrench",
  },
  {
    id: "parts-logistics",
    title: "Parts & Logistics Coordination",
    shortTitle: "Parts & Logistics",
    summary:
      "Rapid spare-parts sourcing and deployment through U.S. distribution channels to minimize downtime.",
    description:
      "Downtime waiting for parts is unacceptable. We maintain sourcing relationships across the U.S. supply chain, enabling rapid procurement and delivery of critical spare parts — from hash boards and PSUs to cooling components and electrical hardware.",
    deliverables: [
      "Domestic & international parts sourcing",
      "Critical spare inventory management",
      "Expedited shipping coordination",
      "Vendor relationship management",
      "Warranty claim processing support",
    ],
    icon: "Truck",
  },
  {
    id: "performance-optimization",
    title: "Performance Optimization",
    shortTitle: "Optimization",
    summary:
      "Fine-tuning power efficiency, cooling performance, and miner stability to maximize hashrate output.",
    description:
      "We analyze and optimize every variable that affects output — from inlet water temperatures and airflow patterns to firmware settings and power draw profiles. Our optimization work targets the highest possible hashrate per watt while maintaining equipment longevity.",
    deliverables: [
      "Power efficiency analysis & tuning",
      "Cooling performance benchmarking",
      "Hashrate-per-watt optimization",
      "Environmental condition management",
      "Operational KPI tracking & reporting",
    ],
    icon: "TrendingUp",
  },
];

// ---------------------------------------------------------------------------
// Competitive Advantages
// ---------------------------------------------------------------------------
export type Advantage = { title: string; description: string; icon: string };

export const advantages: Advantage[] = [
  {
    title: "Cost-Effective Excellence",
    description:
      "Market-competitive rates paired with quality standards that consistently exceed industry benchmarks. Efficiency without compromise.",
    icon: "DollarSign",
  },
  {
    title: "Minimized Downtime",
    description:
      "Rapid spare-parts sourcing through U.S. distribution channels and immediate on-site response ensures uninterrupted operations.",
    icon: "Clock",
  },
  {
    title: "Specialized Expertise",
    description:
      "Proven proficiency across both dry and water cooling systems. Tailored solutions for diverse operational environments and equipment configurations.",
    icon: "Shield",
  },
  {
    title: "Seamless 24/7 Support",
    description:
      "Around-the-clock onsite and remote service with a dedicated direct line. Immediate assistance whenever and wherever it is needed.",
    icon: "Headphones",
  },
];

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------
export type Project = {
  id: string;
  location: string;
  state: string;
  scope: string;
  equipment: string[];
  capacity?: string;
  services: string[];
  timeline: string;
  status: "completed" | "ongoing";
};

export const projects: Project[] = [
  {
    id: "georgia-transformers",
    location: "Georgia",
    state: "GA",
    scope: "Transformers replacement",
    equipment: ["Power transformers"],
    services: ["Installation & Commissioning"],
    timeline: "Jan 2026",
    status: "completed",
  },
  {
    id: "tennessee-transformers",
    location: "Tennessee",
    state: "TN",
    scope: "Transformers replacement",
    equipment: ["Power transformers"],
    services: ["Installation & Commissioning"],
    timeline: "Nov 2025",
    status: "completed",
  },
  {
    id: "north-dakota-water-curtain",
    location: "North Dakota",
    state: "ND",
    scope: "Water curtain installations",
    equipment: ["Water curtain systems"],
    services: ["Installation & Commissioning"],
    timeline: "Oct 2025",
    status: "completed",
  },
  {
    id: "oklahoma-large-scale",
    location: "Oklahoma",
    state: "OK",
    scope: "200 MW hydro-cooling tech support & 120 MW O&M",
    equipment: ["ANTSPACE V2/V3/V6 Containers", "Cooling Towers & Dry Coolers", "S19 XP Hyd. Miners"],
    capacity: "200 MW",
    services: ["Technical Support", "Operations & Maintenance"],
    timeline: "Feb 2024 – Oct 2025",
    status: "completed",
  },
  {
    id: "kentucky-hydro",
    location: "Kentucky",
    state: "KY",
    scope: "18 MW tech support & 30 MW hydro miners O&M",
    equipment: ["ANTSPACE V3 Containers", "Cooling Towers", "S19 XP Hyd. Miners"],
    capacity: "30 MW",
    services: ["Technical Support", "Operations & Maintenance"],
    timeline: "Mar 2024 – Present",
    status: "completed",
  },
  {
    id: "alabama-hydro",
    location: "Alabama",
    state: "AL",
    scope: "20 MW hydro-cooling tech support & O&M",
    equipment: ["ANTSPACE V6 Containers", "Cooling Towers", "S19 Hyd. Miners"],
    capacity: "20 MW",
    services: ["Technical Support", "Operations & Maintenance"],
    timeline: "Nov 2024 – Present",
    status: "completed",
  },
  {
    id: "texas-dcrack",
    location: "Texas",
    state: "TX",
    scope: "200 MW DCRACK tech support",
    equipment: ["U3S21EXPH 860T DCRACK", "Dry Coolers"],
    capacity: "200 MW",
    services: ["Technical Support"],
    timeline: "Jun – Sep 2025",
    status: "completed",
  },
  {
    id: "oklahoma-v7",
    location: "Oklahoma",
    state: "OK",
    scope: "25 MW hydro-cooling container tech support",
    equipment: ["ANTSPACE V7 Containers", "Dry Coolers", "S21 XP Hyd. Miners"],
    capacity: "25 MW",
    services: ["Technical Support"],
    timeline: "Feb – Apr 2025",
    status: "completed",
  },
  {
    id: "missouri-v6",
    location: "Missouri",
    state: "MO",
    scope: "25 MW hydro-cooling container tech support",
    equipment: ["ANTSPACE V6 Containers", "Dry Coolers", "S19 XP Hyd. Miners"],
    capacity: "25 MW",
    services: ["Technical Support"],
    timeline: "Feb – Mar 2025",
    status: "completed",
  },
  {
    id: "oklahoma-v3",
    location: "Oklahoma",
    state: "OK",
    scope: "30 MW hydro-cooling container tech support",
    equipment: ["ANTSPACE V3 Container", "Cooling Tower", "S19 XP Hyd. Miners"],
    capacity: "30 MW",
    services: ["Technical Support"],
    timeline: "Jan – Feb 2024",
    status: "completed",
  },
];

// ---------------------------------------------------------------------------
// Gallery
// ---------------------------------------------------------------------------
//
// Category rules (each image gets exactly one `category`; "all" is filter-only):
// - site-operations — Facility-wide or day-to-day operational views: container rows,
//   site layout, access ways, broad “running site” context (not heavy construction).
// - installation — Greenfield / build / energize: pads, transformers, cranes, MV
//   cabling pulls, utility line work, field commissioning of infrastructure.
// - hydro-cooling — Liquid-cooled systems: coolant hoses, manifolds, hydro racks
//   or container interiors where liquid cooling is the subject.
// - air-cooling — Air path and air-cooled compute: exhaust fans, louvers, dry
//   coolers, air-cooled miner or rack rooms.
// - diagnostics — Bench, lab, warehouse staging: testing, configuration, repair,
//   burn-in, or pre/post-deployment work away from the main field install story.
//
export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  aspect: "landscape" | "portrait";
};

export type GalleryCategory =
  | "all"
  | "installation"
  | "hydro-cooling"
  | "air-cooling"
  | "site-operations"
  | "diagnostics";

export const galleryCategories: { value: GalleryCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "installation", label: "Installation" },
  { value: "hydro-cooling", label: "Hydro-Cooling" },
  { value: "air-cooling", label: "Air-Cooling" },
  { value: "site-operations", label: "Site Operations" },
  { value: "diagnostics", label: "Diagnostics" },
];

/** Files live under `public/images/gallery/`. Default order below is narrative: overview → install → hydro → air → diagnostics. */
export const galleryImages: GalleryImage[] = [
  {
    id: "gallery-06614190",
    src: "/images/gallery/06614190f54e0536dfa42de6ebdaa72f.JPG",
    alt: "Rows of ANTSPACE modular units at a greenfield site with utility infrastructure",
    caption: "Large-scale ANTSPACE deployment — site development and power infrastructure",
    category: "site-operations",
    aspect: "landscape",
  },
  {
    id: "gallery-ab8a8f0a",
    src: "/images/gallery/ab8a8f0ac16e19392e00edd95fb9d5a4.JPG",
    alt: "Two rows of white modular containers at sunset along a gravel access lane",
    caption: "Modular container array at dusk — operational facility access way",
    category: "site-operations",
    aspect: "portrait",
  },
  {
    id: "gallery-eea3f9fb",
    src: "/images/gallery/eea3f9fb34d79f11eddde180eecf3875.JPG",
    alt: "Crane lowering a power transformer onto a concrete pad near ANTSPACE units",
    caption: "Transformer placement on poured pads — greenfield electrical build-out",
    category: "installation",
    aspect: "landscape",
  },
  {
    id: "gallery-0f1c5f44",
    src: "/images/gallery/0f1c5f44d9606c0f854ff2fe4dc937ae.JPG",
    alt: "Technicians routing power cabling to BITMAIN ANTSPACE containers in snow",
    caption: "Winter commissioning — medium-voltage cabling to ANTSPACE units",
    category: "installation",
    aspect: "landscape",
  },
  {
    id: "gallery-ee0decaf",
    src: "/images/gallery/ee0decaf6f2e7e2c266b816336f6ea00.JPG",
    alt: "Lineworker in a bucket truck servicing overhead lines above containerized equipment",
    caption: "Overhead line work — utility coordination at the facility",
    category: "installation",
    aspect: "portrait",
  },
  {
    id: "gallery-1f4edda1",
    src: "/images/gallery/1f4edda10141afc4b6f217feec1fc182.JPG",
    alt: "Interior aisle of liquid-cooled racks with blue coolant hoses and green floor mat",
    caption: "Liquid-cooled rack aisle — coolant distribution and high-density layout",
    category: "hydro-cooling",
    aspect: "portrait",
  },
  {
    id: "gallery-a57aff96",
    src: "/images/gallery/a57aff96c317994ebab1f608226b55da.JPG",
    alt: "Close-up of hydro-cooled modules with pink corrugated coolant hoses in a rack",
    caption: "Hydro-cooling manifold detail — liquid lines to miner trays",
    category: "hydro-cooling",
    aspect: "portrait",
  },
  {
    id: "gallery-3f4632ee",
    src: "/images/gallery/3f4632ee3839633e42df5f310d9f386a.JPG",
    alt: "Wall-mounted industrial exhaust fans with metal louvers under a corrugated roof",
    caption: "Industrial exhaust fan bank — container ventilation and heat rejection",
    category: "air-cooling",
    aspect: "landscape",
  },
  {
    id: "gallery-a7cbd774",
    src: "/images/gallery/a7cbd774d196f1e549ce95b3d6c5de6b.JPG",
    alt: "Dense racks of air-cooled ASIC miners with power cabling in a white-walled room",
    caption: "Air-cooled ASIC deployment — rack power and network distribution",
    category: "air-cooling",
    aspect: "portrait",
  },
  {
    id: "gallery-aa4fe1d0",
    src: "/images/gallery/aa4fe1d04ef95877d09ec5680e870a3d.JPG",
    alt: "Technician at a laptop testing an ASIC miner with bench power supply",
    caption: "Bench-level miner testing and configuration",
    category: "diagnostics",
    aspect: "landscape",
  },
  {
    id: "gallery-e992f22b",
    src: "/images/gallery/e992f22b8f34d6d072ccfd6c316a2b2a.JPG",
    alt: "Warehouse staging with ASIC miners on a folding table and stacked equipment boxes",
    caption: "Warehouse staging — batch setup and burn-in before field deployment",
    category: "diagnostics",
    aspect: "landscape",
  },
];

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------
export const about = {
  headline: "Built for Uptime",
  intro:
    "QuantScape LLC is a high-density computing facility service provider founded in 2024. We specialize in delivering turnkey infrastructure solutions for large-scale data center and mining operations across North America.",
  story:
    "As one of the earliest pioneers in hydro-cooling operations and maintenance in North America, QuantScape has built its reputation on direct, field-proven experience. Our team has worked hands-on with every major hydro-cooling container model from diverse manufacturers — delivering reliable, standardized support regardless of equipment type. We combine deep technical expertise with a commitment to operational excellence, enabling our clients to maximize uptime, optimize efficiency, and scale infrastructure with confidence.",
  values: [
    {
      title: "Operational Discipline",
      description: "Structured processes, rigorous documentation, and systematic execution. Every task follows protocol.",
    },
    {
      title: "Technical Depth",
      description: "Our teams carry hands-on experience across every major cooling platform and equipment configuration in the field.",
    },
    {
      title: "Reliability First",
      description: "We measure success in uptime. Our clients depend on us to keep critical infrastructure running without interruption.",
    },
    {
      title: "Responsive Execution",
      description: "When something goes wrong, speed matters. Our 24/7 support model ensures immediate mobilization.",
    },
  ],
  stats: [
    { value: "200+", label: "MW Under Management" },
    { value: "10+", label: "Major Deployments" },
    { value: "8", label: "U.S. States" },
    { value: "24/7", label: "Support Coverage" },
  ],
};

// ---------------------------------------------------------------------------
// Contact
// ---------------------------------------------------------------------------
export const contact = {
  headline: "Let's Talk Infrastructure",
  description:
    "Whether you are planning a new deployment, need operational support for an existing facility, or want to discuss how QuantScape can improve your uptime — we are ready to talk.",
};

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------
export const footer = {
  tagline: "Full-stack infrastructure services for high-density computing facilities.",
  copyright: `© ${new Date().getFullYear()} QuantScape LLC. All rights reserved.`,
};
