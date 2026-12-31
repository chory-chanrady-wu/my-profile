// Khmer version of the site. Each line is "English text": "Khmer text".
// The English must match data.ts (or the component) exactly; text without a line here stays in English.

export type Lang = "en" | "km";

const km: Record<string, string> = {
  // Menu and section titles
  About: "អំពីខ្ញុំ",
  Education: "ការសិក្សា",
  Experience: "បទពិសោធន៍",
  Skills: "ជំនាញ",
  Projects: "គម្រោង",
  Contact: "ទំនាក់ទំនង",
  "About Me": "អំពីខ្ញុំ",
  "Work Experience": "បទពិសោធន៍ការងារ",
  "Skills & Expertise": "ជំនាញ និងឯកទេស",
  "Get In Touch": "ទាក់ទងមកខ្ញុំ",
  "Open menu": "បើកម៉ឺនុយ",
  "Close menu": "បិទម៉ឺនុយ",

  // Top of the page
  "Open to new opportunities": "បើកចំហចំពោះឱកាសការងារថ្មី",
  "Hi, my name is": "សួស្តី ខ្ញុំឈ្មោះ",
  "Senior Application Support Engineer": "វិស្វករជាន់ខ្ពស់ផ្នែកគាំទ្រកម្មវិធី",
  "Banking IT Operations": "ប្រតិបត្តិការ IT ធនាគារ",
  "IT Asset Management": "ការគ្រប់គ្រងទ្រព្យសម្បត្តិ IT",
  "Cybersecurity & Compliance": "សន្តិសុខសាយប័រ និងអនុលោមភាព",
  "System Administration": "រដ្ឋបាលប្រព័ន្ធ",
  "Banking IT professional with experience in application support, IT asset management, cybersecurity, and system administration. Currently a Senior Application Support Engineer at Wing Bank (Cambodia) Plc, with a Master's degree in Computer Science and Technology.":
    "អ្នកជំនាញ IT ក្នុងវិស័យធនាគារ មានបទពិសោធន៍ផ្នែកគាំទ្រកម្មវិធី ការគ្រប់គ្រងទ្រព្យសម្បត្តិ IT សន្តិសុខសាយប័រ និងរដ្ឋបាលប្រព័ន្ធ។ បច្ចុប្បន្នជាវិស្វករជាន់ខ្ពស់ផ្នែកគាំទ្រកម្មវិធីនៅ Wing Bank (Cambodia) Plc និងមានសញ្ញាបត្របរិញ្ញាបត្រជាន់ខ្ពស់ផ្នែកវិទ្យាសាស្ត្រ និងបច្ចេកវិទ្យាកុំព្យូទ័រ។",
  "View My Experience": "មើលបទពិសោធន៍របស់ខ្ញុំ",
  Email: "អ៊ីមែល",
  Phone: "ទូរស័ព្ទ",
  Location: "ទីតាំង",
  "Phnom Penh, Cambodia": "ភ្នំពេញ កម្ពុជា",
  "271, Sangkat Ou Baek K'am, Khan Saen Sok": "271 សង្កាត់អូរបែកក្អម ខណ្ឌសែនសុខ",
  Currently: "បច្ចុប្បន្ន",
  Focus: "ជំនាញចម្បង",
  "Master's, Computer Science": "បរិញ្ញាបត្រជាន់ខ្ពស់ វិទ្យាសាស្ត្រកុំព្យូទ័រ",
  "App Support · Security": "គាំទ្រកម្មវិធី · សន្តិសុខ",
  Certificates: "វិញ្ញាបនបត្រ",
  Companies: "ក្រុមហ៊ុន",
  "In IT since": "ធ្វើការ IT តាំងពី",
  "Scroll down": "អូសចុះក្រោម",

  // About
  "I'm an IT professional with a strong background in banking IT operations, asset management, cybersecurity, and system administration. Since July 2026 I've been a Senior Application Support Engineer at Wing Bank (Cambodia) Plc, providing L2 support for critical banking applications such as payment platforms, digital channels, and collections systems.":
    "ខ្ញុំជាអ្នកជំនាញ IT ដែលមានមូលដ្ឋានរឹងមាំផ្នែកប្រតិបត្តិការ IT ធនាគារ ការគ្រប់គ្រងទ្រព្យសម្បត្តិ សន្តិសុខសាយប័រ និងរដ្ឋបាលប្រព័ន្ធ។ ចាប់តាំងពីខែកក្កដា ឆ្នាំ 2026 ខ្ញុំបម្រើការជាវិស្វករជាន់ខ្ពស់ផ្នែកគាំទ្រកម្មវិធីនៅ Wing Bank (Cambodia) Plc ដោយផ្តល់ការគាំទ្រកម្រិត L2 លើកម្មវិធីធនាគារសំខាន់ៗ ដូចជាប្រព័ន្ធទូទាត់ សេវាឌីជីថល និងប្រព័ន្ធប្រមូលបំណុល។",
  "Before Wing Bank, I spent three and a half years at Advanced Bank of Asia Limited as an IT Asset Management QA Supervisor, ensuring security compliance across Production, Pre-Production, and UAT environments. My journey in IT started with hands-on technical support roles at Lucky Private Limited and Woori Bank Cambodia. I'm passionate about maintaining secure, efficient IT infrastructure, and in 2026 I completed my Master's degree in Computer Science and Technology at Western University.":
    "មុនពេលចូលធ្វើការនៅ Wing Bank ខ្ញុំបានបម្រើការនៅ Advanced Bank of Asia Limited រយៈពេលបីឆ្នាំកន្លះ ជាប្រធានក្រុម QA ផ្នែកគ្រប់គ្រងទ្រព្យសម្បត្តិ IT ដោយធានាអនុលោមភាពសន្តិសុខលើបរិស្ថាន Production, Pre-Production និង UAT។ ដំណើរការងារ IT របស់ខ្ញុំបានចាប់ផ្តើមពីតួនាទីគាំទ្របច្ចេកទេសផ្ទាល់នៅ Lucky Private Limited និង Woori Bank Cambodia។ ខ្ញុំស្រឡាញ់ការថែទាំហេដ្ឋារចនាសម្ព័ន្ធ IT ឱ្យមានសុវត្ថិភាព និងប្រសិទ្ធភាព ហើយនៅឆ្នាំ 2026 ខ្ញុំបានបញ្ចប់បរិញ្ញាបត្រជាន់ខ្ពស់ផ្នែកវិទ្យាសាស្ត្រ និងបច្ចេកវិទ្យាកុំព្យូទ័រ នៅសាកលវិទ្យាល័យវេស្ទើន។",
  "Log Analyst": "ការវិភាគ Log",
  Application: "កម្មវិធី",
  Database: "មូលដ្ឋានទិន្នន័យ",
  Network: "បណ្តាញ",
  "Payment Service": "សេវាទូទាត់",
  App: "កម្មវិធីទូរស័ព្ទ",
  "Analysing logs, metrics, and alerts with Kibana, Grafana, Zabbix, and Coroot to find the cause of incidents.":
    "វិភាគ log, metric និងការជូនដំណឹង ដោយប្រើ Kibana, Grafana, Zabbix និង Coroot ដើម្បីរកមូលហេតុនៃឧប្បត្តិហេតុ។",
  "L2 support for critical banking applications, including Bakong, TaranDM, payment services, and mobile apps.":
    "ការគាំទ្រកម្រិត L2 លើកម្មវិធីធនាគារសំខាន់ៗ រួមមាន បាគង TaranDM សេវាទូទាត់ និងកម្មវិធីទូរស័ព្ទ។",
  "SQL Server, Oracle, and PostgreSQL, using SQL to investigate application data and failed transactions.":
    "SQL Server, Oracle និង PostgreSQL ដោយប្រើ SQL ដើម្បីស៊ើបអង្កេតទិន្នន័យកម្មវិធី និងប្រតិបត្តិការដែលបរាជ័យ។",
  "CCNA trained, with expertise in network configuration, troubleshooting, and F5.":
    "បានបណ្តុះបណ្តាល CCNA និងមានជំនាញផ្នែកកំណត់រចនាសម្ព័ន្ធបណ្តាញ ការដោះស្រាយបញ្ហា និង F5។",

  // Education
  "Master's Degree in Computer Science and Technology": "បរិញ្ញាបត្រជាន់ខ្ពស់ វិទ្យាសាស្ត្រ និងបច្ចេកវិទ្យាកុំព្យូទ័រ",
  "Bachelor in Computer Science": "បរិញ្ញាបត្រ វិទ្យាសាស្ត្រកុំព្យូទ័រ",
  "Western University": "សាកលវិទ្យាល័យវេស្ទើន",
  "Royal University of Phnom Penh": "សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ",
  "Computer Science and Technology": "វិទ្យាសាស្ត្រ និងបច្ចេកវិទ្យាកុំព្យូទ័រ",
  "Information Technology": "បច្ចេកវិទ្យាព័ត៌មាន",
  Major: "មុខជំនាញ",
  Completed: "បានបញ្ចប់",
  "In Progress": "កំពុងសិក្សា",
  Courses: "វគ្គសិក្សា",
  "Development Course": "វគ្គអភិវឌ្ឍន៍កម្មវិធី",
  "Full Stack Web Development": "ការអភិវឌ្ឍគេហទំព័រ Full Stack",
  "Full-Stack Development": "ការអភិវឌ្ឍកម្មវិធី Full-Stack",
  "CSS3 & Advanced CSS": "CSS3 និង CSS កម្រិតខ្ពស់",
  "E-commerce Website": "គេហទំព័រលក់ទំនិញអនឡាញ",
  Deployment: "ការដាក់ឱ្យដំណើរការ",
  "Deployment & DevOps (Docker, CI/CD)": "ការដាក់ឱ្យដំណើរការ និង DevOps (Docker, CI/CD)",
  "AI Engineer": "វិស្វកម្ម AI",
  "Project Management": "ការគ្រប់គ្រងគម្រោង",
  "Agile & Scrum Methodology": "វិធីសាស្ត្រ Agile និង Scrum",
  "Build a Full-Stack Application": "បង្កើតកម្មវិធី Full-Stack",
  Certifications: "វិញ្ញាបនបត្រ",

  // Experience
  "Time in current position": "រយៈពេលក្នុងតួនាទីបច្ចុប្បន្ន",
  Years: "ឆ្នាំ",
  Months: "ខែ",
  Days: "ថ្ងៃ",
  Hours: "ម៉ោង",
  Mins: "នាទី",
  Secs: "វិនាទី",

  "Provide L2 application support for critical banking systems, including payment platforms, collections systems, digital channels, and contact center solutions":
    "ផ្តល់ការគាំទ្រកម្មវិធីកម្រិត L2 លើប្រព័ន្ធធនាគារសំខាន់ៗ រួមមានប្រព័ន្ធទូទាត់ ប្រព័ន្ធប្រមូលបំណុល សេវាឌីជីថល និងប្រព័ន្ធមជ្ឈមណ្ឌលទំនាក់ទំនង",
  "Analyse and resolve production incidents within SLA, including root cause analysis and permanent fixes":
    "វិភាគ និងដោះស្រាយឧប្បត្តិហេតុលើប្រព័ន្ធ production ក្នុងកំឡុង SLA រួមទាំងការវិភាគរកឫសគល់បញ្ហា និងការដោះស្រាយជាអចិន្ត្រៃយ៍",
  "Take part in Incident, Problem, and Change Management processes in line with ITIL best practices":
    "ចូលរួមក្នុងដំណើរការគ្រប់គ្រងឧប្បត្តិហេតុ បញ្ហា និងការផ្លាស់ប្តូរ ស្របតាមការអនុវត្តល្អបំផុតរបស់ ITIL",
  "Proactively monitor systems with Kibana, Grafana, and Zabbix, analysing logs, metrics, and alerts":
    "តាមដានប្រព័ន្ធជាប្រចាំដោយប្រើ Kibana, Grafana និង Zabbix ព្រមទាំងវិភាគ log, metric និងការជូនដំណឹង",
  "Use SQL to investigate application data and failed or delayed transactions, and support reconciliation":
    "ប្រើ SQL ដើម្បីស៊ើបអង្កេតទិន្នន័យកម្មវិធី និងប្រតិបត្តិការដែលបរាជ័យ ឬយឺតយ៉ាវ និងគាំទ្រការផ្ទៀងផ្ទាត់ទិន្នន័យ",
  "Coordinate with vendors, development, and infrastructure teams during incidents and changes":
    "សម្របសម្រួលជាមួយអ្នកផ្គត់ផ្គង់ ក្រុមអភិវឌ្ឍន៍ និងក្រុមហេដ្ឋារចនាសម្ព័ន្ធ ក្នុងពេលមានឧប្បត្តិហេតុ និងការផ្លាស់ប្តូរ",
  "Maintain support documentation, SOPs, runbooks, and knowledge base articles":
    "រៀបចំ និងធ្វើបច្ចុប្បន្នភាពឯកសារគាំទ្រ SOP, runbook និងអត្ថបទចំណេះដឹង",
  "Provide incident updates, impact assessments, and post-incident reports to stakeholders":
    "ផ្តល់ព័ត៌មានអំពីឧប្បត្តិហេតុ ការវាយតម្លៃផលប៉ះពាល់ និងរបាយការណ៍ក្រោយឧប្បត្តិហេតុដល់ភាគីពាក់ព័ន្ធ",
  "L2 Application Support": "គាំទ្រកម្មវិធី L2",
  "Incident & Problem Mgmt": "គ្រប់គ្រងឧប្បត្តិហេតុ និងបញ្ហា",
  Monitoring: "ការតាមដានប្រព័ន្ធ",
  "Banking Systems": "ប្រព័ន្ធធនាគារ",

  "IT Asset Management QA Supervisor": "ប្រធានក្រុម QA ផ្នែកគ្រប់គ្រងទ្រព្យសម្បត្តិ IT",
  "Maintained IT assets and ensured compliance with security standards across Production, Pre-Production, and UAT environments":
    "ថែទាំទ្រព្យសម្បត្តិ IT និងធានាអនុលោមភាពតាមស្តង់ដារសន្តិសុខលើបរិស្ថាន Production, Pre-Production និង UAT",
  "Managed VM server inventory and coordinated with ICT for vulnerability assessments":
    "គ្រប់គ្រងបញ្ជីម៉ាស៊ីនមេ VM និងសម្របសម្រួលជាមួយផ្នែក ICT ក្នុងការវាយតម្លៃភាពងាយរងគ្រោះ",
  "Worked with the ICT team to ensure all devices were controlled by ICT tools":
    "ធ្វើការជាមួយក្រុម ICT ដើម្បីធានាថាឧបករណ៍ទាំងអស់ត្រូវបានគ្រប់គ្រងដោយឧបករណ៍ ICT",
  "Implemented risk prevention and IT asset onboarding processes":
    "អនុវត្តដំណើរការការពារហានិភ័យ និងការចុះបញ្ជីទ្រព្យសម្បត្តិ IT ថ្មី",
  "Reviewed and updated IT policies, procedures, and standards":
    "ពិនិត្យ និងធ្វើបច្ចុប្បន្នភាពគោលនយោបាយ នីតិវិធី និងស្តង់ដារ IT",
  "Coordinated with IT teams in Cambodia and Thailand to enhance asset quality":
    "សម្របសម្រួលជាមួយក្រុម IT នៅកម្ពុជា និងថៃ ដើម្បីលើកកម្ពស់គុណភាពទ្រព្យសម្បត្តិ",
  "Managed intangible IT assets including DNS names, SSL certificates, and licenses":
    "គ្រប់គ្រងទ្រព្យសម្បត្តិ IT អរូបី រួមមានឈ្មោះ DNS វិញ្ញាបនបត្រ SSL និងអាជ្ញាប័ណ្ណ",
  "Oversaw physical IT assets including switches, routers, access points, servers, and storage devices":
    "ត្រួតពិនិត្យទ្រព្យសម្បត្តិ IT រូបវន្ត រួមមាន switch, router, access point ម៉ាស៊ីនមេ និងឧបករណ៍ផ្ទុកទិន្នន័យ",
  "Conducted regular audits and reporting on IT asset status and compliance":
    "ធ្វើសវនកម្ម និងរបាយការណ៍ជាប្រចាំអំពីស្ថានភាព និងអនុលោមភាពទ្រព្យសម្បត្តិ IT",
  "Owned and resolved daily support tickets": "ទទួលខុសត្រូវ និងដោះស្រាយសំណើគាំទ្រប្រចាំថ្ងៃ",
  "Asset Management": "ការគ្រប់គ្រងទ្រព្យសម្បត្តិ",
  "Security Compliance": "អនុលោមភាពសន្តិសុខ",
  "VM Management": "ការគ្រប់គ្រង VM",
  "Risk Prevention": "ការការពារហានិភ័យ",
  "Supervisory Skills": "ជំនាញដឹកនាំក្រុម",

  "IT Service Desk": "ផ្នែកសេវាជំនួយ IT",
  "Maintained computers and connectivity, set up new computers, and created new user accounts":
    "ថែទាំកុំព្យូទ័រ និងការតភ្ជាប់បណ្តាញ ដំឡើងកុំព្យូទ័រថ្មី និងបង្កើតគណនីអ្នកប្រើប្រាស់ថ្មី",
  "Worked with the cybersecurity team on alerts about unusual security-related activity":
    "ធ្វើការជាមួយក្រុមសន្តិសុខសាយប័រ លើការជូនដំណឹងអំពីសកម្មភាពសន្តិសុខមិនប្រក្រតី",
  "Installed and monitored antivirus software (Kaspersky) with end-to-end user support":
    "ដំឡើង និងតាមដានកម្មវិធីកម្ចាត់មេរោគ (Kaspersky) ព្រមទាំងគាំទ្រអ្នកប្រើប្រាស់ពីដើមដល់ចប់",
  "Provided daily support and troubleshooting for end users at branches and head office":
    "ផ្តល់ការគាំទ្រ និងដោះស្រាយបញ្ហាប្រចាំថ្ងៃជូនអ្នកប្រើប្រាស់នៅតាមសាខា និងការិយាល័យកណ្តាល",
  "Coordinated testing and validation to ensure compliance with bank standards":
    "សម្របសម្រួលការធ្វើតេស្ត និងការផ្ទៀងផ្ទាត់ ដើម្បីធានាអនុលោមភាពតាមស្តង់ដារធនាគារ",
  "Contributed technically to a reduction in system failures": "រួមចំណែកផ្នែកបច្ចេកទេសក្នុងការកាត់បន្ថយការខូចប្រព័ន្ធ",
  "Service Desk": "សេវាជំនួយ",
  "End-User Support": "គាំទ្រអ្នកប្រើប្រាស់",
  "Security Alerts": "ការជូនដំណឹងសន្តិសុខ",
  Compliance: "អនុលោមភាព",

  "Confidential Admin": "រដ្ឋបាល",
  "Supported supermarket connectivity, computers, POS connectivity, and accounts for new staff":
    "គាំទ្រការតភ្ជាប់បណ្តាញ កុំព្យូទ័រ ប្រព័ន្ធ POS របស់ផ្សារទំនើប និងគណនីសម្រាប់បុគ្គលិកថ្មី",
  "Provided system support for the supermarket admin role in the inventory system":
    "ផ្តល់ការគាំទ្រប្រព័ន្ធសម្រាប់តួនាទីរដ្ឋបាលផ្សារទំនើបក្នុងប្រព័ន្ធសារពើភ័ណ្ឌ",
  "Prepared reports for the head office system admin": "រៀបចំរបាយការណ៍ជូនអ្នកគ្រប់គ្រងប្រព័ន្ធនៅការិយាល័យកណ្តាល",
  "Prepared and printed promotions": "រៀបចំ និងបោះពុម្ពការផ្សព្វផ្សាយប្រូម៉ូសិន",
  "Supported special orders to head office": "គាំទ្រការបញ្ជាទិញពិសេសទៅការិយាល័យកណ្តាល",
  "Trained new staff and handled other tasks assigned by the store manager":
    "បណ្តុះបណ្តាលបុគ្គលិកថ្មី និងបំពេញការងារផ្សេងទៀតដែលប្រធានហាងប្រគល់ឱ្យ",
  "POS Systems": "ប្រព័ន្ធ POS",
  "Inventory System": "ប្រព័ន្ធសារពើភ័ណ្ឌ",
  "IT Support": "គាំទ្រ IT",
  Reporting: "ការធ្វើរបាយការណ៍",
  "Staff Training": "បណ្តុះបណ្តាលបុគ្គលិក",

  // Skills
  "Technical Skills": "ជំនាញបច្ចេកទេស",
  Programming: "ភាសាសរសេរកម្មវិធី",
  "Frameworks & Libraries": "Framework និង Library",
  "Soft Skills": "ជំនាញទន់",
  "Networking (CCNA)": "បណ្តាញ (CCNA)",
  "Microsoft Troubleshooting": "ដោះស្រាយបញ្ហា Microsoft",
  "Database Management": "ការគ្រប់គ្រងមូលដ្ឋានទិន្នន័យ",
  "Train the Trainer": "បណ្តុះបណ្តាលគ្រូបង្គោល",
  "Problem Solving": "ការដោះស្រាយបញ្ហា",
  "Time Management": "ការគ្រប់គ្រងពេលវេលា",
  Languages: "ភាសា",
  Khmer: "ខ្មែរ",
  English: "អង់គ្លេស",
  Native: "ភាសាកំណើត",

  // Projects
  "Shopping Website": "គេហទំព័រលក់ទំនិញ",
  "A sample online shopping website where users can explore, add to cart, and purchase different products easily and securely.":
    "គេហទំព័រគំរូសម្រាប់ទិញទំនិញអនឡាញ ដែលអ្នកប្រើប្រាស់អាចស្វែងរក ដាក់ចូលកន្ត្រក និងទិញផលិតផលផ្សេងៗបានយ៉ាងងាយស្រួល និងមានសុវត្ថិភាព។",
  Hosting: "បង្ហោះនៅ",
  "View Project": "មើលគម្រោង",
  "Hands-on Labs": "ការអនុវត្តផ្ទាល់",
  "NGINX Website Hosting": "ការបង្ហោះគេហទំព័រលើ NGINX",
  "Configured and hosted websites on an NGINX web server.": "កំណត់រចនាសម្ព័ន្ធ និងបង្ហោះគេហទំព័រលើម៉ាស៊ីនមេ NGINX។",
  "CentOS DHCP Server": "ម៉ាស៊ីនមេ DHCP លើ CentOS",
  "Set up a DHCP server on CentOS Linux for automatic IP addressing.":
    "ដំឡើងម៉ាស៊ីនមេ DHCP លើ CentOS Linux សម្រាប់ផ្តល់អាសយដ្ឋាន IP ដោយស្វ័យប្រវត្តិ។",
  "Deployed a Windows Server domain controller for centralized users and policies.":
    "ដំឡើង domain controller លើ Windows Server ដើម្បីគ្រប់គ្រងអ្នកប្រើប្រាស់ និងគោលការណ៍ពីកន្លែងតែមួយ។",
  "Windows Forms Application": "កម្មវិធី Windows Forms",
  "Built a desktop application with .NET Windows Forms.": "បង្កើតកម្មវិធីកុំព្យូទ័រដោយប្រើ .NET Windows Forms។",

  // Contact
  "I'm open to new opportunities and collaborations. Feel free to reach out if you'd like to connect!":
    "ខ្ញុំបើកចំហចំពោះឱកាស និងកិច្ចសហការថ្មីៗ។ សូមទាក់ទងមកខ្ញុំបានគ្រប់ពេល!",
  "Send a message": "ផ្ញើសារ",
  Name: "ឈ្មោះ",
  "Your name": "ឈ្មោះរបស់អ្នក",
  Message: "សារ",
  "Your message...": "សាររបស់អ្នក...",
  "Send Message": "ផ្ញើសារ",
  "Your email app should open with the message ready to send.": "កម្មវិធីអ៊ីមែលរបស់អ្នកនឹងបើកឡើង ដោយមានសាររួចរាល់សម្រាប់ផ្ញើ។",
  "All rights reserved.": "រក្សាសិទ្ធិគ្រប់យ៉ាង។",

  // Google and link previews
  "Experience, skills, certifications and projects.": "បទពិសោធន៍ ជំនាញ វិញ្ញាបនបត្រ និងគម្រោង។",
};

