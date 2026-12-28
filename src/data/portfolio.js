// Centralized portfolio configuration synced to Irfan Khan J's latest resume.

export const PROFILE = {
  brandName: 'Irfan.',
  fullName: 'Irfan Khan J',
  roleLabel: "HI, I'M IRFAN KHAN",
  headline: 'Data, AI/ML & Software Developer',
  subHeadline: 'Co-Founder @ VMAKITEC',
  availability: 'Seeking Data Analytics, AI/ML & SDE Roles',
  location: 'Chennai, India',
  email: 'irfankhanjaffer@gmail.com',
  phone: '+91 70927 68612',
  quote:
    '“Final-year B.Tech AI & Data Science student building practical AI systems, analytics pipelines, and full-stack products.”',
  signature: 'Irfan Khan',
  photoUrl: '/profile.jpg',
  resumeUrl: '/resume.pdf',
  whatsappNumber: '917092768612',
  web3formsKey: 'ee27188d-673b-4902-b853-9ed1076fe594',
  linkedinUrl: 'https://www.linkedin.com/in/irfan-khan-2b620a2b2/',
  githubUrl: 'https://github.com/irfankhanjaffer-cmd',
  isPlaceholderLinks: false,
};

export const HERO_CAROUSEL_CARDS = [
  {
    id: 'yas-kitchen',
    tag: 'CLIENT WEBSITE · VMAKITEC',
    title: 'YAS Kitchen Service',
    subtitle: 'yaskitchen.com · Chennai',
    imageUrl: '/projects/yaskitchen.png',
    metric: 'Live Production',
  },
  {
    id: 'mindtwin',
    tag: 'FINAL-YEAR PROJECT · AI/ML',
    title: 'MindTwin AI Platform',
    subtitle: 'Flutter · FastAPI · Wear OS',
    imageUrl: '/projects/mindtwin-arch.svg',
    metric: '27/28 Crisis Recall',
  },
  {
    id: 'ecommerce-bi',
    tag: 'DATA ANALYTICS & BI',
    title: 'E-Commerce Engagement Analysis',
    subtitle: '1,465 Listings · 10 SQL Queries',
    imageUrl: '/projects/ecommerce-bi.jpg',
    metric: 'Power BI',
  },
  {
    id: 'civicgov',
    tag: 'FULL-STACK · REAL-TIME',
    title: 'CivicGov Portal',
    subtitle: 'Node.js · MongoDB · Socket.IO',
    imageUrl: '/projects/civicgov-workflow.svg',
    metric: '3 Roles · 4 Statuses',
  },
];

export const WHY_US = {
  watermark: 'WHY',
  eyebrow: 'PROFESSIONAL SUMMARY',
  title: 'Practical AI, analytics & full-stack execution',
  description:
    'Final-year B.Tech AI & Data Science student (CGPA 8.28/10, graduating 2027) and Co-Founder of Vmakitec. Skilled in Python, SQL, Power BI, web development and SEO—seeking entry-level roles in Data Analytics, AI/ML and Software Development.',
  signature: 'Irfan Khan',
  metrics: [
    {
      value: 8.28,
      decimals: 2,
      suffix: '',
      label: 'B.TECH AI & DS CGPA (2023–2027)',
    },
    {
      value: 92,
      decimals: 0,
      suffix: '%',
      label: 'NPTEL GENAI CV · ELITE + GOLD',
    },
    {
      value: 1465,
      decimals: 0,
      suffix: '',
      label: 'AMAZON LISTINGS ANALYZED',
    },
    {
      value: 3,
      decimals: 0,
      suffix: '',
      label: 'ORACLE & IIT CERTIFICATIONS',
    },
  ],
};

