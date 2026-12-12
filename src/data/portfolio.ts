export type ProjectId = "myrpk" | "pos-myrpk" | "banpang" | "klik-sphp";

export interface PortfolioProject {
  id: ProjectId;
  ticketNumber: string;
  title: string;
  shortTag: string;
  description: string;
  tech: string[];
  status: "Live";
  link: string;
  deliverySteps: {
    actionLabel: string;
    detail: string;
  }[];
  summaryMetric: string;
}

export interface PortfolioSkill {
  id: string;
  name: string;
  level: "Expert" | "Advanced";
  iconKey: "smartphone" | "code" | "database" | "palette" | "globe" | "git";
  reefNote: string;
  usedIn: ProjectId[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  highlight: string;
}

export const PROFILE = {
  fullName: "Mahran Radifan Zhafir",
  nickname: "Manokrajin",
  role: "Sales & Marketing | Flutter Developer",
  location: "Banda Aceh, ID",
  yearsExperience: "3+ Years Experience",
  appsPublished: "4+ Live Apps",
  currentCompany: "Perum Bulog",
  avatar: "/manok.png",
  resumeUrl: "/resume.pdf",
  links: {
    github: "https://github.com/manokrajin",
    linkedin: "https://www.linkedin.com/in/mahranradifanz/",
    email: "mailto:mahran.raja@gmail.com",
    emailDisplay: "mahran.raja@gmail.com",
  },
  aboutParagraphs: [
    "Dedicated Sales and Marketing Professional and experienced Flutter Developer with a strong focus on national food security, logistics operations, and digital transformation. I specialize in building and optimizing mobile solutions while currently managing distribution and sales orders for the SPHP (Stabilization of Food Supply and Prices) rice program at Perum Bulog.",
    "With a solid background in software engineering (delivering 4+ production apps using Flutter and native Android fundamentals), I bridge the gap between physical supply chain management and digital operations—onboarding distribution partners, streamlining warehouse documentation, and ensuring compliance while deploying tech that drives logistics efficiency.",
  ],
};

export const SPONGE_FACTS = [
  "I'm ready! Mahran shipped 4+ live Flutter apps on Google Play for Perum Bulog!",
  "Order up! He now manages SPHP rice sales orders & partner onboarding at Perum Bulog.",
  "Flutter + Dart Expert! Clean mobile architecture meets real-world warehouse logistics.",
  "Click any order ticket below to test live animated app deliveries at the counter!",
];

export const PATRICK_FACTS = [
  "Is Flutter an instrument? No, it's what Mahran uses to build fast Android & iOS apps!",
  "Whoa! He connects physical rice warehouses with mobile POS, GPS & Firebase tracking!",
  "Wanna go jellyfishing? Scroll down to the Bikini Bottom Arcade to catch some!",
  "Based in Jakarta, ID with 3+ years bridging software engineering & national food supply!",
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: "myrpk",
    ticketNumber: "#01",
    title: "myRPK",
    shortTag: "Commerce & Inventory",
    description:
      "Full-featured shopping app with payment integration and real-time inventory for Perum Bulog",
    tech: ["Flutter", "Firebase", "Datadog", "Provider"],
    status: "Live",
    link: "https://play.google.com/store/apps/details?id=com.bulog.myRPK&hl=id",
    summaryMetric: "Live Commerce + Payment Sync",
    deliverySteps: [
      {
        actionLabel: "Add Stock Order",
        detail: "Partner selects SPHP rice & staple goods in real-time catalog",
      },
      {
        actionLabel: "Confirm Payment",
        detail: "Payment verified & warehouse inventory updated via Firebase",
      },
      {
        actionLabel: "Dispatch Delivery",
        detail: "Reef scooter dispatches order straight to RPK store partner",
      },
    ],
  },
  {
    id: "pos-myrpk",
    ticketNumber: "#02",
    title: "POS myRPK",
    shortTag: "Point of Sale",
    description:
      "Point of Sale system for myRPK with inventory management and sales tracking",
    tech: ["Flutter", "Hive DB", "Receipt Printer", "Provider"],
    status: "Live",
    link: "https://play.google.com/store/apps/details?id=com.bulog.rpk_pos&hl=id",
    summaryMetric: "Offline-First POS + Receipt Print",
    deliverySteps: [
      {
        actionLabel: "Scan Counter Items",
        detail: "Cashier scans rice packs & daily essentials at the register",
      },
      {
        actionLabel: "Save to Hive DB",
        detail: "Offline-ready local sales ledger records transaction instantly",
      },
      {
        actionLabel: "Print Thermal Receipt",
        detail: "Bluetooth receipt printer outputs itemized customer slip",
      },
    ],
  },
  {
    id: "banpang",
    ticketNumber: "#03",
    title: "Banpang Mobile",
    shortTag: "Field Aid Logistics",
    description:
      "An application for Drivers and Field Officers for the documentation and reporting of the Indonesian government's food aid distribution activities.",
    tech: [
      "Flutter",
      "Drift DB",
      "Geolocator",
      "Firebase",
      "Datadog",
      "Crashlytics",
    ],
    status: "Live",
    link: "https://play.google.com/store/apps/details?id=com.bulog.banpang&hl=id",
    summaryMetric: "GPS Field Proof & Reporting",
    deliverySteps: [
      {
        actionLabel: "Lock GPS Coordinates",
        detail: "Geolocator verifies driver arrival at distribution point",
      },
      {
        actionLabel: "Deliver Food Aid",
        detail: "Field officer records beneficiary handover offline in Drift DB",
      },
      {
        actionLabel: "Verify & Sync Report",
        detail: "Timestamped documentation syncs with Firebase & Datadog",
      },
    ],
  },
  {
    id: "klik-sphp",
    ticketNumber: "#04",
    title: "Klik SPHP",
    shortTag: "SPHP E-Commerce",
    description:
      "E-commerce platform for Perum Bulog's SPHP program, integrated with inventory management and sales tracking",
    tech: ["Flutter", "Datadog", "Riverpod", "Firebase", "Crashlytics"],
    status: "Live",
    link: "https://play.google.com/store/apps/details?id=com.bulog.klik_sphp_mobile",
    summaryMetric: "Riverpod State + SPHP Tracking",
    deliverySteps: [
      {
        actionLabel: "Choose SPHP Allocation",
        detail: "Order SPHP rice quota with Riverpod live stock checks",
      },
      {
        actionLabel: "Ring Warehouse Order",
        detail: "Order queued and monitored via Datadog & Crashlytics",
      },
      {
        actionLabel: "Ship SPHP Crates",
        detail: "Sales tracking updates live as SPHP crates leave warehouse",
      },
    ],
  },
];

