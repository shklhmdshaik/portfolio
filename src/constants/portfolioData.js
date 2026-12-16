import profileImage from "../assets/images/shakeel.jpeg";
import brandLogo from "../assets/images/shakeel_logo.png";

export const SITE_METADATA = {
  brandName: "Shakeel Ahmed",
  fullName: "Shakeel Ahmed",
  roleTitle: "Front-End Developer",
  logo: brandLogo,
  logoAlt: "Shakeel Ahmed Logo",
  defaultTheme: "dark",
  themeStorageKey: "shakeel_portfolio_theme",
};

export const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const UI_LABELS = {
  themeToggle: {
    darkLabel: "Switch to Light Mode",
    lightLabel: "Switch to Dark Mode",
  },
  projects: {
    allFilter: "All Projects",
    searchPlaceholder: "Filter by project name or technology...",
    viewDetailsBtn: "View Project Details",
    emptyState: "No projects match the selected filter criteria.",
    resetFilterBtn: "Reset Filters",
    modalLabels: {
      overview: "Project Overview",
      architecture: "Key Features & Contributions",
      deliverables: "Key Deliverables & Impact",
      techStack: "Technology Stack",
      closeBtn: "Close",
    },
  },
  skills: {
    allCategory: "All Skills",
    proficiencyLabel: "Proficiency",
    coreStackNote: "Core stack = used daily in current role; Proficient = production experience; Working knowledge = project exposure.",
  },
  contact: {
    copyText: "Copy",
    copiedText: "Copied!",
    openLinkText: "Open",
    formTitle: "Send a Direct Message",
    formSubtitle:
      "Fill out the quick form below to compose a pre-formatted email directly to my inbox.",
    fields: {
      nameLabel: "Your Name",
      namePlaceholder: "e.g., Sarah Jenkins",
      emailLabel: "Your Email",
      emailPlaceholder: "e.g., sarah@company.com",
      subjectLabel: "Subject",
      subjectPlaceholder: "e.g., React.js / Front-End Developer Opportunity",
      messageLabel: "Message",
      messagePlaceholder:
        "Hi Shakeel, I came across your portfolio and would love to discuss a role...",
    },
    submitBtn: "Compose Email",
    validationError: "Please fill in all required fields before sending.",
    successMessage: "Opening your email client with your pre-filled message!",
  },
  scrollToTop: "Scroll to top",
  errorBoundary: {
    title: "Something went wrong while rendering this view.",
    subtitle: "Please refresh the page or click below to recover.",
    retryBtn: "Try Again",
  },
  loadingFallback: "Loading portfolio modules...",
};

export const HERO_DATA = {
  sectionId: "home",
  greetingBadge: "6+ Years Experience • Dubai, United Arab Emirates",
  fullName: "Shakeel Ahmed",
  primaryRole: "Front-End Developer",
  roles: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
  summary:
    "Building scalable, responsive and high-performance web applications with modern front-end technologies.",
  profileImage,
  profileImageAlt: "Shakeel Ahmed - Front-End Developer",
  quickHighlights: [
    { icon: "code", text: "React.js & Next.js" },
    { icon: "layers", text: "TypeScript & Modern State Management" },
    { icon: "checkCircle", text: "Tailwind CSS & Responsive UI" },
  ],
  primaryCta: {
    label: "View Projects",
    href: "#projects",
  },
  secondaryCta: {
    label: "Contact Me",
    href: "#contact",
  },
  resumeCta: {
    label: "Download Resume",
    fileName: "Shakeel-Ahmed-Front-End-Developer-Resume.pdf",
  },
};

