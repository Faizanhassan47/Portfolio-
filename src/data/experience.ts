export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  type: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  leadership?: string;
}

export const educationInfo: EducationItem = {
  degree: "Bachelor of Science in Computer Science (BS-CS)",
  institution: "HITEC University",
  location: "Taxila, Pakistan",
  period: "Jan 2020 – Apr 2024",
  leadership: "Head of Logistics — HITEC Media Club"
};

export const experienceTimeline: ExperienceItem[] = [
  {
    period: "Jan 2026 — Present",
    role: "Web Developer & Frontend Developer",
    organization: "Visole Group of Companies",
    location: "Rawalpindi, Pakistan",
    type: "Full-Time",
    description:
      "Architect, build, and maintain dynamic web applications and modern WordPress implementations for enterprise client portfolios.",
    highlights: [
      "Architect, build, and maintain dynamic web applications and modern WordPress implementations for enterprise portfolios.",
      "Create custom themes and expand plugin architectures to support bespoke business workflows and third-party integrations.",
      "Execute optimization strategies targeting page speed, Core Web Vitals, dynamic UI performance, and mobile responsiveness."
    ],
    technologies: ["React", "Vite", "Node.js", "WordPress", "PHP", "WooCommerce", "JavaScript (ES6+)", "REST APIs"]
  },
  {
    period: "Sep 2025 — Nov 2025",
    role: "WordPress Developer",
    organization: "Alestra Solution",
    location: "Islamabad, Pakistan",
    type: "Contract / Full-Stack",
    description:
      "Delivered client-side web platforms with scalable layouts, mobile responsiveness, and optimized performance standards.",
    highlights: [
      "Delivered client-side web platforms with scalable layouts, mobile responsiveness, and high performance.",
      "Implemented modular UI elements using CSS/Bootstrap and PHP script snippets to expand content management features."
    ],
    technologies: ["WordPress", "PHP", "Bootstrap", "CSS3", "JavaScript", "MySQL"]
  },
  {
    period: "Jun 2025 — Sep 2025",
    role: "WordPress Developer",
    organization: "Digital Blocs",
    location: "Islamabad, Pakistan",
    type: "Full-Stack Development",
    description:
      "Built customized web platforms through custom theme development, template creation, and targeted plugin configuration.",
    highlights: [
      "Engineered bespoke WordPress themes and optimized custom templates.",
      "Configured specialized plugin workflows for e-commerce and commercial business clients."
    ],
    technologies: ["WordPress", "PHP", "WooCommerce", "HTML5", "CSS3", "JavaScript"]
  },
  {
    period: "Oct 2024 — Jun 2025",
    role: "Data Management Assistant",
    organization: "Muslim Hands",
    location: "Islamabad, Pakistan",
    type: "Data Management",
    description:
      "Managed backend data operations, system record maintenance, and database tracking accuracy for the PSRP country office project.",
    highlights: [
      "Managed backend data operations and structured system record maintenance.",
      "Ensured high database tracking accuracy for the nationwide PSRP country office project."
    ],
    technologies: ["MySQL", "Database Management", "Data Operations", "Reporting"]
  },
  {
    period: "Jun 2023 — Oct 2023",
    role: "Junior UI/UX Designer",
    organization: "Buraq AI",
    location: "Islamabad, Pakistan",
    type: "Product Design",
    description:
      "Created interactive visual layout designs, mobile wireframes, and prototypes focused on enhancing overall software usability.",
    highlights: [
      "Designed mobile wireframes, user flow prototypes, and responsive interface systems.",
      "Collaborated closely with engineering teams to bridge UI/UX design tokens with frontend implementation."
    ],
    technologies: ["UI/UX Design", "Wireframing", "Prototyping", "User Experience", "Figma"]
  }
];

export const clientWebProjects = [
  { name: "Afridi Traders", description: "Commercial web app for trading services." },
  { name: "Citi Books", description: "E-commerce store & checkout setup." },
  { name: "Zarmaghan", description: "Modern corporate brand platform." },
  { name: "Petro Coal", description: "Industrial B2B lead generation portal." },
  { name: "Homelyheart", description: "WooCommerce home goods store." },
  { name: "Econ with Ambreen", description: "Educational platform & course blog." },
  { name: "Optivise", description: "Corporate business consultancy site." },
  { name: "Embervive", description: "Personal coaching & service booking portal." },
  { name: "Zar Goods", description: "Mobile-first digital product showcase." }
];

export const personalInfo = {
  name: "Muhammad Faizan",
  initials: "MF",
  primaryTitle: "Full-Stack Developer & Digital Product Builder",
  alternativeHeroTitle: "I BUILD DIGITAL PRODUCTS THAT MOVE BUSINESSES FORWARD",
  location: "G11/3, Islamabad, Pakistan",
  phone: "(+92) 310460472",
  timezone: "Asia/Karachi (PKT, UTC+5)",
  availability: "Available for selected projects & remote opportunities",
  linkedin: "https://www.linkedin.com/in/m-faizan-dev",
  github: "https://github.com/Faizanhassan47",
  researchGate: "https://www.researchgate.net/profile/Muhammad-Hassan-329",
  email: "faizanhassan47@gmail.com",
  manifesto: {
    heading: "CODE WITH PURPOSE. SYSTEMS WITH IMPACT.",
    subheading: "I DON'T JUST WRITE CODE. I BUILD TO SOLVE.",
    paragraph:
      "Innovative Mobile & Web Application Developer specializing in React Native, Expo, Full-Stack JavaScript (Node.js, Express, MongoDB), and WordPress Development. Proven expertise in architecting complex enterprise platforms, real-time GPS tracking systems, background services, and offline-first mobile applications.",
    principles: [
      {
        number: "01",
        title: "Systems over Syntax",
        description: "Code is a vehicle for solving tangible operational problems. True engineering excellence delivers resilience, security, and measurable value."
      },
      {
        number: "02",
        title: "Offline-First & Real-Time Performance",
        description: "From background geolocation and Socket.IO real-time channels to SQLite persistence and biometric ACL routes."
      },
      {
        number: "03",
        title: "Full-Stack End-to-End Ownership",
        description: "Architecting from MongoDB/SQL schemas and RESTful microservices up to fluid 60 FPS mobile and web user interfaces."
      }
    ]
  }
};
