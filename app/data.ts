// All portfolio content lives here. Edit this file to update the site.

// Public address of the site, used for Google and link previews. Change it if you get your own domain.
export const siteUrl = "https://chorychanrady.vercel.app";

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

// Greeting popup shown when someone first opens the site.
export const welcome = {
  khmer: "សូមស្វាគមន៍",
  title: "Welcome to my portfolio!",
  text: "Thanks for stopping by. Take a look around, and feel free to say hello.",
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

// logos: brand logos from public/icons/ with their drawn size.
// icons: coloured tiles for things that aren't a brand; tone is the tile's gradient.
export type FocusArea = {
  title: string;
  text: string;
  logos?: { name: string; file: string; width: number; height: number }[];
  icons?: { name: string; icon: IconName; tone: string }[];
};

export const focusAreas: FocusArea[] = [
  {
    title: "Log Analyst",
    text: "Analysing logs, metrics, and alerts with Kibana, Grafana, Zabbix, and Coroot to find the cause of incidents.",
    logos: [
      { name: "Kibana", file: "kibana", width: 34, height: 34 },
      { name: "Grafana", file: "grafana", width: 34, height: 34 },
      { name: "Zabbix", file: "zabbix", width: 32, height: 32 },
      { name: "Coroot", file: "coroot", width: 32, height: 32 },
    ],
  },
  {
    title: "Application",
    text: "L2 support for critical banking applications, including Bakong, TaranDM, payment services, and mobile apps.",
    logos: [
      { name: "Bakong", file: "bakong", width: 34, height: 34 },
      { name: "TaranDM", file: "tarandm", width: 34, height: 34 },
    ],
    icons: [
      { name: "Payment Service", icon: "payment", tone: "from-emerald-500 to-teal-400" },
      { name: "App", icon: "app", tone: "from-indigo-500 to-violet-500" },
    ],
  },
  {
    title: "Database",
    text: "SQL Server, Oracle, and PostgreSQL, using SQL to investigate application data and failed transactions.",
    logos: [
      { name: "SQL Server", file: "microsoftsqlserver", width: 36, height: 36 },
      { name: "Oracle", file: "oracle", width: 76, height: 10 },
      { name: "PostgreSQL", file: "postgresql", width: 34, height: 34 },
    ],
  },
  {
    title: "Network",
    text: "CCNA trained, with expertise in network configuration, troubleshooting, and F5.",
    logos: [
      { name: "Cisco", file: "cisco", width: 64, height: 36 },
      { name: "F5", file: "f5", width: 36, height: 36 },
    ],
  },
];

// logo (education and courses): file name in public/schools, without .png
export const education = [
  {
    degree: "Master's Degree in Computer Science and Technology",
    school: "Western University",
    logo: "western",
    major: "Computer Science and Technology",
    period: "Aug 2024 – Oct 2026",
    status: "Completed",
  },
  {
    degree: "Bachelor in Computer Science",
    school: "Royal University of Phnom Penh",
    logo: "rupp-seal",
    major: "Information Technology",
    period: "Apr 2020 – Apr 2024",
    status: "Completed",
  },
];

import type { IconName } from "./components/icons";

// logos: files in public/icons/ (without .svg). glyph: a built-in icon when there's no logo.
// stack: show the logos one above the other (for a wide wordmark next to a square logo).
export type Topic = { name: string; logos?: string[]; glyph?: IconName; stack?: boolean };

export const courses = [
  {
    name: "Full Stack Web Development",
    school: "សាលាអាយធី · Sala IT",
    logo: "salait",
    period: "08 Oct 2025 – 24 Apr 2026",
    status: "Completed",
    topics: [
      { name: "HTML5", logos: ["html5"] },
      { name: "CSS3 & Advanced CSS", logos: ["css3"] },
      { name: "Bootstrap 5", logos: ["bootstrap"] },
      { name: "JavaScript", logos: ["javascript"] },
      { name: "HTTP / JSON / AJAX", logos: ["json"] },
      { name: "React + Redux", logos: ["react", "redux"] },
      { name: "Git + GitHub", logos: ["git", "github"] },
      { name: "Node.js & Express.js", logos: ["nodejs", "express"] },
      { name: "SQL & PostgreSQL", logos: ["postgresql"] },
      { name: "RESTful API", glyph: "api" },
      { name: "E-commerce Website", glyph: "cart" },
      { name: "Deployment", glyph: "rocket" },
    ] as Topic[],
  },
  {
    name: "Full-Stack Development",
    school: "ADITI Academy",
    logo: "aditi",
    period: "06 Dec 2025 – 21 Mar 2026",
    status: "Completed",
    topics: [
      { name: "HTML / HTML5", logos: ["html5"] },
      { name: "CSS3 & Advanced CSS", logos: ["css3"] },
      { name: "React / Next.js", logos: ["react", "nextjs"] },
      { name: "Java Spring Boot", logos: ["java", "spring"] },
      { name: "RESTful API", glyph: "api" },
      { name: "PostgreSQL", logos: ["postgresql"] },
      { name: "Deployment & DevOps (Docker, CI/CD)", logos: ["docker"] },
      { name: "AI Engineer", glyph: "sparkles" },
      { name: "Project Management", glyph: "kanban" },
      { name: "Agile & Scrum Methodology", glyph: "cycle" },
      { name: "Build a Full-Stack Application", glyph: "layers" },
    ] as Topic[],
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
  logo: string; // file name in public/companies, shown in the job card
  role: string;
  period: string;
  // "YYYY-MM-DD" or "YYYY-MM" (a year alone shows no duration). No end = current job, counted live.
  start: string;
  end?: string;
  points: string[];
  tags: string[];
};

export const experience: Job[] = [
  {
    company: "Wing Bank (Cambodia) Plc",
    logo: "wing",
    role: "Senior Application Support Engineer",
    period: "Jul 2026 – Present",
    start: "2026-07-06",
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
    logo: "aba",
    role: "IT Asset Management QA Supervisor",
    period: "Jan 2023 – Jun 2026",
    start: "2023-01",
    end: "2026-06-26",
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
    logo: "woori",
    role: "IT Service Desk",
    period: "Jul 2022 – Jan 2023",
    start: "2022-07",
    end: "2023-01",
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
    logo: "lucky",
    role: "Confidential Admin",
    period: "Jun 2021 – Jun 2022",
    start: "2021-06",
    end: "2022-06",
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

export const skillGroups: { title: string; items: Topic[] }[] = [
  {
    title: "Technical Skills",
    items: [
      { name: "Linux OS", logos: ["linux"] },
      { name: "Windows Server", logos: ["windows11"] },
      { name: "Networking (CCNA)", logos: ["cisco"] },
      { name: "Microsoft Troubleshooting", logos: ["microsoft"] },
      { name: "Database Management", logos: ["microsoftsqlserver", "oracle"], stack: true },
      { name: "Tenable", glyph: "radar" },
      { name: "Kaspersky", logos: ["kaspersky"] },
      { name: "CrowdStrike EDR", glyph: "shield" },
    ],
  },
  {
    title: "Programming",
    items: [
      { name: "C++", logos: ["cplusplus"] },
      { name: ".NET", logos: ["dot-net"] },
      { name: "Java", logos: ["java"] },
      { name: "HTML", logos: ["html5"] },
      { name: "CSS", logos: ["css3"] },
      { name: "JavaScript", logos: ["javascript"] },
      { name: "SQL", logos: ["azuresqldatabase"] },
    ],
  },
  {
    title: "Frameworks & Libraries",
    items: [
      { name: "React JS", logos: ["react"] },
      { name: "Bootstrap", logos: ["bootstrap"] },
      { name: "Spring Boot", logos: ["spring"] },
      { name: "Node.js", logos: ["nodejs"] },
      { name: "Express.js", logos: ["express"] },
      { name: "Next.js", logos: ["nextjs"] },
    ],
  },
  {
    title: "Soft Skills",
    items: [
      { name: "Supervisory Skills", glyph: "users" },
      { name: "Train the Trainer", glyph: "presentation" },
      { name: "Problem Solving", glyph: "bulb" },
      { name: "Time Management", glyph: "clock" },
    ],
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