export const ABOUT_DATA = {
  sectionId: "about",
  badge: "Summary",
  title: "About Me",
  subtitle:
    "Front-End expertise focused on building maintainable, scalable and user-friendly digital experiences.",
  paragraphs: [
    "Front-End Developer with 6+ years of experience building responsive, scalable and user-focused web applications.",
    "Experienced in React.js, Next.js, TypeScript, JavaScript and Tailwind CSS, with hands-on experience integrating REST APIs, CMS platforms and modern front-end architectures.",
    "Passionate about building reusable components, improving application performance, writing maintainable code and delivering seamless user experiences.",
    "Early career: worked in the core mechanical field from 2007 to 2017 across multiple companies in India, including 2.5 years in Oman, before moving into front-end development.",
  ],
  highlights: [
    {
      value: "6+",
      label: "Years of Experience",
      detail: "Front-End Development",
    },
    {
      value: "4",
      label: "Companies",
      detail: "WeStay, Careersmith, Cognizant & CodeOn",
    },
    {
      value: "26",
      label: "Technologies & Skills",
      detail: "Front-End, APIs & CMS",
    },
    {
      value: "EN/AR",
      label: "RTL Interfaces",
      detail: "English & Arabic UI Development",
    },
  ],
  pillars: [
    {
      id: "reusable-ui",
      icon: "layers",
      title: "Reusable Component Libraries",
      description:
        "Building scalable, reusable UI components, interactive cards, and mobile-first layouts using Next.js, React.js, TypeScript, Tailwind CSS, shadcn/ui, and Radix UI.",
    },
    {
      id: "performance",
      icon: "code",
      title: "Performance & SEO Optimization",
      description:
        "Developing SEO-friendly, high-performance applications with Next.js SSR, dynamic imports, lazy loading, image optimization, and Core Web Vitals.",
    },
    {
      id: "collaboration",
      icon: "tools",
      title: "API, CMS & Agile Delivery",
      description:
        "Integrating REST APIs with Axios, managing dynamic content with Contentful CMS, and collaborating across UX and backend teams in Agile/Scrum workflows.",
    },
  ],
};

export const EXPERIENCE_DATA = {
  sectionId: "experience",
  badge: "Career Journey",
  title: "Experience",
  subtitle:
    "6+ years of professional Front-End and React.js development experience.",
  timeline: [
    {
      id: "exp-westay",
      company: "WeStay",
      role: "Front-End Developer",
      period: "November 2025 - Present",
      location: "Dubai, United Arab Emirates",
      focus: "WeStay • Dubai, United Arab Emirates",
      summary:
        "Developed customer-facing, admin and catalogue applications using Next.js, React.js and TypeScript.",
      achievements: [
        "Built reusable and responsive components using Tailwind CSS, shadcn/ui and Radix UI.",
        "Integrated REST APIs using Axios and managed application state with Zustand.",
        "Worked with Contentful CMS, Mapbox and Azure Blob Storage.",
        "Implemented English and Arabic interfaces with RTL support.",
        "Improved application performance through SSR, lazy loading and image optimization.",
        "Developed property, booking, customer, pricing, CMS and approval workflows.",
      ],
      technologies: [
        "Next.js",
        "React.js",
        "TypeScript",
        "Tailwind CSS",
        "shadcn/ui",
        "Radix UI",
        "Zustand",
        "Axios",
        "Contentful CMS",
        "Mapbox",
        "Azure Blob Storage",
        "English/Arabic RTL",
      ],
    },
    {
      id: "exp-careersmith",
      company: "Careersmith Edutech",
      role: "React.js Developer",
      period: "June 2024 - June 2025 (1 year 1 month)",
      location: "Chennai, India",
      focus: "Careersmith Edutech • Chennai, India",
      summary:
        "Developed responsive web applications using React.js and Next.js, improving user engagement by 20%.",
      achievements: [
        "Built 15+ reusable UI components using React Hooks, Context API, and Redux, reducing development time for future modules by 30%.",
        "Implemented SSR, SSG, and ISR for SEO-friendly, high-performance applications.",
        "Integrated REST APIs and collaborated with design and backend teams to deliver responsive, pixel-perfect UI.",
      ],
      technologies: [
        "React.js",
        "Next.js",
        "JavaScript",
        "Redux",
        "Context API",
        "React Hooks",
        "REST APIs",
        "SSR / SSG / ISR",
      ],
    },
    {
      id: "exp-cognizant",
      company: "Cognizant",
      role: "UI Developer",
      period: "February 2021 - January 2024 (3 years)",
      location: "Bengaluru, India",
      focus: "Cognizant • Bengaluru, India",
      summary:
        "Developed high-quality, user-facing features using JavaScript, HTML5, CSS3, SASS, jQuery, and React.js.",
      achievements: [
        "Built reusable code and libraries to enhance application speed and ensure cross-browser compatibility.",
        "Collaborated closely with backend engineers to integrate JSON-based REST APIs for seamless data integration.",
        "Gathered requirements and coordinated with development teams to monitor and track module delivery.",
        "Conducted unit testing to verify module functionality and resolve UI/UX issues effectively.",
      ],
      technologies: [
        "React.js",
        "JavaScript",
        "HTML5",
        "CSS3",
        "SASS",
        "jQuery",
        "JSON APIs",
        "Unit Testing",
      ],
    },
    {
      id: "exp-codeon",
      company: "CodeOn Technologies",
      role: "UI Developer",
      period: "May 2019 - November 2020 (1 year 7 months)",
      location: "Tirupati, India",
      focus: "CodeOn Technologies • Tirupati, India",
      summary:
        "Enhanced interactive web components using HTML5, CSS3, and jQuery, implementing animations that improved user experience through various jQuery plugins.",
      achievements: [
        "Delivered pixel-perfect, responsive designs aligned with modern web standards.",
        "Collaborated closely with UX designers and backend teams to ensure client expectations were met effectively.",
      ],
      technologies: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "jQuery",
        "Responsive Design",
      ],
    },
  ],
};

