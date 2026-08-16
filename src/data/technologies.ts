export interface TechCategory {
  name: string;
  codeName: string;
  description: string;
  skills: {
    name: string;
    level: "Core" | "Advanced" | "Specialized";
    useCase: string;
  }[];
}

export const techCategories: TechCategory[] = [
  {
    name: "Mobile Development",
    codeName: "01_MOBILE",
    description: "Cross-platform iOS and Android apps with background services, real-time GPS, and offline-first state.",
    skills: [
      { name: "React Native", level: "Core", useCase: "Cross-platform mobile applications for iOS & Android" },
      { name: "Expo (SDK 54–56)", level: "Core", useCase: "EAS Updates, custom native plugins, rapid builds" },
      { name: "TypeScript", level: "Core", useCase: "Strict type safety across mobile & full-stack systems" },
      { name: "React Navigation", level: "Core", useCase: "Role-based ACL nested stack and tab navigation" },
      { name: "Reanimated & Moti", level: "Advanced", useCase: "Fluid 60 FPS gesture animations & physics transitions" },
      { name: "Vision Camera", level: "Advanced", useCase: "Real-time barcode, QR code scanning & camera feeds" },
      { name: "Background Actions / Fetch", level: "Advanced", useCase: "Persistent background location & telemetry tracking" },
      { name: "Lottie", level: "Advanced", useCase: "Vector-based micro-animations and loading feedback" }
    ]
  },
  {
    name: "Web & Full-Stack",
    codeName: "02_FULLSTACK",
    description: "Modern web dashboards, server-side APIs, and scalable JavaScript backends.",
    skills: [
      { name: "React.js & Vite", level: "Core", useCase: "High-speed Single Page Applications & dashboards" },
      { name: "Next.js (App Router)", level: "Core", useCase: "Server components, SSR/SSG, and SEO architectures" },
      { name: "Node.js & Express.js", level: "Core", useCase: "RESTful microservices, middleware, and controllers" },
      { name: "JavaScript (ES6+)", level: "Core", useCase: "Modern asynchronous architecture and DOM logic" },
      { name: "WordPress & WooCommerce", level: "Core", useCase: "Custom theme development & bespoke business extensions" },
      { name: "Shopify & Liquid", level: "Core", useCase: "Bespoke themes, Storefront API & custom Liquid sections" },
      { name: "PHP", level: "Advanced", useCase: "Custom plugins, secure nonces, and backend scripts" },
      { name: "HTML5 & CSS3 / Bootstrap", level: "Core", useCase: "Semantic, accessible, and responsive layouts" }
    ]
  },
  {
    name: "State & Data Management",
    codeName: "03_STATE_DATA",
    description: "Predictable central client states, secure on-device vaults, and bidirectional real-time channels.",
    skills: [
      { name: "TanStack React Query", level: "Core", useCase: "Server state caching, optimistic mutations, refetching" },
      { name: "Zustand", level: "Core", useCase: "Lightweight reactive global client state stores" },
      { name: "Socket.IO", level: "Advanced", useCase: "Bidirectional multi-user chat and live telemetry" },
      { name: "AsyncStorage & SecureStore", level: "Core", useCase: "Hardware-backed biometric vaults & offline storage" },
      { name: "Axios & RESTful APIs", level: "Core", useCase: "HTTP request interceptors and token refresh loops" },
      { name: "JWT & ACL Auth", level: "Core", useCase: "Role-based token authentication & route protection" }
    ]
  },
  {
    name: "Databases & Storage",
    codeName: "04_DATABASES",
    description: "Document collections and relational database schemas with high data integrity.",
    skills: [
      { name: "MongoDB", level: "Core", useCase: "Document collections, time-series data & Mongoose ORM" },
      { name: "MySQL", level: "Core", useCase: "Relational database tables, normalization, transactions" },
      { name: "Database Operations", level: "Advanced", useCase: "Data management, integrity auditing, indexing" }
    ]
  },
  {
    name: "Cloud & DevOps",
    codeName: "05_CLOUD_DEVOPS",
    description: "Cloud integrations, security gates, image CDNs, and version control workflows.",
    skills: [
      { name: "Firebase Cloud Messaging", level: "Core", useCase: "Automated real-time push notifications & alert dispatch" },
      { name: "Cloudflare Turnstile", level: "Advanced", useCase: "Bot prevention & enterprise mobile security verification" },
      { name: "Cloudinary", level: "Advanced", useCase: "Bill tracking, document compression & image CDN hosting" },
      { name: "Git & GitHub", level: "Core", useCase: "Branching strategies, releases, open-source repositories" },
      { name: "EAS Updates", level: "Advanced", useCase: "Instant over-the-air mobile production deployments" }
    ]
  },
  {
    name: "Systems, Native & 3D",
    codeName: "06_SYSTEMS_3D",
    description: "Augmented Reality, spatial computing, C# simulation engines, and CRM systems.",
    skills: [
      { name: "C# & Unity 3D", level: "Advanced", useCase: "Interactive 3D simulation engines and virtual laboratories" },
      { name: "ARKit & ARCore", level: "Advanced", useCase: "Spatial plane detection & real-world 3D model tracking" },
      { name: "Blender 3D", level: "Specialized", useCase: "Precision 3D hardware component modeling & PBR texturing" },
      { name: "Salesforce Administrator", level: "Specialized", useCase: "Salesforce CRM configuration & enterprise administration" },
      { name: "Salesforce Flow Builder", level: "Specialized", useCase: "Automated business workflow & process routing" }
    ]
  }
];
