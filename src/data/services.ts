export interface Service {
  number: string;
  codeId: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  technologies: string[];
  systemType: string;
}

export const services: Service[] = [
  {
    number: "01",
    codeId: "01_FULL_STACK_WEB",
    title: "Full-Stack Web Development",
    tagline: "Modern, responsive and scalable business applications built from interface to database.",
    description:
      "End-to-end engineering of high-concurrency web applications, SaaS products, and customer-facing portals. Focused on scalable React/Next.js architectures, secure Node.js APIs, clean database designs, and sub-second render performance.",
    deliverables: [
      "Custom Next.js & React Web Applications",
      "Robust Node.js & Express RESTful APIs",
      "Authentication & RBAC Permission Systems",
      "Production Performance & SEO Optimization"
    ],
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "Express", "Tailwind CSS"],
    systemType: "Web Applications / APIs"
  },
  {
    number: "02",
    codeId: "02_MOBILE_APP_DEV",
    title: "Mobile Application Development",
    tagline: "Cross-platform React Native and Expo applications for real operational workflows.",
    description:
      "High-performance native iOS and Android applications engineered with React Native and Expo. Specialized in offline-first data synchronization, geofenced tracking, camera/signature captures, and fluid 60 FPS user interfaces.",
    deliverables: [
      "Cross-Platform iOS & Android Mobile Apps",
      "Offline-First SQLite State & Sync Queues",
      "Native Device Hardware Integrations (Camera, GPS, Audio)",
      "App Store & Google Play Build Deployments"
    ],
    technologies: ["React Native", "Expo", "Redux Toolkit", "SQLite", "Firebase", "AsyncStorage"],
    systemType: "iOS / Android Native"
  },
  {
    number: "03",
    codeId: "03_ENTERPRISE_DASHBOARDS",
    title: "Enterprise Dashboards",
    tagline: "Clear reporting and analytics interfaces for finance, sales, HR, manufacturing and logistics.",
    description:
      "Transforming dense operational datasets into decision-ready business intelligence dashboards. Features interactive multi-dimensional filtering, exportable PDF/Excel reports, KPI gauge cards, and live WebSocket telemetry.",
    deliverables: [
      "Multi-Department Executive Command Portals",
      "Real-Time Data Virtualization & Charting",
      "Granular Drill-Down Data Grids & Export Tools",
      "Custom Alerting & Notification Dispatchers"
    ],
    technologies: ["React", "MongoDB", "MySQL", "Recharts", "Node.js", "REST APIs"],
    systemType: "BI / Operational Analytics"
  },
  {
    number: "04",
    codeId: "04_WAREHOUSE_AUTOMATION",
    title: "Warehouse & Business Automation",
    tagline: "Digital workflows for inventory, GRN, document processing, approvals and internal operations.",
    description:
      "Automating repetitive paper-based operational bottlenecks through intelligent document ingestion (OCR), barcode scanning pipelines, approval routing engines, and automated email/SMS dispatches.",
    deliverables: [
      "AI/OCR Ingestion for Supplier Delivery Notes",
      "Barcode & QR Code Scanning Workflows",
      "Automated Multi-Stage Approval Routing",
      "Dock-to-Stock Inventory Traceability"
    ],
    technologies: ["Python", "OCR", "Node.js", "Redis / BullMQ", "MySQL / MongoDB", "Express"],
    systemType: "Workflow Automation"
  },
  {
    number: "05",
    codeId: "05_CUSTOM_WORDPRESS",
    title: "WordPress & Custom Plugins",
    tagline: "Tailored WordPress websites, themes, plugins and business integrations.",
    description:
      "Bespoke WordPress architecture engineered for speed, security, and effortless client editorial control. Custom object-oriented PHP plugins, headless REST APIs, tailored WooCommerce checkout experiences, and zero bloat.",
    deliverables: [
      "Bespoke OOP PHP Plugin Development",
      "Fast, Custom WordPress Theme Architecture",
      "WooCommerce Custom Gateways & Extensions",
      "Headless WordPress & ACF Flexible Layouts"
    ],
    technologies: ["WordPress", "PHP (OOP)", "WooCommerce", "MySQL", "JavaScript", "Elementor Pro"],
    systemType: "Custom CMS & WooCommerce"
  },
  {
    number: "06",
    codeId: "06_SHOPIFY_DEV",
    title: "Shopify Development & Storefronts",
    tagline: "Bespoke high-converting Shopify themes, custom Liquid sections, and headless eCommerce architectures.",
    description:
      "Custom Shopify storefront engineering tailored for modern eCommerce brands. Specializing in bespoke Liquid theme development, custom interactive product builders, app integrations, checkout customizations, conversion-rate optimization, and headless storefronts using the Shopify Storefront API.",
    deliverables: [
      "Custom Liquid Theme Development & Sections",
      "Shopify Storefront API & Headless React Integrations",
      "Custom App Integrations & Checkout Workflows",
      "Speed Optimization, Core Web Vitals & CRO UX"
    ],
    technologies: ["Shopify", "Liquid", "Storefront API", "GraphQL", "JavaScript (ES6+)", "Tailwind CSS"],
    systemType: "eCommerce / Storefronts"
  }
];