export const SKILLS_DATA = {
  sectionId: "skills",
  badge: "Technical Skills",
  title: "Technical Skills",
  subtitle:
    "My front-end development stack, state management libraries, and workflow tools.",
  categories: [
    {
      id: "frontend",
      title: "Front-End & UI Technologies",
      icon: "code",
      skills: [
        { name: "Next.js", proficiency: "Core stack" },
        { name: "React.js", proficiency: "Core stack" },
        { name: "TypeScript", proficiency: "Core stack" },
        { name: "JavaScript (ES6)", proficiency: "Core stack" },
        { name: "Tailwind CSS", proficiency: "Core stack" },
        { name: "shadcn/ui & Radix UI", proficiency: "Proficient" },
        { name: "HTML5", proficiency: "Core stack" },
        { name: "CSS3 & SASS / SCSS", proficiency: "Core stack" },
        { name: "Bootstrap", proficiency: "Proficient" },
        { name: "jQuery", proficiency: "Proficient" },
      ],
    },
    {
      id: "state-cms",
      title: "State Management, APIs & CMS",
      icon: "server",
      skills: [
        { name: "Redux", proficiency: "Core stack" },
        { name: "Context API", proficiency: "Proficient" },
        { name: "Zustand", proficiency: "Proficient" },
        { name: "REST APIs & Axios", proficiency: "Core stack" },
        { name: "Contentful CMS", proficiency: "Proficient" },
        { name: "Mapbox & Azure Blob Storage", proficiency: "Working knowledge" },
      ],
    },
    {
      id: "tools",
      title: "Tools & Workflow",
      icon: "tools",
      skills: [
        { name: "Visual Studio Code", proficiency: "Proficient" },
        { name: "Git & SVN", proficiency: "Proficient" },
        { name: "Chrome DevTools", proficiency: "Proficient" },
        { name: "Agile / Scrum", proficiency: "Proficient" },
        { name: "Unit Testing", proficiency: "Working knowledge" },
      ],
    },
    {
      id: "practices",
      title: "Web Standards & Optimization",
      icon: "layers",
      skills: [
        { name: "SSR, Lazy Loading & Core Web Vitals", proficiency: "Proficient" },
        { name: "Reusable Component Libraries", proficiency: "Proficient" },
        { name: "Multilingual (English/Arabic RTL)", proficiency: "Proficient" },
        { name: "Responsive & Mobile-First Layouts", proficiency: "Core stack" },
        { name: "Cross-Browser Compatibility", proficiency: "Proficient" },
      ],
    },
  ],
};

