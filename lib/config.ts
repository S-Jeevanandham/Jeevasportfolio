/**
 * Central portfolio configuration.
 * Edit this single file to customize personal details, skills, projects, and timeline.
 */

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Prefix public asset paths with basePath for GitHub Pages compatibility. */
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface StatItem {
  label: string;
  value: number;
  suffix: string;
  detail: string;
}

export interface SkillItem {
  name: string;
  level: string;
  icon: string;
}

export interface SkillGroup {
  category: "Frontend" | "Backend" | "Tools";
  description: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Full Stack" | "Frontend";
  featured?: boolean;
  image: string;
  imageAlt: string;
  tags: string[];
  problem: string;
  solution: string;
  result: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface EducationItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  metric: string;
  summary: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  category: "Web Development" | "Backend";
  issuer?: string;
  issued?: string;
  credentialId?: string;
  image: string;
  link: string;
}

export interface FreelanceServiceItem {
  id: string;
  title: string;
  delivery: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  name: "Jeevanandham",
  fullName: "Jeevanandham Sivasankaran",
  monogram: "JS",
  logo: "/logo.png",
  // Replace public/images/profile.png with your own transparent or portrait PNG photo
  profileImage: "/images/picture.png",
  role: "Full Stack Java Developer",
  tagline:
    "Freelance Full Stack Java & React Developer helping startups and businesses ship fast, scalable web applications.",
  availability: "Available for Freelance & Full-Stack Roles",
  email: "jeevanandhamsivasankar99@gmail.com",
  phone: "+91 7868097478",
  whatsappUrl:
    "https://api.whatsapp.com/send?phone=7868097478&text=Hello%2C%20I%20visited%20your%20portfolio!",
  location: "Kumbakonam,Tamil Nadu, India",
  resumeUrl: "/resume.pdf",
  siteUrl: "https://jeevanandhamsivasankaran.vercel.app",
  description:
    "Portfolio of Jeevanandham Sivasankaran — Freelance Full Stack Java Developer in Tamil Nadu, India specializing in Spring Boot, React, Next.js, Python, PHP, MySQL, and MongoDB.",
  keywords: [
    "Jeevanandham",
    "Jeevanandham Sivasankaran",
    "Freelance Full Stack Developer",
    "Freelance Java Developer India",
    "Freelance Web Developer Tamil Nadu",
    "Full Stack Java Developer",
    "Spring Boot Developer",
    "React and Next.js Freelancer",
  ],
  socials: {
    github: "https://github.com/S-Jeevanandham",
    linkedin: "https://www.linkedin.com/in/jeevanandham-sivasankaran-2425042b4",
    googleCloud:
      "https://www.cloudskillsboost.google/public_profiles/69aaa892-2755-4059-8222-d489297fc030",
    instagram: "https://www.instagram.com/mr_s.jeeva_official",
    facebook: "https://www.facebook.com/people/Jeevanandham-Sivasankar",
  },
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Certificates", href: "#certificates" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const STATS: StatItem[] = [
  {
    label: "Years Learning & Building",
    value: 3,
    suffix: "+",
    detail: "B.Sc. & M.Sc. CS + Full Stack Java",
  },
  {
    label: "Projects Shipped",
    value: 10,
    suffix: "+",
    detail: "Full-stack & front-end web apps",
  },
  {
    label: "Core Technologies",
    value: 12,
    suffix: "+",
    detail: "Java, Spring Boot, React & SQL/NoSQL",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend",
    description: "Accessible, responsive interfaces with modern React and utility CSS.",
    items: [
      { name: "React.js", level: "Advanced", icon: "react" },
      { name: "JavaScript", level: "Advanced", icon: "javascript" },
      { name: "Tailwind CSS", level: "Advanced", icon: "tailwind" },
      { name: "HTML5 & CSS3", level: "Advanced", icon: "html" },
      { name: "Bootstrap", level: "Advanced", icon: "bootstrap" },
    ],
  },
  {
    category: "Backend",
    description: "RESTful APIs, relational schemas, and document databases.",
    items: [
      { name: "Java", level: "Intermediate", icon: "java" },
      { name: "Spring Boot", level: "Advanced", icon: "springboot" },
      { name: "Python", level: "Intermediate", icon: "python" },
      { name: "PHP", level: "Intermediate", icon: "php" },
      { name: "MySQL", level: "Advanced", icon: "mysql" },
      { name: "MongoDB", level: "Advanced", icon: "mongodb" },
    ],
  },
  {
    category: "Tools",
    description: "Version control, API testing, cloud labs, and collaborative workflows.",
    items: [
      { name: "Git", level: "Advanced", icon: "git" },
      { name: "GitHub", level: "Advanced", icon: "github" },
      { name: "Postman", level: "Advanced", icon: "postman" },
      { name: "Google Cloud", level: "Certified Labs", icon: "gcloud" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "TempusLock",
    title: "TempusLock",
    category: "Full Stack",
    image: "/images/work1.png",
    imageAlt: "Preview of the TempusLock",
    tags: ["Spring Boot", "React.js", "My SQL", "Dark Mode"],
    problem: "Exam papers were shared as open PDF links with no access control or timing.",
    solution: "Encrypted papers with AES-256 and unlocked them only for verified invigilators 10 minutes before the exam.",
    result: "Eliminated premature leaks through role-based, time-gated delivery.",
    liveUrl: "https://github.com/S-Jeevanandham/",
    githubUrl: "https://github.com/S-Jeevanandham",
  },
  {
    id: "ai-resume-verification",
    title: "AI Resume Verification System",
    category: "Full Stack",
    featured: true,
    image: "/images/work5.png",
    imageAlt: "Preview of the AI Resume Verification System dashboard",
    tags: ["Java", "Spring Boot", "React", "MySQL"],
    problem: "Recruiters spend hours manually cross-checking candidate resumes.",
    solution:
      "Built an automated verification pipeline with Spring Boot REST APIs and a React review UI.",
    result: "Cuts manual screening effort with structured skill-match scoring.",
    githubUrl: "https://github.com/S-Jeevanandham",
  },
  {
    id: "hrms-system",
    title: "HRMS System",
    category: "Full Stack",
    image: "/images/work6.png",
    imageAlt: "Preview of the Human Resource Management System interface",
    tags: ["Spring Boot", "React", "MongoDB", "Tailwind CSS"],
    problem: "Growing teams relied on fragmented sheets for attendance and leave.",
    solution:
      "Engineered a role-based HR portal unifying employee records, leave requests, and approvals.",
    result: "Centralized daily HR operations into one fast, searchable dashboard.",
    githubUrl: "https://github.com/S-Jeevanandham",
  },
  {
    id: "certificate-showcase",
    title: "Certificate Showcase Platform",
    category: "Frontend",
    image: "/images/work7.png",
    imageAlt: "Preview of Jeevanandham's Certificate Showcase web application",
    tags: ["React.js", "CSS3", "Responsive UI"],
    problem: "Technical certifications were scattered across static PDFs and links.",
    solution:
      "Designed a clean, filterable gallery to browse verified credentials in seconds.",
    result: "Gives hiring managers one-click proof of cloud and full-stack training.",
    liveUrl: "https://s-jeevanandham.github.io/Jeevacertifications/",
    githubUrl: "https://github.com/S-Jeevanandham/Jeevacertifications",
  },

];

export const EDUCATION: EducationItem[] = [
  {
    id: "msc-cs",
    role: "M.Sc. Computer Science",
    organization: "Bharathidasan University, Tiruchirappalli",
    period: "2025 – 2027",
    location: "Tiruchirappalli, India",
    metric: "Postgraduate Focus: Distributed Systems & Full Stack Architecture",
    summary:
      "Advancing computer science fundamentals while building production-grade Spring Boot and React applications.",
  },
  {
    id: "fullstack-java",
    role: "Full Stack Java Developer Training",
    organization: "CSC Computer Science College",
    period: "2024 – 2025",
    location: "Kumbakonam, India",
    metric: "Built 4+ end-to-end Java, Spring Boot, MySQL & React apps",
    summary:
      "Completed intensive hands-on training in core Java, Spring Boot REST APIs, relational/NoSQL databases, and modern front-end frameworks.",
  },
  {
    id: "bsc-cs",
    role: "B.Sc. Computer Science",
    organization: "Bharathidasan University, Tiruchirappalli",
    period: "2022 – 2025",
    location: "Tiruchirappalli, India",
    metric: "Graduated with 7.9 CGPA",
    summary:
      "Studied data structures, algorithms, database management systems, and web engineering.",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-become-web-dev",
    title: "Become a Web Developer",
    category: "Web Development",
    issuer: "LinkedIn Learning",
    image: "/images/certificates/certificate1.jpg",
    link: "https://s-jeevanandham.github.io/Jeevacertifications/",
  },
  {
    id: "cert-web-dev",
    title: "Web Developer",
    category: "Web Development",
    issuer: "Verified Certification",
    image: "/images/certificates/certificate2.jpg",
    link: "https://s-jeevanandham.github.io/Jeevacertifications/",
  },
  {
    id: "cert-java-foundations",
    title: "Java Foundations Professional",
    category: "Backend",
    issuer: "JetBrains / LinkedIn Learning",
    image: "/images/certificates/certificate4.jpg",
    link: "https://s-jeevanandham.github.io/Jeevacertifications/",
  },
];

export const FREELANCE_SERVICES: FreelanceServiceItem[] = [
  {
    id: "fullstack-apps",
    title: "Custom Full-Stack Web Apps",
    delivery: "2–4 weeks typical",
    description:
      "End-to-end web applications with React or Next.js frontends, Spring Boot, Python, or PHP backends, and MySQL/MongoDB databases.",
  },
  {
    id: "api-backend",
    title: "REST APIs & Backend Systems",
    delivery: "1–2 weeks typical",
    description:
      "Secure, well-documented RESTful APIs in Java & Spring Boot, authentication, database schema design, and Postman-verified endpoints.",
  },
  {
    id: "business-sites",
    title: "Business Websites & Dashboards",
    delivery: "1–2 weeks typical",
    description:
      "Fast, SEO-ready responsive websites, admin portals, and HRMS/workflow dashboards tailored for startups and growing businesses.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What freelance services does Jeevanandham Sivasankaran offer?",
    answer:
      "Jeevanandham builds custom full-stack web applications, Spring Boot REST APIs, responsive React and Next.js websites, and business admin dashboards. Every project includes clean architecture, mobile responsiveness, and API testing with Postman.",
  },
  {
    question: "What technologies do you use for freelance web development?",
    answer:
      "Frontend projects use React, Next.js, TypeScript, and Tailwind CSS. Backend systems are built with Java, Spring Boot, Python, or PHP, backed by MySQL or MongoDB databases and version-controlled with Git and GitHub.",
  },
  {
    question: "Do you work with remote or international freelance clients?",
    answer:
      "Yes. Based in Kumbakonam, Tamil Nadu, India, I collaborate with startups, agencies, and businesses across India and worldwide via email, WhatsApp, and video calls with regular milestone updates.",
  },
  {
    question: "How can I hire Jeevanandham for a project or full-time role?",
    answer:
      "Use the Contact form below, message directly on WhatsApp at +91 7868097478, or email jeevanandhamsivasankar99@gmail.com with your project scope and timeline to get a quick response.",
  },
];
