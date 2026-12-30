// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "CHORY Chanrady",
  role: "IT Asset Management QA Supervisor",
  company: "Advanced Bank of Asia Limited",
  tagline:
    "IT professional specializing in asset management, cybersecurity, and system administration. Currently pursuing a Master's degree in Computer Science and Technology while working at Advanced Bank of Asia Limited.",
  email: "chorychanrady.wu@gmail.com",
  phone: "+855 10 346 085",
  telegram: "chorychanrady",
  location: ["271, Sangkat Ou Baek K'am, Khan Saen Sok", "Phnom Penh, Cambodia"],
  // Leave a link empty ("") to hide its button.
  github: "https://github.com/chory-chanrady-wu",
  linkedin: "",
};

export const about = [
  "I'm an IT professional with a strong background in asset management, cybersecurity, and system administration. Currently working as an IT Asset Management QA Supervisor at Advanced Bank of Asia Limited, where I ensure compliance with security standards across all environments.",
  "My journey in IT started with hands-on technical support roles, progressing through positions at Woori Bank Cambodia and Lucky Private Limited. I'm passionate about maintaining secure, efficient IT infrastructure and am currently pursuing my Master's degree in Computer Science and Technology at Western University.",
];

export const focusAreas = [
  {
    title: "System Administration",
    text: "Linux OS, Windows Server, and infrastructure management with hands-on experience.",
    icon: "server",
  },
  {
    title: "Cybersecurity",
    text: "Security software implementation including Tenable and Kaspersky.",
    icon: "shield",
  },
  {
    title: "Databases",
    text: "SQL Server and Oracle database management.",
    icon: "database",
  },
  {
    title: "Networking",
    text: "CCNA trained, with expertise in network configuration and troubleshooting.",
    icon: "network",
  },
] as const;

export const education = [
  {
    degree: "Master's Degree in Computer Science and Technology",
    school: "Western University",
    major: "Computer Science and Technology",
    period: "Aug 2024 – Present",
    status: "In Progress",
  },
  {
    degree: "Bachelor in Computer Science",
    school: "Royal University of Phnom Penh",
    major: "Information Technology",
    period: "Apr 2020 – Apr 2024",
    status: "Completed",
  },
];

export const courses = [
  {
    name: "Full Stack Web Development",
    school: "សាលាអាយធី · Sala IT",
    period: "08 Oct 2025 – 24 Apr 2026",
    status: "Completed",
  },
  {
    name: "Full-Stack Development",
    school: "ADITI Academy",
    period: "06 Dec 2025 – 21 Mar 2026",
    status: "Completed",
  },
];

export const certifications = [
  { name: "Learning Linux Command Line", issuer: "LinkedIn Learning", date: "May 19, 2025" },
  {
    name: "Securing the Enterprise: A Guide to Cybersecurity Operations Management",
    issuer: "LinkedIn Learning",
    date: "May 21, 2025",
  },
  {
    name: "Microsoft Security Essentials: Concepts, Solutions, and AI-Powered Protection",
    issuer: "LinkedIn Learning",
    date: "May 21, 2025",
  },
  { name: "CCNAv7: Introduction to Networks", issuer: "Cisco Networking Academy", date: "2024" },
  {
    name: "CCNAv7: Enterprise Networking, Security, and Automation",
    issuer: "Cisco Networking Academy",
    date: "2024",
  },
];

export type Job = {
  company: string;
  short: string;
  role: string;
  period: string;
  points: string[];
  tags: string[];
};

// Woori Bank and Lucky Private Limited: add role, period and duties below.
export const experience: Job[] = [
  {
    company: "Advanced Bank of Asia Limited",
    short: "ABA Bank",
    role: "IT Asset Management QA Supervisor",
    period: "Jan 2023 – Present",
    points: [
      "Maintain IT assets and ensure compliance with security standards across Production, Pre-Production, and UAT environments",
      "Manage VM server inventory and coordinate with ICT for vulnerability assessments",
      "Implemented risk prevention and IT asset onboarding processes",
      "Review and update IT policies, procedures, and standards",
      "Coordinate with IT teams in Cambodia and Thailand to enhance asset quality",
      "Manage intangible IT assets including DNS names, SSL certificates, and licenses",
      "Oversee physical IT assets including switches, routers, access points, servers, and storage devices",
      "Conduct regular audits and reporting on IT asset status and compliance",
    ],
    tags: ["Asset Management", "Security Compliance", "VM Management", "Risk Prevention", "Supervisory Skills"],
  },
  {
    company: "Woori Bank Cambodia",
    short: "Woori Bank",
    role: "Technical Support",
    period: "",
    points: ["Hands-on technical support for users and IT infrastructure."],
    tags: ["Technical Support"],
  },
  {
    company: "Lucky Private Limited Co Ltd",
    short: "Lucky Private",
    role: "Technical Support",
    period: "",
    points: ["Hands-on technical support for users and IT infrastructure."],
    tags: ["Technical Support"],
  },
];

export const skillGroups = [
  {
    title: "Technical Skills",
    items: [
      "Linux OS",
      "Windows Server",
      "Networking (CCNA)",
      "Microsoft Troubleshooting",
      "Database Management",
      "Tenable",
      "Kaspersky",
    ],
  },
  { title: "Programming", items: ["C++", ".NET", "Java", "HTML", "CSS", "JavaScript", "SQL"] },
  {
    title: "Frameworks & Libraries",
    items: ["React JS", "Bootstrap", "Spring Boot", "Node.js", "Express.js", "Next.js"],
  },
  {
    title: "Soft Skills",
    items: ["Supervisory Skills", "Train the Trainer", "Problem Solving", "Time Management"],
  },
];

export const languages = [
  { name: "Khmer", level: "Native", value: 100 },
  { name: "English", level: "B1", value: 55 },
];

export const projects = [
  {
    title: "Shopping Website",
    description:
      "A sample online shopping website where users can explore, add to cart, and purchase different products easily and securely.",
    tech: ["React", "Tailwind CSS", "Firebase", "Fake Store API"],
    hosting: "Vercel",
    // Paste the live URL here to show the "View project" button.
    url: "",
  },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