export const PROJECTS_DATA = {
  sectionId: "projects",
  badge: "Portfolio",
  title: "Featured Projects",
  subtitle:
    "Web applications and platforms I developed across property management, education, healthcare, and e-commerce.",
  filterCategories: [
    "All Projects",
    "Next.js",
    "React.js",
    "Healthcare",
    "E-Commerce",
    "EdTech",
  ],
  items: [
    {
      id: "westay-platform",
      title: "WeStay Customer, Admin & Catalogue Applications",
      category: "Next.js",
      meta: "Front-End Developer • WeStay • Nov 2025 – Present",
      availability: "Company product — live link and further details on request",
      filterTags: ["Next.js", "React.js"],
      stack: [
        "Next.js",
        "React.js",
        "TypeScript",
        "Tailwind CSS",
        "shadcn/ui",
        "Radix UI",
        "Zustand",
        "Axios",
        "Contentful CMS",
        "Mapbox",
        "Azure Blob Storage",
      ],
      description:
        "Customer-facing, admin, and catalogue web applications built with Next.js, React.js, TypeScript, Tailwind CSS, and Zustand with multilingual English/Arabic RTL support.",
      highlights: [
        "Developed property management, booking, customer, pricing, CMS, media, and approval/review workflows.",
        "Integrated Contentful CMS, Mapbox, Azure Blob Storage, and REST APIs using Axios with authentication, search, filtering, and CRUD operations.",
      ],
      architecture: [
        "Built reusable and responsive UI components using Tailwind CSS, shadcn/ui, and Radix UI.",
        "Implemented multilingual English/Arabic RTL support across customer and catalogue interfaces.",
        "Optimized performance using SSR, dynamic imports, lazy loading, image optimization, and Core Web Vitals.",
      ],
      deliverables:
        "Delivered responsive, SEO-friendly customer, catalogue, and admin applications with seamless CMS and booking workflows.",
    },
    {
      id: "lms",
      title: "Learning Management System (LMS)",
      category: "EdTech",
      meta: "React.js Developer • EdTech platform",
      availability: "Client project — live link and further details on request",
      filterTags: ["React.js", "EdTech"],
      stack: ["React.js", "JavaScript (ES6)", "Context API", "REST APIs", "CSS3", "Bootstrap"],
      description:
        "An educational platform designed for institutions to manage, deliver, and track courses, assessments, and learner progress.",
      highlights: [
        "Built reusable React components for course players, curriculum views, and student progress dashboards.",
        "Implemented responsive layouts supporting seamless learning across desktop, tablet, and mobile devices.",
      ],
      architecture: [
        "Modular React components separating UI views from data-fetching and state management.",
        "Dynamic client-side filtering and progress synchronization across training modules.",
        "Cross-browser compatibility and unit-tested UI modules.",
      ],
      deliverables:
        "Delivered a mobile-ready learning interface that streamlined course navigation and student progress tracking.",
    },
    {
      id: "clinical-trials",
      title: "Clinical Trials & Translational Science Portal",
      category: "Healthcare",
      meta: "UI Developer • Healthcare platform",
      availability: "Client project — live link and further details on request",
      filterTags: ["React.js", "Healthcare"],
      stack: ["React.js", "JavaScript (ES6)", "REST APIs", "SASS", "Bootstrap", "CSS3"],
      description:
        "A Clinical and Translational Science (CTS) web application helping clinical researchers and trainees manage medical research workflows.",
      highlights: [
        "Developed data-driven React views for tracking clinical study protocols, milestones, and research workflows.",
        "Created reusable form controls, validation states, and tabular views for clinical data.",
      ],
      architecture: [
        "Structured React state to handle multi-step clinical forms and researcher submissions.",
        "Responsive Bootstrap and SASS styling tailored for healthcare research teams.",
        "Cross-browser compatibility and unit testing for reliable module delivery.",
      ],
      deliverables:
        "Enabled clinical teams and trainees to navigate research programs and track study outcomes through an intuitive interface.",
    },
    {
      id: "sip",
      title: "Shared Investigator Platform (SIP)",
      category: "Healthcare",
      meta: "UI Developer • Healthcare platform",
      availability: "Client project — live link and further details on request",
      filterTags: ["Healthcare"],
      stack: ["JavaScript", "jQuery", "JSON APIs", "Bootstrap", "CSS3"],
      description:
        "A multi-sponsor clinical trial platform connecting pharmaceutical sponsors with participating research sites and investigators.",
      highlights: [
        "Built interactive front-end modules for cross-organization communication, document exchange, and site profile management.",
        "Maintained UI consistency across dashboards used by sponsors, coordinators, and investigators.",
      ],
      architecture: [
        "Interactive UI modules handling asynchronous JSON API updates, modal workflows, and document tracking.",
        "Role-based user interface views simplifying clinical trial site interactions.",
      ],
      deliverables:
        "Provided a unified workspace connecting clinical trial sponsors and investigative sites.",
    },
    {
      id: "gamessouk",
      title: "Gamessouk E-Commerce Storefront",
      category: "E-Commerce",
      meta: "Front-End Developer • E-commerce storefront",
      availability: "Client project — live link and further details on request",
      filterTags: ["E-Commerce"],
      stack: ["JavaScript", "jQuery", "Bootstrap", "CSS3", "HTML5"],
      description:
        "An online gaming retail storefront specializing in consoles, video games, and gaming accessories with catalog browsing and deals.",
      highlights: [
        "Designed mobile-first product discovery grids, category filters, and promotional banners.",
        "Enhanced storefront UI responsiveness and interactive cart and product preview experiences.",
      ],
      architecture: [
        "Responsive grid layouts optimized for browsing gaming products, pricing badges, and stock status.",
        "Interactive jQuery plugins and animations for smooth mobile and desktop browsing.",
      ],
      deliverables:
        "Delivered a responsive e-commerce shopping experience across desktop and mobile devices.",
    },
  ],
};

