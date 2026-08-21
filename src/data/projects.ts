export interface Project {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: string;
  year: string;
  role: string;
  tagline: string;
  description: string;
  overview: string;
  challenge: string;
  approach: string;
  highlight: string;
  technologies: string[];
  features: string[];
  metrics: { label: string; value: string }[];
  architecture: {
    frontend: string[];
    backend: string[];
    database: string[];
    integrations: string[];
  };
  codeSnippet?: {
    language: string;
    filename: string;
    code: string;
  };
  results: string;
  color: string;
}

export const projects: Project[] = [
  {
    id: "dome-app",
    slug: "dome-enterprise-platform",
    number: "01",
    title: "DOME Enterprise Platform",
    category: "Enterprise Portal",
    year: "2026",
    role: "Lead Mobile & Systems Developer",
    tagline: "Enterprise portal connecting finance, HR, CRM, sales, logistics and operational reporting.",
    description: "Enterprise portal connecting finance, HR, CRM, sales, logistics and operational reporting.",
    overview: "Built a secure enterprise management mobile platform engineered for multi-tier corporate operations. The application unifies employee self-service, dynamic HR approvals, CRM pipeline leads, supply chain logistics, and executive analytics into a seamless mobile interface.",
    challenge: "Enforcing strict Access Control List (ACL) route protection and token rotation on mobile while maintaining sub-second query speeds.",
    approach: "Implemented ACL-driven navigation and hardware-backed biometric authentication. Integrated real-time push notifications, custom interactive chart engines, and dynamic Over-The-Air updates.",
    highlight: "ACL-driven biometric route security and real-time HR & CRM operations.",
    technologies: ["React Native", "Expo", "Node.js"],
    features: [
      "Permission-aware role-based navigation",
      "Hardware biometrics integration",
      "Real-time push notifications",
      "Interactive data visualizations"
    ],
    metrics: [
      { label: "Security Layer", value: "Biometric" },
      { label: "Updates", value: "EAS Dynamic OTA" }
    ],
    architecture: {
      frontend: ["React Native", "Expo SDK"],
      backend: ["Node.js API Gateway"],
      database: ["Expo SecureStore", "MongoDB"],
      integrations: ["Firebase Cloud Messaging"]
    },
    results: "Delivered an enterprise-grade mobile application that eliminated manual HR paperwork and expedited executive approval cycles.",
    color: "#FF4D1C"
  },
  {
    id: "matrix-ios",
    slug: "matrix-field-service",
    number: "02",
    title: "Matrix Field Service Application",
    category: "Mobile Field Service",
    year: "2026",
    role: "Mobile Systems Engineer",
    tagline: "React Native field-service application for technicians, clients and operational teams.",
    description: "React Native field-service application for technicians, clients and operational teams.",
    overview: "Matrix is a high-concurrency field dispatch and service coordination platform. It empowers on-site technicians and dispatch managers to coordinate work orders, verify equipment via QR scans, and record geotagged job completions.",
    challenge: "Maintaining battery-efficient continuous background geolocation tracking and offline attendance fallback mechanisms.",
    approach: "Engineered continuous background location tracking, GPS-based completion validation, offline attendance fallback, and dynamic QR equipment validation.",
    highlight: "Continuous background GPS tracking and dynamic QR equipment validation.",
    technologies: ["React Native", "Expo", "Firebase"],
    features: [
      "Continuous background location tracking",
      "Dynamic QR code equipment validation",
      "Socket.IO real-time multi-user chat",
      "Offline attendance fallback mechanism"
    ],
    metrics: [
      { label: "Platform", value: "iOS & Android" },
      { label: "Telemetry", value: "Background GPS" }
    ],
    architecture: {
      frontend: ["React Native", "Expo"],
      backend: ["Node.js API", "Socket.IO"],
      database: ["SQLite", "MongoDB"],
      integrations: ["Google Geocoding"]
    },
    results: "Equipped field technicians with pinpoint GPS verification, eliminated unverified service calls, and accelerated response times.",
    color: "#BFAF9B"
  },
  {
    id: "warehouse-grn",
    slug: "warehouse-grn-automation",
    number: "03",
    title: "Warehouse & GRN Automation",
    category: "Warehouse Solutions",
    year: "2026",
    role: "Full-Stack Developer",
    tagline: "Warehouse system using document extraction, purchase-order matching, batch handling and SAP integration.",
    description: "Warehouse system using document extraction, purchase-order matching, batch handling and SAP integration.",
    overview: "An automated warehouse management system designed to streamline Goods Receipt Note (GRN) processes, perform document extraction, and match purchase orders with high accuracy while directly integrating with SAP workflows.",
    challenge: "Parsing varied document formats and accurately matching extracted data against live SAP purchase orders.",
    approach: "Developed a robust extraction engine and a web-based dashboard for batch handling, ensuring seamless synchronization with SAP APIs.",
    highlight: "Automated purchase-order matching and SAP integration.",
    technologies: ["Next.js", "Node.js", "SAP API"],
    features: [
      "Document data extraction",
      "Automated purchase-order matching",
      "Batch handling capabilities",
      "Direct SAP integration"
    ],
    metrics: [
      { label: "Integration", value: "SAP Business One" },
      { label: "Process", value: "GRN Automation" }
    ],
    architecture: {
      frontend: ["Next.js", "React"],
      backend: ["Node.js", "Python (Extraction)"],
      database: ["PostgreSQL"],
      integrations: ["SAP API"]
    },
    results: "Significantly reduced manual data entry errors and expedited the goods receipt process in the warehouse.",
    color: "#FF4D1C"
  },
  {
    id: "sap-dashboard",
    slug: "sap-production-dashboard",
    number: "04",
    title: "SAP Business One Production Dashboard",
    category: "Enterprise Systems",
    year: "2025",
    role: "Full-Stack Developer",
    tagline: "Production intelligence covering machine performance, manufacturing trends, inventory and cost analysis.",
    description: "Production intelligence covering machine performance, manufacturing trends, inventory and cost analysis.",
    overview: "A comprehensive production intelligence dashboard that surfaces critical manufacturing data from SAP Business One. It visualizes machine performance, cost analysis, and inventory levels in real-time.",
    challenge: "Aggregating large datasets from SAP and rendering them without performance degradation on the client side.",
    approach: "Utilized efficient data caching strategies and highly optimized chart libraries to present actionable intelligence.",
    highlight: "Real-time production intelligence and manufacturing trends.",
    technologies: ["React", "SAP B1", "SQL Server"],
    features: [
      "Machine performance monitoring",
      "Manufacturing trends analysis",
      "Inventory tracking",
      "Cost analysis visualization"
    ],
    metrics: [
      { label: "Data Source", value: "SAP B1" },
      { label: "Visualization", value: "Real-Time Charts" }
    ],
    architecture: {
      frontend: ["React", "Recharts"],
      backend: ["Node.js API"],
      database: ["SQL Server"],
      integrations: ["SAP B1 Service Layer"]
    },
    results: "Provided stakeholders with immediate visibility into production costs and machine efficiency, driving better operational decisions.",
    color: "#BFAF9B"
  },
  {
    id: "ayat-mobile",
    slug: "quran-ayat-mobile",
    number: "05",
    title: "Quran / Ayat Mobile Application",
    category: "Mobile Application",
    year: "2026",
    role: "Lead Mobile Developer",
    tagline: "A mobile Islamic companion application with Quran reading and useful daily features.",
    description: "A mobile Islamic companion application with Quran reading and useful daily features.",
    overview: "A modern, distraction-free spiritual companion built on React Native. It integrates crisp scripture typography, ayah-by-ayah audio playback, and dynamic prayer calculation algorithms.",
    challenge: "Delivering high-precision prayer time calculations and smooth 60 FPS performance while managing offline audio streaming.",
    approach: "Built with efficient caching for audio and translation. Integrated native device sensors for the Qibla compass and digital Tasbeeh.",
    highlight: "Seamless scripture navigation and hardware sensor integration.",
    technologies: ["React Native", "Expo", "TypeScript"],
    features: [
      "Quran scripture navigation",
      "Seamless Ayah-level audio playback",
      "Hardware sensor GPS-based Qibla compass",
      "Digital Tasbeeh counter"
    ],
    metrics: [
      { label: "Framework", value: "Expo" },
      { label: "Sensors", value: "GPS + Magnetometer" }
    ],
    architecture: {
      frontend: ["React Native", "Expo Sensors"],
      backend: ["RESTful APIs"],
      database: ["SQLite Local"],
      integrations: ["Audio Streaming Engine"]
    },
    results: "Delivered a respected application with seamless hardware integration and responsive audio streaming.",
    color: "#FF4D1C"
  },
  {
    id: "citi-books",
    slug: "citi-books-platform",
    number: "06",
    title: "Citi Books Platform",
    category: "Web Platforms",
    year: "2026",
    role: "Full-Stack Architect",
    tagline: "A connected web, mobile and backend platform supporting business operations.",
    description: "A connected web, mobile and backend platform supporting business operations.",
    overview: "A comprehensive business management and order execution platform. It connects a high-speed web dashboard with a mobile application for field representatives.",
    challenge: "Synchronizing inventory low-stock alerts and offline sales order queues across web and mobile surfaces.",
    approach: "Architected Kanban task workflows, bill tracking, inventory alerts, and offline action queuing.",
    highlight: "Connected web and mobile ecosystem for end-to-end operations.",
    technologies: ["React", "Node.js", "MongoDB"],
    features: [
      "Web dashboard with real-time sales reporting",
      "Mobile companion app for field sales",
      "Kanban-style task workflows",
      "Automated bill receipt attachment"
    ],
    metrics: [
      { label: "Ecosystem", value: "Web + Mobile + API" },
      { label: "Backend", value: "Node.js & MongoDB" }
    ],
    architecture: {
      frontend: ["React", "Expo"],
      backend: ["Node.js", "Express.js"],
      database: ["MongoDB Atlas"],
      integrations: ["Cloudinary API"]
    },
    results: "Streamlined multi-store inventory audits and provided live revenue telemetry across all distribution points.",
    color: "#BFAF9B"
  }
];
