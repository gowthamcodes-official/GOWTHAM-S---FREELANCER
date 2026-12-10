
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Service } from './types';

export const CREATOR_INFO = {
  name: "Gowtham S",
  title: "Web Developer & UI/UX Designer",
  alias: "Gowtham / Freelancer",
  bio: "A highly passionate Web Developer, UI/UX Architect, and Brand Designer based in Salem, Tamil Nadu. Specialized in building modern, ultra-responsive, SEO-friendly web platforms, intuitive mobile interfaces, and memorable client solutions. Bringing a solid background in Java Full Stack development, React ecosystem, and professional Figma design to build comprehensive client solutions.",
  location: "Salem, Tamil Nadu, India",
  phone: "+91 9677964825",
  avatar: "/assets/images/gowtham_avatar_1784182926882.jpg",
  experienceYears: 1,
  completedProjects: 10,
  clientSatisfaction: "100%",
  skills: [
    { name: "Web Development", category: "Core", level: 98 },
    { name: "React.js / Next.js", category: "Frameworks", level: 95 },
    { name: "UI/UX (Figma Wireframing)", category: "Design", level: 96 },
    { name: "Logo Design & Branding", category: "Design", level: 92 },
    { name: "Java Full Stack Development", category: "Backend", level: 88 },
    { name: "SEO Optimization & Performance", category: "Marketing", level: 90 },
    { name: "App Development", category: "Mobile", level: 85 },
  ],
  socials: [
    { name: "GitHub", url: "https://github.com/gowthamcodes-official", icon: "Github" },
    { name: "LinkedIn", url: "https://linkedin.com", icon: "Linkedin" },
    { name: "WhatsApp", url: "https://wa.me/919677964825", icon: "WhatsApp" },
    { name: "Email", url: "mailto:gowthamofficial077@gmail.com", icon: "Email" },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: "ksr-agency-fastag",
    title: "KSR Agency FASTag",
    subtitle: "FASTag Redesign & Booking Platform",
    description: "Developed and redesigned the KSR Agency FASTag website with a modern responsive interface, sleek scroll animations, and optimized booking flows.",
    longDescription: "Redesigned KSR Agency's primary online hub for automated FASTag processing. Structured with mobile-first layouts, vibrant high-contrast status overlays, and custom UI components to make FASTag registration, recharging, and verification incredibly straightforward. Fully optimized for high SEO performance.",
    image: "/assets/images/ksr_fastag_1784180368593.jpg",
    category: "Web Dev",
    tech: ["React.js", "Tailwind CSS", "Motion", "Figma Design", "SEO Audit"],
    metrics: [
      { label: "Redesign Bounce", value: "-35%" },
      { label: "Page Load Time", value: "0.7s" },
      { label: "Conversion Rate", value: "+48%" }
    ],
    demoUrl: "https://www.ksragency.in",
    featured: true,
  },
  {
    id: "beyondcampaign",
    title: "Beyond Campaign",
    subtitle: "Inspiring Young Minds Through Meaningful Learning",
    description: "A learning initiative that inspires children to ask, understand, think, and discover the lifelong value of learning.",
    longDescription: "Beyond Campaign is focused on creating meaningful learning experiences that nurture curiosity, confidence, creativity, and a love for lifelong learning. The platform encourages children to explore new ideas, develop their thinking, and grow with purpose.",
    image: "/assets/images/beyond_campaign.jpg",
    category: "Web Dev",
    tech: ["React.js", "Tailwind CSS", "Responsive Design", "UI/UX"],
    metrics: [
      { label: "Responsive", value: "100%" },
      { label: "Modern UI", value: "Yes" },
      { label: "Mobile Ready", value: "Yes" }
    ],
    demoUrl: "https://beyondcampaign.co.in/",
    featured: true,
  },
  {
    id: "mano-mercy-supermarket",
    title: "Mano Mercy Supermarket",
    subtitle: "Digital Showcase & Catalog",
    description: "Designed and developed an online supermarket website with product categorization, instant search, and sleek responsive layout design.",
    longDescription: "Mano Mercy Supermarket wanted a vibrant and delightful online grocery catalog. Engineered using React, featuring custom search filters, smooth cart animations, high-resolution product showcase grids, and absolute fidelity on mobile web viewports.",
    image: "/assets/images/manomercy_ui_1784180459402.jpg",
    category: "Web Dev",
    tech: ["React.js", "Tailwind CSS", "Figma Wireframes", "HTML5", "Netlify Deployment"],
    metrics: [
      { label: "Search Latency", value: "Instant" },
      { label: "Mobile Density", value: "Fluid" },
      { label: "Client Retain", value: "+28%" }
    ],
    demoUrl: "https://manomercysupermarket.netlify.app/",
    featured: true,
  },
  {
    id: "vimayam-dhotis",
    title: "Vimayam Dhotis",
    subtitle: "Ethnic Wear E-Commerce Platform",
    description: "Premium ethnic wear platform featuring Next.js frontend/backend architecture, integrated with Razorpay payment and hosted on a private VPS.",
    longDescription: "Creating a robust full-stack e-commerce system for Vimayam Dhotis. Utilizing Next.js for both high-performance frontend server-rendering and back-end API routes, integrated with Razorpay gateway, deployed on an optimized private Linux VPS server.",
    image: "/assets/images/vimayam_dhotis_1784640569622.png",
    category: "E-Commerce",
    tech: ["Next.js (Frontend)", "Next.js (Backend)", "VPS Server Deployment", "Razorpay Payment", "Tailwind CSS"],
    metrics: [
      { label: "Development Status", value: "Completed" },
      { label: "Payment Latency", value: "<1.2s" },
      { label: "Server Response", value: "85ms" }
    ],
    featured: true,
    isOngoing: false,
    imageFit: "contain",
  },
  {
    id: "ksr-dress-shop",
    title: "KSR Fashions Dress Shop",
    subtitle: "Bespoke Menswear Storefront",
    description: "Modern luxury menswear storefront designed in React.js featuring real-time direct-to-WhatsApp order placement integration.",
    longDescription: "An ongoing premium menswear storefront showcase. Developed with a high-fidelity React.js frontend interface integrated with custom WhatsApp action templates, allowing customers to easily inquire, customize, and order products directly from the live catalog.",
    image: "/assets/images/ksr_fashions_1784180391757.jpg",
    category: "E-Commerce",
    tech: ["React.js", "WhatsApp Integration", "Tailwind CSS", "Motion Animations"],
    metrics: [
      { label: "Development Status", value: "Ongoing" },
      { label: "Chat Inquiries", value: "Instant" },
      { label: "Load Time", value: "0.4s" }
    ],
    featured: true,
   
  },
  {
    id: "chikoo-logo",
    title: "CHIKOO Brand Identity",
    subtitle: "Premium Gold & Ornate Emblem",
    description: "Designed a premium luxury logo for an ethnic wear brand with traditional Indian design elements and high-definition vectors.",
    longDescription: "Crafted a gorgeous brand identity for CHIKOO Dhoti & Ethnic Wear. Built around an elegant golden letter 'C' embellished with intricate Indian paisley shapes, beautiful peacock feather patterns, and high-end royal blue serif typography.",
    image: "/assets/images/chikoo_logo_1784180406203.jpg",
    category: "Logo Design",
    tech: ["Figma Design", "Adobe Illustrator", "Brand Identity Guidelines", "Luxury Print Strategy"],
    metrics: [
      { label: "Project Value", value: "₹2,000" },
      { label: "Format Support", value: "Vector" },
      { label: "Client Rating", value: "5/5 Stars" }
    ],
    featured: true,
    imageFit: "contain",
  },
  {
    id: "money-mate",
    title: "Money Mate",
    subtitle: "Personal Finance Management UI/UX",
    description: "Designed a clean, glassmorphism dark-mode mobile UI for personal savings and currency tracking.",
    longDescription: "Designed complete screens, interaction guides, and data flows for Money Mate personal finance application. Leveraged dark obsidian backdrops, green neon transaction tags, dynamic dashboard mockups, and structured wireframes to minimize user interaction friction.",
    image: "/assets/images/moneymate_ui_1784180418635.jpg",
    category: "UI/UX",
    tech: ["Figma Workspace", "UI/UX Prototyping", "Dark Theme Guidelines", "User Flows"],
    metrics: [
      { label: "Figma Frames", value: "15+ Screens" },
      { label: "UX Flow Speed", value: "Fast" },
      { label: "Design Score", value: "98%" }
    ],
    demoUrl: "https://www.figma.com/design/74UuV4SI51fNPIFfgvOpaY/Untitled?node-id=0-1&t=UvJFlX6elfHtoeKG-1",
    featured: true,
  },
  {
    id: "gem-builders",
    title: "GEM Builders Website UI",
    subtitle: "Construction & Real-Estate UX System",
    description: "Website user interface design highlighting premium structural blueprints, bold yellow motifs, and structural catalogs.",
    longDescription: "Full desktop user interface mockup architected for GEM Builders real-estate enterprise. Focused on strong corporate identity, structured portfolios of constructed real-estates, clear grids, and bold typography hierarchies.",
    image: "/assets/images/gembuilders_ui_1784180431444.jpg",
    category: "UI/UX",
    tech: ["Figma Web Design", "Layout Grid System", "Brand Identity", "Architectural Wireframes"],
    metrics: [
      { label: "Total Page Sections", value: "8 Columns" },
      { label: "Design Fidelity", value: "Pixel-Perfect" },
      { label: "Real Estate UX", value: "Validated" }
    ],
    demoUrl: "https://www.figma.com/design/3ynFDsENupmT9SaK7R0FPE/gem-builders?node-id=0-1&t=Bwx2ScRH0fUMIdc3-1",
    featured: true,
  },
  {
    id: "quick-byte",
    title: "Quick Byte Delivery App",
    subtitle: "Vibrant Mobile Food App UI/UX",
    description: "Warm-toned, interactive mobile food delivery prototype design featuring intuitive food catalogs and quick cart drawers.",
    longDescription: "Crafted a beautiful mobile delivery user interface for Quick Byte. Leveraged rich appetizing food visuals, vibrant sunset-orange design patterns, fluid modal sheet overlays, and highly scannable checkouts.",
    image: "/assets/images/quickbyte_ui_1784180445661.jpg",
    category: "UI/UX",
    tech: ["Mobile App UX", "Wireframe Mockups", "Interactive Prototype", "Figma Layout"],
    metrics: [
      { label: "Tap Count Target", value: "3 to Checkout" },
      { label: "Visual Vibe", value: "Appetizing" },
      { label: "Figma Assets", value: "Vector Only" }
    ],
    demoUrl: "https://www.figma.com/design/Ges2H4RBcqaWyDPel3lcyd/Untitled?node-id=0-1&t=TemJRGyQy7pbdmZ1-1",
    featured: true,
  },
  {
    id: "uzhavan-connect",
    title: "Uzhavan Connect",
    subtitle: "Agri-Tech Mobile Companion",
    description: "High-performance Flutter mobile application for Tamil Nadu farmers to track real-time crop pricing, scan leaf diagnostics, and trade directly.",
    longDescription: "Uzhavan Connect is an ongoing high-value agricultural mobile app built with Flutter and Dart. Custom designed to optimize field workflows for farmers in Salem and adjacent regions of Tamil Nadu. Features include live market wholesale pricing indexes, an on-device computer vision tool for real-time crop disease diagnosis, and structured farmer-to-dealer commerce systems. Complete local offline persistence via SQLite handles poor connectivity gracefully.",
    image: "/assets/images/uzhavan_connect_1784634799945.jpg",
    category: "App Dev",
    tech: ["Flutter (Dart)", "Computer Vision", "SQLite Database", "Firebase Cloud", "Mobile UX Design"],
    metrics: [
      { label: "Development Status", value: "Ongoing" },
      { label: "Beta Signups", value: "180+ Users" },
      { label: "Sync Latency", value: "0.6s" }
    ],
    featured: true,
    isOngoing: true,
  },
];