export const PROJECTS = [
  {
    number: '01.',
    category: 'DATA ANALYTICS & BI',
    filterTag: 'Data & BI',
    title: 'E-Commerce Product Engagement Analysis',
    description:
      'Prepared 1,465 Amazon product listings (16 fields, 9 categories) in Pandas, modeled engagement insights through 10 PostgreSQL queries and a reporting view, and built a one-page Power BI dashboard with KPIs, 3 charts, and a slicer.',
    highlights: [
      'Cleaned text-based price, discount, and rating fields across 1,465 Amazon product listings',
      'Answered category, discount, and price-range questions via 10 PostgreSQL queries & a reporting view',
      'Built a one-page Power BI dashboard featuring KPIs, 3 charts, and an interactive slicer',
    ],
    tech: ['Python', 'Pandas', 'PostgreSQL', 'Power BI'],
    liveUrl: 'https://github.com/irfankhanjaffer-cmd/E-Commerce-Pipeline-Python-SQL-PowerBI',
    liveLabel: 'View on GitHub',
    imageUrl: '/projects/ecommerce-bi.jpg',
    visualType: 'ecommerce',
    subtitleShort: 'Python · SQL · Power BI',
  },
  {
    number: '02.',
    category: 'FINAL-YEAR PROJECT · ONGOING',
    filterTag: 'AI & ML',
    title: 'MindTwin: AI Mental Health Monitoring Platform',
    description:
      'Built a multi-role AI mental health monitoring platform supporting patients, therapists, and caregivers with a Flutter app, Wear OS heart-rate/SOS companion, and a TF-IDF + logistic regression crisis-detection engine.',
    highlights: [
      'Supported 3 user groups (patients, therapists, caregivers) with Flutter + Wear OS SOS companion',
      'Flagged 27 of 28 crisis sentences on a 40-sentence unseen test set (TF-IDF, logistic regression & safety rules)',
      'Enabled personal-baseline change detection via a Digital Twin feature comparing recent patterns',
    ],
    tech: ['Flutter', 'Firebase', 'Node.js', 'FastAPI', 'scikit-learn'],
    liveUrl: 'https://github.com/farook786-tech/mindtwinfar',
    liveLabel: 'View on GitHub',
    imageUrl: '/projects/mindtwin-arch.svg',
    visualType: 'mindtwin',
    subtitleShort: 'Flutter · FastAPI · ML',
  },
  {
    number: '03.',
    category: 'FULL-STACK · REAL-TIME',
    filterTag: 'Full-Stack',
    title: 'CivicGov Portal: Civic Complaint Management',
    description:
      'Built a real-time civic complaint management system across 3 roles and 4 statuses with token authentication, before/after photo proof, and automated staff assignment updated live through Socket.IO.',
    highlights: [
      'Managed complaints across 3 roles and 4 statuses with token auth and before/after photo proof',
      'Automated staff assignment by department, availability, and location',
      'Real-time status & dashboard updates powered by Socket.IO, Leaflet maps, and Chart.js',
    ],
    tech: ['Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Leaflet', 'Chart.js'],
    liveUrl: 'https://github.com/irfankhanjaffer-cmd',
    liveLabel: 'View on GitHub',
    imageUrl: '/projects/civicgov-workflow.svg',
    visualType: 'civicgov',
    subtitleShort: 'Node.js · MongoDB · Socket.IO',
  },
  {
    number: '04.',
    category: 'CLIENT DELIVERY · VMAKITEC',
    filterTag: 'Full-Stack',
    title: 'YAS Kitchen Service',
    description:
      'Developed, designed, and independently hosted yaskitchen.com for a Chennai doorstep kitchen appliance service—complete with service pricing, SEO optimization, and direct WhatsApp booking.',
    highlights: [
      'Launched yaskitchen.com end-to-end with pricing tables and WhatsApp booking flow',
      'Mobile-first catalog for Kitchen Chimneys, Gas Stoves & Gas HOBs',
      'Local SEO-optimized structure built for Chennai customer conversion',
    ],
    tech: ['Web Development', 'Local SEO', 'UI/UX', 'VMAKITEC'],
    liveUrl: 'https://yaskitchen.com/',
    liveLabel: 'Visit yaskitchen.com',
    imageUrl: '/projects/yaskitchen.png',
    visualType: 'yas-kitchen',
    subtitleShort: 'Web Dev · Local SEO',
  },
];