const months: Record<string, string> = {
  Jan: "មករា", Feb: "កុម្ភៈ", Mar: "មីនា", Apr: "មេសា", May: "ឧសភា", Jun: "មិថុនា",
  Jul: "កក្កដា", Aug: "សីហា", Sep: "កញ្ញា", Oct: "តុលា", Nov: "វិច្ឆិកា", Dec: "ធ្នូ",
};

/** Dates such as "Jul 2026 – Present" or "May 19, 2025". Other text is returned unchanged. */
const khmerDate = (text: string) =>
  text
    .replace(/\b([A-Z][a-z]{2}) (\d{1,2}), (\d{4})\b/g, "$2 $1 $3")
    .replace(/\b([A-Z][a-z]{2})(?= \d{4}\b)/g, (month) => months[month] ?? month)
    .replace(/– Present$/, "– បច្ចុប្បន្ន");

function toKhmer(value: unknown): unknown {
  if (typeof value === "string") return km[value] ?? khmerDate(value);
  if (Array.isArray(value)) return value.map(toKhmer);
  if (value && typeof value === "object")
    return Object.fromEntries(Object.entries(value).map(([key, v]) => [key, toKhmer(v)]));
  return value;
}

/** Returns t(), which translates a text, or every text inside a list or object. */
export function translator(lang: Lang) {
  return <T>(value: T): T => (lang === "en" ? value : (toKhmer(value) as T));
}
