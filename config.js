/* ============================================================
   PORTFOLIO CONFIG
   Edit everything here — no HTML editing required.
   ============================================================ */

const PORTFOLIO_CONFIG = {
  // ---------- Meta / SEO ----------
  meta: {
    siteTitle: "Eliezer Pugahan — Graphic Designer & Web Developer",
    description:
      "Portfolio of Eliezer Pugahan, graphic designer and web developer specializing in visual content, funnel pages, and WordPress builds.",
    favicon: "assets/icons/favicon.png",
  },

  // ---------- Identity ----------
  identity: {
    greeting: "Hello, I'm",
    name: "Eliezer Pugahan",
    titles: [
      "Graphic Designer",
      "Web & Funnel Page Designer",
      "WordPress Developer",
      "Visual Content Creator",
    ],
    location: "Butuan City, Philippines",
    email: "honorjayar@gmail.com",
    phone: "09856252031",
    heroImage: "assets/hero/hero-1.jpg",
  },

  // ---------- Navigation ----------
  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  // ---------- Hero buttons ----------
  heroButtons: {
    primary: { label: "View Projects", href: "#projects" },
    secondary: { label: "Contact Me", href: "#contact" },
  },

  // ---------- About ----------
  about: {
    heading: "About",
    paragraph:
      "Creative and detail-oriented graphic designer with hands-on experience in visual content creation, digital marketing design, and multimedia production. Proficient in Canva, Filmora, and CapCut, with a strong eye for layout, typography, and brand consistency — backed by a solid technical foundation in web development that lets me move fluidly between design and code.",
    counters: [
      { label: "Projects Delivered", value: 40, suffix: "+" },
      { label: "Years Experience", value: 3, suffix: "+" },
      { label: "Clients Served", value: 12, suffix: "+" },
      { label: "Cups of Coffee", value: 900, suffix: "+" },
    ],
  },

  // ---------- Skills ----------
  skills: [
    { name: "Canva", level: 95 },
    { name: "WordPress", level: 88 },
    { name: "HTML & CSS", level: 85 },
    { name: "Filmora", level: 80 },
    { name: "CapCut", level: 80 },
    { name: "Funnel Building", level: 82 },
    { name: "Responsive Design", level: 84 },
    { name: "Layout & Typography", level: 92 },
    { name: "QA Testing", level: 78 },
    { name: "Java / C", level: 60 },
    { name: "Google Workspace", level: 85 },
    { name: "Digital Illustration", level: 75 },
  ],

  // ---------- Projects ----------
  // image / thumb paths auto-fallback to a generated placeholder if missing.
  projects: [
    {
      title: "Cornerstone Marketing Funnels",
      description:
        "Conversion-focused landing pages and promotional graphics built for lead generation campaigns at Cornerstone Home Office.",
      image: "assets/projects/project-1.jpg",
      thumb: "assets/thumbnails/thumb-1.jpg",
      liveUrl:
        "https://www.aisecretschallenge.com/discover?utm_source=cf_comms&utm_medium=email&utm_campaign=aisc&utm_term=NvzlyL&utm_content=body",
      githubUrl:
        "https://www.aisecretschallenge.com/discover?utm_source=cf_comms&utm_medium=email&utm_campaign=aisc&utm_term=NvzlyL&utm_content=body",
      caseStudyUrl:
        "https://www.aisecretschallenge.com/discover?utm_source=cf_comms&utm_medium=email&utm_campaign=aisc&utm_term=NvzlyL&utm_content=body",
      tags: ["Funnel Design", "Landing Pages", "Branding"],
    },
    {
      title: "VVMA WordPress Rebuild",
      description:
        "Custom WordPress theme, layout, and plugin work delivering a responsive, client-branded website from the ground up.",
      image: "assets/projects/project-2.jpg",
      thumb: "assets/thumbnails/thumb-2.jpg",
      liveUrl: "https://https://performnutritionbyjac.com/",
      githubUrl: "https://performnutritionbyjac.com/",
      caseStudyUrl: "https://performnutritionbyjac.com/",
      tags: ["WordPress", "Responsive", "Development"],
    },
    {
      title: "VVMA Website QA Program",
      description:
        "End-to-end quality assurance across browsers and devices, tracking and resolving bugs before every release.",
      image: "assets/projects/project-3.jpg",
      thumb: "assets/thumbnails/thumb-3.jpg",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example",
      caseStudyUrl: "https://example.com/case-study",
      tags: ["QA", "Cross-browser", "UX"],
    },
    {
      title: "Digital Content & Social Campaigns",
      description:
        "Promotional graphics and short-form video content produced for multi-platform social media marketing.",
      image: "assets/projects/project-4.jpg",
      thumb: "assets/thumbnails/thumb-4.jpg",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/example",
      caseStudyUrl: "https://example.com/case-study",
      tags: ["Video Editing", "Social Media", "Content"],
    },
    {
      title: "Personal Portfolio",
      description:
        "Designed and developed a responsive personal portfolio showcasing projects, technical skills, and professional experience.",
      image: "assets/projects/project-5.jpg",
      thumb: "assets/thumbnails/thumb-5.jpg",
      liveUrl: "https://kael-cloud.github.io/portfolio/",
      githubUrl: "https://kael-cloud.github.io/portfolio/",
      caseStudyUrl: "https://kael-cloud.github.io/portfolio/",
      tags: ["Visual Design", "Maintenance"],
    },
    {
      title: "Personal Brand Concept",
      description:
        "A self-directed exploration of layout, typography, and motion — the design language behind this portfolio.",
      image: "assets/projects/project-6.jpg",
      thumb: "assets/thumbnails/thumb-6.jpg",
      liveUrl: "https://kael-cloud.github.io/jonnel-emalie-wedding/",
      githubUrl: "https://kael-cloud.github.io/jonnel-emalie-wedding/",
      caseStudyUrl: "https://example.com/case-study",
      tags: ["Personal", "UI Design"],
    },
  ],

  // ---------- Experience / Timeline ----------
  experience: [
    {
      role: "Graphic Designer & Funnel Page Designer",
      company: "Cornerstone Home Office",
      period: "Jan 2025 — Feb 2026",
      description:
        "Designed promotional graphics and conversion-focused landing pages, developing consistent brand visuals across marketing materials.",
    },
    {
      role: "Quality Assurance — Websites",
      company: "VVMA Home Office",
      period: "Mar 2024 — Nov 2025",
      description:
        "Tested functionality, usability, and performance across browsers and devices, tracking issues through to resolution.",
    },
    {
      role: "WordPress Programmer",
      company: "VVMA Home Office",
      period: "Mar 2024 — Nov 2025",
      description:
        "Built and customized responsive WordPress sites, implementing custom features, plugins, and performance/SEO optimizations.",
    },
    {
      role: "Web & Visual Designer",
      company: "VVMA Home Office",
      period: "Mar 2024 — Nov 2025",
      description:
        "Designed WordPress themes and page layouts, creating responsive UI consistent across desktop and mobile.",
    },
    {
      role: "Digital Content & Visual Assistant",
      company: "Roofers Advancement Co.",
      period: "Jul 2020 — Jan 2024",
      description:
        "Produced digital content and visual assets, maintaining design consistency across all digital touchpoints.",
    },
  ],

  // ---------- Social links ----------
  social: [
    { label: "GitHub", href: "https://github.com/kael-cloud", icon: "github" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/eliezer-pugahan-20230b375/",
      icon: "linkedin",
    },
    { label: "Email", href: "mailto:honorjayar@gmail.com", icon: "mail" },
    { label: "Portfolio", href: "#home", icon: "globe" },
  ],

  // ---------- Loader ----------
  loader: {
    icon: "assets/loader/loader-icon.png",
    messages: [
      "Initializing Portfolio...",
      "Loading Assets...",
      "Building Experience...",
      "Launching Interface...",
    ],
  },

  // ---------- Theme colors ----------
  theme: {
    dark: {
      bg0: "#05070D",
      bg1: "#0A0F1F",
      bg2: "#0D1B2A",
      accent1: "#00C8FF",
      accent2: "#4DDCFF",
      accent3: "#7DF9FF",
      text: "#EAF6FF",
      glass: "rgba(20, 30, 45, 0.45)",
    },
    light: {
      bg0: "#F3F6FA",
      bg1: "#E7EDF5",
      bg2: "#DCE5EE",
      accent1: "#0090CC",
      accent2: "#00A8E8",
      accent3: "#3FC1FF",
      text: "#0B1622",
      glass: "rgba(255, 255, 255, 0.55)",
    },
  },
};

// Expose globally (no bundler required)
window.PORTFOLIO_CONFIG = PORTFOLIO_CONFIG;