export const SERVICES: Service[] = [
  {
    id: "web-development",
    title: "Web Development",
    description: "Modern, fully responsive, and SEO-friendly websites using React.js, Next.js, and modern CSS guidelines.",
    iconName: "Cpu",
    skills: ["React.js & Next.js", "Tailwind CSS", "Motion Transitions", "SEO & Performance Optimization", "Java Full Stack API Support"],
    color: "from-sky-500/20 to-sky-500/5",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description: "Pixel-perfect interactive wireframes, complete application prototypes, and responsive layouts designed using professional Figma tools.",
    iconName: "Layout",
    skills: ["Figma Wireframing", "User-Centered Interfaces", "High-Fidelity Interactive Prototypes", "Custom Grid Frameworks", "UX Testing"],
    color: "from-violet-500/20 to-violet-500/5",
  },
  {
    id: "app-development",
    title: "App Development",
    description: "High-performance, intuitive cross-platform mobile apps for iOS and Android using Flutter or React Native, optimized for modern UX.",
    iconName: "Smartphone",
    skills: ["Flutter & Dart", "React Native", "Offline SQLite Storage", "State Management (Zustand)", "Real-time Telemetry Sync", "App Store Deployment"],
    color: "from-amber-500/20 to-amber-500/5",
  },
  {
    id: "branding-logos",
    title: "Logo Design & Branding",
    description: "Unique, professional brand logos carrying strong traditional or ultra-modern visual elements to establish outstanding identities.",
    iconName: "Globe",
    skills: ["Custom Vector Logos", "Color Palette Curation", "Typography Guidelines", "Luxury Brand Identity", "SVG Assets"],
    color: "from-emerald-500/20 to-emerald-500/5",
  },
];
