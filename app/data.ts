// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "CHORY Chanrady",
  role: "Senior Application Support Engineer",
  company: "Wing Bank (Cambodia) Plc",
  tagline:
    "Banking IT professional with experience in application support, IT asset management, cybersecurity, and system administration. Currently a Senior Application Support Engineer at Wing Bank (Cambodia) Plc, with a Master's degree in Computer Science and Technology.",
  email: "chorychanrady.wu@gmail.com",
  phone: "+855 10 346 085",
  telegram: "chorychanrady",
  location: ["271, Sangkat Ou Baek K'am, Khan Saen Sok", "Phnom Penh, Cambodia"],
  // Leave a link empty ("") to hide its button.
  github: "https://github.com/chory-chanrady-wu",
  linkedin: "",
};

// Rotating phrases typed out under your name in the hero.
export const heroPhrases = [
  "Senior Application Support Engineer",
  "Banking IT Operations",
  "IT Asset Management",
  "Cybersecurity & Compliance",
  "System Administration",
];

export const about = [
  "I'm an IT professional with a strong background in banking IT operations, asset management, cybersecurity, and system administration. Since July 2026 I've been a Senior Application Support Engineer at Wing Bank (Cambodia) Plc, providing L2 support for critical banking applications such as payment platforms, digital channels, and collections systems.",
  "Before Wing Bank, I spent three and a half years at Advanced Bank of Asia Limited as an IT Asset Management QA Supervisor, ensuring security compliance across Production, Pre-Production, and UAT environments. My journey in IT started with hands-on technical support roles at Lucky Private Limited and Woori Bank Cambodia. I'm passionate about maintaining secure, efficient IT infrastructure, and in 2026 I completed my Master's degree in Computer Science and Technology at Western University.",
];

export const focusAreas = [
  {
    title: "System Administration",
    text: "Linux OS, Windows Server, and infrastructure management with hands-on experience.",
    icon: "server",
  },
  {
    title: "Cybersecurity",
    text: "Security tooling including Tenable, Kaspersky, and CrowdStrike EDR, plus alert response with security teams.",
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
    period: "Aug 2024 – Oct 2026",
    status: "Completed",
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
    topics: [
      "HTML5",
      "CSS3 & Advanced CSS",
      "Bootstrap 5",
      "JavaScript",
      "HTTP / JSON / AJAX",
      "React + Redux",
      "Git + GitHub",
      "Node.js & Express.js",
      "SQL & PostgreSQL",
      "RESTful API",
      "E-commerce Website",
      "Deployment",
    ],
  },
  {
    name: "Full-Stack Development",
    school: "ADITI Academy",
    period: "06 Dec 2025 – 21 Mar 2026",
    status: "Completed",
    topics: [] as string[],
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

export const experience: Job[] = [
  {
    company: "Wing Bank (Cambodia) Plc",
    short: "Wing Bank",
    role: "Senior Application Support Engineer",
    period: "Jul 2026 – Present",
    points: [
      "Provide L2 application support for critical banking systems, including payment platforms, collections systems, digital channels, and contact center solutions",
      "Analyse and resolve production incidents within SLA, including root cause analysis and permanent fixes",
      "Take part in Incident, Problem, and Change Management processes in line with ITIL best practices",
      "Proactively monitor systems with Kibana, Grafana, and Zabbix, analysing logs, metrics, and alerts",
      "Use SQL to investigate application data and failed or delayed transactions, and support reconciliation",
      "Coordinate with vendors, development, and infrastructure teams during incidents and changes",
      "Maintain support documentation, SOPs, runbooks, and knowledge base articles",
      "Provide incident updates, impact assessments, and post-incident reports to stakeholders",
    ],
    tags: ["L2 Application Support", "ITIL", "Incident & Problem Mgmt", "Monitoring", "SQL", "Banking Systems"],
  },
  {
    company: "Advanced Bank of Asia Limited",
    short: "ABA Bank",
    role: "IT Asset Management QA Supervisor",
    period: "Jan 2023 – Jun 2026",
    points: [
      "Maintained IT assets and ensured compliance with security standards across Production, Pre-Production, and UAT environments",
      "Managed VM server inventory and coordinated with ICT for vulnerability assessments",
      "Worked with the ICT team to ensure all devices were controlled by ICT tools",
      "Implemented risk prevention and IT asset onboarding processes",
      "Reviewed and updated IT policies, procedures, and standards",
      "Coordinated with IT teams in Cambodia and Thailand to enhance asset quality",
      "Managed intangible IT assets including DNS names, SSL certificates, and licenses",
      "Oversaw physical IT assets including switches, routers, access points, servers, and storage devices",
      "Conducted regular audits and reporting on IT asset status and compliance",
      "Owned and resolved daily support tickets",
    ],
    tags: ["Asset Management", "Security Compliance", "VM Management", "Risk Prevention", "Supervisory Skills"],
  },
  {
    company: "Woori Bank Cambodia",
    short: "Woori Bank",
    role: "IT Service Desk",
    period: "Jul 2022 – Jan 2023",
    points: [
      "Maintained computers and connectivity, set up new computers, and created new user accounts",
      "Worked with the cybersecurity team on alerts about unusual security-related activity",
      "Installed and monitored antivirus software (Kaspersky) with end-to-end user support",
      "Provided daily support and troubleshooting for end users at branches and head office",
      "Coordinated testing and validation to ensure compliance with bank standards",
      "Contributed technically to a reduction in system failures",
    ],
    tags: ["Service Desk", "End-User Support", "Kaspersky", "Security Alerts", "Compliance"],
  },
  {
    company: "Lucky Private Limited Co Ltd",
    short: "Lucky Private",
    role: "Confidential Admin",
    period: "2021 – 2022",
    points: [
      "Supported supermarket connectivity, computers, POS connectivity, and accounts for new staff",
      "Provided system support for the supermarket admin role in the inventory system",
      "Prepared reports for the head office system admin",
      "Prepared and printed promotions",
      "Supported special orders to head office",
      "Trained new staff and handled other tasks assigned by the store manager",
    ],
    tags: ["POS Systems", "Inventory System", "IT Support", "Reporting", "Staff Training"],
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
      "CrowdStrike EDR",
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

// Hands-on infrastructure and development work.
export const labs = [
  { title: "NGINX Website Hosting", text: "Configured and hosted websites on an NGINX web server.", icon: "server" },
  { title: "CentOS DHCP Server", text: "Set up a DHCP server on CentOS Linux for automatic IP addressing.", icon: "network" },
  { title: "Domain Controller", text: "Deployed a Windows Server domain controller for centralized users and policies.", icon: "shield" },
  { title: "Windows Forms Application", text: "Built a desktop application with .NET Windows Forms.", icon: "database" },
] as const;

export const nav = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