export const CONTACT_DATA = {
  sectionId: "contact",
  badge: "Get In Touch",
  title: "Contact & Collaboration",
  subtitle:
    "Based in Dubai, United Arab Emirates — feel free to copy my contact details or send a direct message.",
  directEmail: "shklhmdshaik@gmail.com",
  methods: [
    {
      id: "phone",
      label: "Phone / WhatsApp",
      value: "+971 58 282 8499",
      copyValue: "+971582828499",
      href: "https://wa.me/971582828499",
      icon: "phone",
      isExternal: true,
      canCopy: true,
    },
    {
      id: "email",
      label: "Email Address",
      value: "shklhmdshaik@gmail.com",
      copyValue: "shklhmdshaik@gmail.com",
      href: "mailto:shklhmdshaik@gmail.com",
      icon: "email",
      isExternal: false,
      canCopy: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn Profile",
      value: "linkedin.com/in/shakeel-ahmed-8aab09197",
      copyValue: "https://www.linkedin.com/in/shakeel-ahmed-8aab09197/",
      href: "https://www.linkedin.com/in/shakeel-ahmed-8aab09197/",
      icon: "linkedin",
      isExternal: true,
      canCopy: false,
    },
    {
      id: "github",
      label: "GitHub Repositories",
      value: "github.com/shklhmdshaik",
      copyValue: "https://github.com/shklhmdshaik",
      href: "https://github.com/shklhmdshaik",
      icon: "github",
      isExternal: true,
      canCopy: false,
    },
  ],
};

export const FOOTER_DATA = {
  copyrightName: "Shakeel Ahmed",
  rightsText: "All rights reserved.",
  tagline:
    "Front-End Developer • Dubai, United Arab Emirates",
};
