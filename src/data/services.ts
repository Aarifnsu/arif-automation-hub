export interface ServiceCategory {
  title: string;
  gradient: string;
  badge?: string;
  links: { label: string; href: string }[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    title: "Shopify Solutions",
    gradient: "linear-gradient(135deg, #1d4ed8, #2563eb)",
    links: [
      { label: "Custom Store Development", href: "/services/shopify" },
      { label: "App Integration", href: "/services/shopify" },
      { label: "Performance Optimization", href: "/services/shopify" },
      { label: "View All Services →", href: "/services/shopify" },
    ],
  },
  {
    title: "AI & Business Automation",
    gradient: "linear-gradient(135deg, #1e40af, #0369a1)",
    badge: "Upcoming",
    links: [
      { label: "Custom AI Agents", href: "/services/ai-automation" },
      { label: "Chatbot Development", href: "/services/ai-automation" },
      { label: "Workflow Automation", href: "/services/ai-automation" },
      { label: "View All Services →", href: "/services/ai-automation" },
    ],
  },
  {
    title: "Web & App Development",
    gradient: "linear-gradient(135deg, #075985, #0277b5)",
    links: [
      { label: "WordPress Development", href: "/services/web-development" },
      { label: "React.js / Next.js Apps", href: "/services/web-development" },
      { label: "REST API Development", href: "/services/web-development" },
      { label: "View All Services →", href: "/services/web-development" },
    ],
  },
  {
    title: "Design & Branding",
    gradient: "linear-gradient(135deg, #1d4ed8, #0277b5)",
    links: [
      { label: "Brand Identity Design", href: "/services/design-branding" },
      { label: "UI/UX Design", href: "/services/design-branding" },
      { label: "Logo & Visual Design", href: "/services/design-branding" },
      { label: "View All Services →", href: "/services/design-branding" },
    ],
  },
  {
    title: "SEO & Analytics",
    gradient: "linear-gradient(135deg, #1e40af, #2563eb)",
    links: [
      { label: "Technical SEO Audit", href: "/services/seo-analytics" },
      { label: "Keyword Research", href: "/services/seo-analytics" },
      { label: "On-Page Optimization", href: "/services/seo-analytics" },
      { label: "View All Services →", href: "/services/seo-analytics" },
    ],
  },
  {
    title: "App Development",
    gradient: "linear-gradient(135deg, #155e75, #0e7490)",
    links: [
      { label: "Android Development", href: "/services/app-development" },
      { label: "iOS Development", href: "/services/app-development" },
      { label: "Cross-Platform Apps", href: "/services/app-development" },
      { label: "View All Services →", href: "/services/app-development" },
    ],
  },
];

export interface ServiceCard {
  icon: string;
  title: string;
  brandName: string;
  description: string;
  features: string[];
  href: string;
  badge?: string;
}

export const serviceCards: ServiceCard[] = [
  {
    icon: "🛍️",
    title: "Shopify Solutions",
    brandName: "3AH Store",
    description:
      "Custom Shopify stores that convert visitors into loyal customers with stunning designs and seamless functionality.",
    features: [
      "Custom Theme Development",
      "App Integration & Setup",
      "Store Migration",
      "Performance Optimization",
    ],
    href: "/services/shopify",
  },
  {
    icon: "🤖",
    title: "AI & Business Automation",
    brandName: "3AH AI",
    description:
      "Streamline operations with intelligent automation, custom AI agents, RAG systems, and CRM integrations that work 24/7.",
    features: [
      "Custom AI Agents & Chatbots",
      "RAG System Development",
      "CRM & Workflow Automation",
      "Generative AI Integration",
    ],
    href: "/services/ai-automation",
    badge: "Upcoming · Future Trend",
  },
  {
    icon: "💻",
    title: "Web & App Development",
    brandName: "3AH Web",
    description:
      "Full-stack web solutions from WordPress to React/Next.js apps, PHP/Laravel backends, and REST APIs — built for performance and scalability.",
    features: [
      "WordPress & CMS Development",
      "React.js / Next.js Apps",
      "PHP & Laravel Backend",
      "REST API Development",
    ],
    href: "/services/web-development",
  },
  {
    icon: "🎨",
    title: "Design & Branding",
    brandName: "3AH Design",
    description:
      "Eye-catching brand identities and UI/UX designs that make your business stand out from the competition.",
    features: [
      "Brand Identity Design",
      "UI/UX Design",
      "Logo Design",
      "Social Media Graphics",
    ],
    href: "/services/design-branding",
  },
  {
    icon: "📊",
    title: "SEO & Analytics",
    brandName: "3AH Rank",
    description:
      "Data-driven SEO strategies and analytics setup to boost your online visibility and track growth.",
    features: [
      "Technical SEO Audit",
      "Keyword Research",
      "On-Page Optimization",
      "Analytics Setup",
    ],
    href: "/services/seo-analytics",
  },
  {
    icon: "📱",
    title: "App Development",
    brandName: "3AH App",
    description:
      "Native and cross-platform mobile applications that deliver exceptional user experiences on every device.",
    features: [
      "Android Development",
      "iOS Development",
      "Cross-Platform Apps",
      "App UI/UX Design",
    ],
    href: "/services/app-development",
  },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasMega: true },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/Arifautomationhub", icon: "facebook" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/arifautomationhub/", icon: "linkedin" },
];