export const SKILLS: PortfolioSkill[] = [
  {
    id: "flutter",
    name: "Flutter",
    level: "Expert",
    iconKey: "smartphone",
    reefNote: "Cross-platform mobile UI & production logistics apps",
    usedIn: ["myrpk", "pos-myrpk", "banpang", "klik-sphp"],
  },
  {
    id: "dart",
    name: "Dart",
    level: "Expert",
    iconKey: "code",
    reefNote: "Type-safe state management with Provider & Riverpod",
    usedIn: ["myrpk", "pos-myrpk", "banpang", "klik-sphp"],
  },
  {
    id: "firebase",
    name: "Firebase",
    level: "Advanced",
    iconKey: "database",
    reefNote: "Real-time cloud sync, analytics, and Crashlytics monitoring",
    usedIn: ["myrpk", "banpang", "klik-sphp"],
  },
  {
    id: "ui-ux",
    name: "UI/UX Design",
    level: "Advanced",
    iconKey: "palette",
    reefNote: "Fast, intuitive field-officer and retail POS interfaces",
    usedIn: ["myrpk", "pos-myrpk", "klik-sphp"],
  },
  {
    id: "rest-apis",
    name: "REST APIs",
    level: "Advanced",
    iconKey: "globe",
    reefNote: "Reliable warehouse inventory, payment, and order endpoints",
    usedIn: ["myrpk", "banpang", "klik-sphp"],
  },
  {
    id: "git",
    name: "Git",
    level: "Advanced",
    iconKey: "git",
    reefNote: "Collaborative release workflows and production hotfixes",
    usedIn: ["myrpk", "pos-myrpk", "banpang", "klik-sphp"],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "bulog-sales",
    role: "Staff Pemasaran",
    company: "Perum Bulog",
    period: "April 2026 - Present",
    highlight: "SPHP Rice Program & Partner Onboarding",
    description:
      "Managing distribution and sales orders for the SPHP (Stabilization of Food Supply and Prices) rice program, onboarding new distribution partners, and streamlining warehouse administrative workflows.",
  },
  {
    id: "bulog-it",
    role: "IT Specialist Developer",
    company: "Perum Bulog",
    period: "2023 - April 2026",
    highlight: "4+ Multi-Platform Flutter Production Apps",
    description:
      "Responsible for developing multi-platform applications using Flutter, including custom logistics, POS, and distribution tracking platforms.",
  },
  {
    id: "pakthani-pm",
    role: "Project Manager",
    company: "Pakthani",
    period: "2022",
    highlight: "End-to-End PWA Team Delivery",
    description:
      "Leading a team of developers to deliver high-quality PWA on time.",
  },
];