export const VMAKITEC = {
  name: 'VMAKITEC',
  fullName: 'Vmakitec Services and Tech Solutions',
  tagline: 'Build. Automate. Grow. With VMAKITEC.',
  motto: 'We Make IT Easy',
  badge: 'MSME Registered · Chennai, Tamil Nadu',
  website: 'https://www.vmakitec.tech/',
  email: 'vmakitec@gmail.com',
  phones: ['+91 9600244885', '+91 7092768612'],
  summary:
    'VMAKITEC is a technology solutions company in Chennai helping startups, small businesses, enterprises, and organizations build modern digital products—from websites and mobile apps to AI-powered automation and data systems.',
  services: [
    {
      title: 'Web Development',
      price: 'Starting from ₹7,999',
      points: [
        'Responsive & Modern UI/UX',
        'Full-Stack Web Apps (React, Next.js, Laravel)',
        'SEO & Speed Optimization',
      ],
    },
    {
      title: 'Mobile App Development',
      price: 'Starting from ₹10,999',
      points: [
        'Cross-Platform iOS & Android Apps',
        'Custom Native Mobile Features & APIs',
        'Smooth & High-Performance UI',
      ],
    },
    {
      title: 'AI Solutions',
      price: 'Starting from ₹12,999',
      points: [
        'Custom AI Chatbots & Intelligent Assistants',
        'LLM & OpenAI API Integration',
        'Workflow & Business Automation',
      ],
    },
    {
      title: 'Data Analytics',
      price: 'Starting from ₹12,999',
      points: [
        'Interactive BI Dashboards & Visualizations',
        'Data Cleaning, ETL & Processing',
        'Automated Business Reports',
      ],
    },
    {
      title: 'UI/UX Design',
      price: 'Starting from ₹3,999',
      points: [
        'High-Fidelity Wireframes & Prototypes',
        'User Experience & Journey Optimization',
        'Mobile-First Design Systems',
      ],
    },
    {
      title: 'Digital Transformation',
      price: 'Starting from ₹14,999',
      points: [
        'Business Process Automation',
        'Cloud Infrastructure & Migration Guidance',
        'Legacy System Modernization',
      ],
    },
  ],
  advantages: [
    {
      title: 'Custom Solutions',
      desc: 'Technology designed around your actual business requirements, not off-the-shelf templates.',
    },
    {
      title: 'Modern Technology',
      desc: 'Modern frameworks, robust tools, and secure architectures selected for your project.',
    },
    {
      title: 'Scalable Development',
      desc: 'Systems engineered to support your future business growth without rewrites.',
    },
    {
      title: 'Business-Focused',
      desc: 'Focused on solving core business problems and driving measurable ROI.',
    },
    {
      title: 'Transparent Communication',
      desc: 'Clear, honest updates across planning, development, and deployment.',
    },
    {
      title: 'Affordable Solutions',
      desc: 'Practical, high-impact pricing built for startups, SMBs, and growing teams.',
    },
  ],
  process: [
    { step: '01', title: 'Planning & Strategy', desc: 'Understanding your business goals and defining the roadmap.' },
    { step: '02', title: 'UI/UX Design', desc: 'Crafting intuitive and engaging user experiences.' },
    { step: '03', title: 'Development', desc: 'Building robust, secure, and scalable solutions.' },
    { step: '04', title: 'Launch & Support', desc: 'Deploying smoothly and ensuring continuous performance.' },
  ],
};

export const EXPERIENCE = [
  {
    role: 'Co-Founder & Technology Developer',
    org: 'Vmakitec Services and Tech Solutions (MSME Registered)',
    period: 'Jan 2026 – Present',
    link: 'https://www.vmakitec.tech/',
    bullets: [
      'Built client websites, mobile apps, and landing pages by co-founding a startup and handling planning to deployment.',
      'Launched yaskitchen.com, with pricing and WhatsApp booking, by developing and hosting it independently.',
      'Managed social media for 2 brands by creating posters and local SEO-optimised Google Business Profiles.',
    ],
  },
  {
    role: 'Virtual Intern',
    org: 'AdroIT Technologies Innovative Solutions, Chennai',
    period: 'Dec 2025 – Feb 2026',
    bullets: [
      'Delivered core project-tracking features in a 3-month internship by designing and implementing them.',
    ],
  },
];

export const SKILLS = [
  {
    group: 'Languages & Databases',
    items: ['Python', 'SQL', 'PostgreSQL', 'JavaScript', 'HTML', 'CSS', 'MongoDB', 'SQLite'],
  },
  {
    group: 'Data Analysis',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Data Cleaning', 'Data Transformation', 'Feature Engineering', 'EDA'],
  },
  {
    group: 'BI & Reporting',
    items: ['Power BI', 'MS Excel', 'Dashboard Development', 'Data Visualization', 'KPI Reporting'],
  },
  {
    group: 'Machine Learning',
    items: ['scikit-learn', 'Logistic Regression', 'TF-IDF', 'Generative AI for Computer Vision', 'Agentic AI Foundations'],
  },
  {
    group: 'Web & App Development',
    items: ['Node.js', 'Express', 'FastAPI', 'Socket.IO', 'Flutter', 'Firebase', 'Website Development & Hosting', 'Firebase Cloud Messaging', 'Wear OS'],
  },
  {
    group: 'Digital Marketing & Design',
    items: ['Local SEO', 'Keyword Research', 'Google Business Profile', 'Social Media', 'Canva', 'Google Flow', 'ChatGPT'],
  },
  {
    group: 'Tools',
    items: ['GitHub', 'Leaflet', 'Chart.js'],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Oracle Certified Agentic AI Foundations Associate',
    issuer: 'Oracle University',
    date: 'Jul 2026',
  },
  {
    title: 'NPTEL Generative AI for Computer Vision (Elite + Gold · 92%)',
    issuer: 'IIT Guwahati',
    date: 'Jul – Oct 2026',
  },
  {
    title: 'NPTEL Business Intelligence & Analytics (Elite)',
    issuer: 'IIT Madras',
    date: 'Jan – Apr 2026',
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech, Artificial Intelligence & Data Science',
    school: 'Aalim Muhammed Salegh College of Engineering, Chennai',
    period: '2023 – 2027',
    score: 'CGPA: 8.28 / 10',
  },
  {
    degree: '12th (2023) and 10th (2021)',
    school: 'Sri Sushwani Matha Jain Vidyalaya Sr. Sec. School',
    period: '2021 – 2023',
    score: 'Completed',
  },
];
