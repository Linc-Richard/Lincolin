export type ProjectStatus = 'Live' | 'In Development' | 'Prototype' | 'Concept'

export type Project = {
  id: string
  name: string
  tagline: string
  description: string
  longDescription: string
  problem: string
  solution: string
  outcome: string
  status: ProjectStatus
  category: string
  technologies: string[]
  image: string
  imageAlt: string
  liveUrl: string | null
  repoUrl: string | null
  accent: string
}

export type Service = {
  id: string
  number: string
  title: string
  description: string
  icon: 'globe' | 'shopping' | 'layout' | 'pen' | 'code' | 'sparkles' | 'palette'
  price?: string
}

export type TechItem = { name: string; icon: string; note: string; category: 'frontend' | 'backend' | 'languages' | 'ai' | 'tools' }
export type ProcessStep = { number: string; title: string; description: string }
export type TimelineItem = { title: string; place: string; period: string; description: string; kind: 'education' | 'experience' | 'certification' }
export type Testimonial = { name: string; role: string; quote: string; avatar?: string }

export const siteConfig = {
  name: 'Lincoln Richard',
  firstName: 'Lincoln',
  lastName: 'Richard',
  initials: 'LR',
  title: 'Software & Web Developer',
  roles: ['Software Developer', 'Web Developer', 'Creative Technologist', 'Aspiring AI Engineer'],
  location: 'Dar es Salaam, Tanzania',
  locationShort: 'Tanzania / Working Worldwide',
  availability: 'Available for international projects',
  email: '', // Add your email address here (e.g. "hello@lincolnrichard.dev")
  whatsapp: '', // Add your WhatsApp link here (e.g. "https://wa.me/255XXXXXXXXX")
  socials: {
    github: 'https://github.com/lincolnrichard', // Update with your exact GitHub profile URL
    linkedin: '', // Add your LinkedIn profile URL here
  },
  hero: {
    headline: ['I BUILD DIGITAL', 'EXPERIENCES THAT', 'MOVE IDEAS FORWARD.'],
    subheading: "I'm Lincoln Richard, a software and web developer focused on creating modern digital experiences, practical applications, and intelligent technology solutions.",
    primaryCta: { label: 'Explore My Work', href: '#projects' },
    secondaryCta: { label: "Let's Work Together", href: '#contact' },
  },
  about: {
    label: 'About Me',
    headline: ['CURIOUS BY NATURE.', 'BUILDER BY CHOICE.'],
    paragraphs: [
      "I'm a developer driven by curiosity and the desire to turn ideas into practical digital experiences. My interests include software engineering, web development, artificial intelligence, and emerging technologies.",
      'I enjoy exploring new technologies, solving problems, and building products that make everyday tasks easier.',
    ],
    highlights: [
      { label: 'Focus', value: 'Web, software, and intelligent digital products' },
      { label: 'Approach', value: 'Curious, practical, and detail-minded' },
      { label: 'Based in', value: 'Dar es Salaam, Tanzania' },
      { label: 'Working with', value: 'Clients and collaborators worldwide' },
    ],
    interests: ['Software Engineering', 'Web Development', 'Artificial Intelligence', 'Emerging Technologies'],
  },
  projects: [
    { id: 'teacherswap', name: 'TeacherSwap', tagline: 'Connecting educators, professionally.', description: 'A digital platform designed to connect teachers and facilitate professional interaction and communication.', longDescription: 'TeacherSwap is a platform concept built around a simple idea: make it easier for teachers to connect, communicate, and support each other professionally. The project explores how thoughtful digital tools can bring educators together in a more useful, accessible way.', problem: 'Teachers often need a simpler way to connect and communicate professionally.', solution: 'A platform concept focused on clear communication and educator-to-educator connection.', outcome: 'A defined concept and interface direction for a teacher-focused communication platform.', status: 'Concept', category: 'Platform', technologies: ['Web Platform', 'Communication', 'Community'], image: `${import.meta.env.BASE_URL}projects/teacherswap-cover.png`, imageAlt: 'TeacherSwap platform preview showing the landing page interface', liveUrl: null, repoUrl: null, accent: '#23d9f2' },
    { id: 'orbit', name: 'Orbit', tagline: 'Your daily progress, in one place.', description: 'A personal productivity application focused on habits, daily progress, projects, and financial awareness.', longDescription: 'Orbit is a personal productivity application idea centered on everyday momentum. It brings habits, daily progress, projects, and financial awareness into one focused space, helping turn small actions into consistent progress.', problem: 'Personal goals, habits, and projects can become scattered across too many tools.', solution: 'A focused productivity app concept that brings daily progress, habits, and projects into one place.', outcome: 'An in-development product direction for a simple personal momentum system.', status: 'In Development', category: 'Productivity App', technologies: ['Productivity', 'Habits', 'Personal Finance'], image: `${import.meta.env.BASE_URL}projects/orbit.svg`, imageAlt: 'Abstract visual representing the Orbit productivity app', liveUrl: null, repoUrl: null, accent: '#168bff' },
    { id: 'aria', name: 'Aria', tagline: 'A personal AI, closer to home.', description: 'An experimental personal AI assistant exploring local AI models, voice interaction, and offline functionality.', longDescription: 'Aria is an experimental personal AI assistant project exploring what a more private, local-first assistant could feel like. It focuses on local AI models, voice interaction, and offline functionality — practical intelligence without always depending on the cloud.', problem: 'Many AI assistants depend heavily on cloud services and constant connectivity.', solution: 'An experimental local-first assistant exploring voice interaction and offline-capable AI workflows.', outcome: 'A prototype exploration of private, practical AI assistance.', status: 'Prototype', category: 'AI Experiment', technologies: ['Local AI', 'Voice', 'Offline-first'], image: `${import.meta.env.BASE_URL}projects/aria.svg`, imageAlt: 'Abstract visual representing the Aria AI assistant', liveUrl: null, repoUrl: null, accent: '#a275ff' },
    { id: 'quantara', name: 'Quantara / Axion', tagline: 'Research-driven trading intelligence.', description: 'A personal AI-assisted trading research project focused on market analysis, research workflows, and risk management.', longDescription: 'Quantara / Axion is a personal research project exploring how AI can support trading workflows. The focus is on market analysis, structured research, and risk management — using technology to bring more clarity and discipline to decision-making.', problem: 'Trading research can be unstructured and difficult to review consistently.', solution: 'An AI-assisted research workflow concept for analysis, documentation, and risk awareness.', outcome: 'An ongoing research project exploring disciplined, technology-supported decision workflows.', status: 'In Development', category: 'AI Research', technologies: ['Market Analysis', 'AI Workflows', 'Risk Management'], image: `${import.meta.env.BASE_URL}projects/quantara.svg`, imageAlt: 'Abstract visual representing the Quantara / Axion research project', liveUrl: null, repoUrl: null, accent: '#4ca9ff' },
    { id: 'david-fabrics', name: 'David Fabrics', tagline: 'Fabric and fashion, beautifully presented.', description: 'An e-commerce website project for a fabrics and fashion business.', longDescription: 'David Fabrics is an e-commerce website project for a fabrics and fashion business. The goal is to give the brand a clean, trustworthy online presence that showcases products clearly and makes it easier for customers to browse and connect.', problem: 'A fabrics business needs a clear online presence to showcase products and build trust.', solution: 'An e-commerce website direction focused on product presentation and simple customer contact.', outcome: 'An in-development web presence concept for a fashion/fabrics brand.', status: 'In Development', category: 'E-commerce', technologies: ['E-commerce', 'Web Design', 'Brand Presence'], image: `${import.meta.env.BASE_URL}projects/david-fabrics.svg`, imageAlt: 'Abstract visual representing the David Fabrics e-commerce project', liveUrl: null, repoUrl: null, accent: '#9955ff' },
    { id: 'skilltrack', name: 'SkillTrack', tagline: 'Learn. Track. Keep going.', description: 'An offline-friendly learning and skill-tracking application.', longDescription: 'SkillTrack is an offline-friendly learning and skill-tracking application designed to make personal growth easier to follow. It focuses on keeping learning goals visible, tracking progress, and staying useful even without a constant internet connection.', problem: 'Learning goals are easy to lose track of without a simple system.', solution: 'An offline-friendly app concept for tracking skills, goals, and progress.', outcome: 'A concept for a practical learning companion focused on consistency.', status: 'Concept', category: 'Learning App', technologies: ['Offline-first', 'Learning', 'Progress Tracking'], image: `${import.meta.env.BASE_URL}projects/skilltrack.svg`, imageAlt: 'Abstract visual representing the SkillTrack learning app', liveUrl: null, repoUrl: null, accent: '#23d9f2' },
  ] satisfies Project[],
  services: [
    { id: 'website-development', number: '01', title: 'Website Development', description: 'Modern, responsive websites built to represent your brand clearly and professionally.', icon: 'globe' },
    { id: 'software-development', number: '02', title: 'Software Development', description: 'Custom software and web applications designed around real workflows and practical needs.', icon: 'code' },
    { id: 'poster-design', number: '03', title: 'Poster Design', description: 'Bold, clear poster designs for promotions, events, and visual communication.', icon: 'palette' },
    { id: 'business-card-design', number: '04', title: 'Business Card Design', description: 'Professional business card designs that make a strong and memorable first impression.', icon: 'pen' },
    { id: 'graphic-uiux', number: '05', title: 'Graphic Design & UI/UX', description: 'Thoughtful visual and interface design that balances aesthetics with usability.', icon: 'layout' },
    { id: 'ai-solutions', number: '06', title: 'AI Tools & Solutions', description: 'Smart AI-powered features and tools that bring useful automation into digital products.', icon: 'sparkles' },
  ] satisfies Service[],
  techStack: [
    { name: 'HTML', icon: 'html5', note: 'Semantic web structure', category: 'frontend' },
    { name: 'CSS', icon: 'css3', note: 'Responsive styling and layout', category: 'frontend' },
    { name: 'JavaScript', icon: 'javascript', note: 'Interactive web experiences', category: 'languages' },
    { name: 'React', icon: 'react', note: 'Component-based UI development', category: 'frontend' },
    { name: 'Node.js', icon: 'nodejs', note: 'Backend JavaScript runtime', category: 'backend' },
    { name: 'Python', icon: 'python', note: 'Scripting, automation, and AI exploration', category: 'languages' },
    { name: 'FastAPI', icon: 'fastapi', note: 'Python API development', category: 'backend' },
    { name: 'Git', icon: 'git', note: 'Version control', category: 'tools' },
    { name: 'GitHub', icon: 'github', note: 'Code hosting and collaboration', category: 'tools' },
    { name: 'Supabase', icon: 'supabase', note: 'Backend and data services', category: 'backend' },
    { name: 'Artificial Intelligence', icon: 'ai', note: 'Exploring intelligent systems', category: 'ai' },
    { name: 'Machine Learning', icon: 'ml', note: 'Learning and experimentation', category: 'ai' },
  ] satisfies TechItem[],
  process: [
    { number: '01', title: 'Discover', description: "Understand the client's problem, goals, and the people the product is for." },
    { number: '02', title: 'Strategize', description: 'Plan the structure, design direction, and technical approach before building.' },
    { number: '03', title: 'Develop', description: 'Build, test, and refine the product with care and attention to detail.' },
    { number: '04', title: 'Deliver', description: 'Launch the product and provide agreed support to keep things running smoothly.' },
  ] satisfies ProcessStep[],
  timeline: [] as TimelineItem[],
  testimonials: [] as Testimonial[],
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
  contact: {
    headline: ["HAVE AN IDEA?", "LET'S BUILD IT."],
    subheading: "Have a project in mind? I'm interested in working with ambitious people and businesses to create meaningful digital experiences.",
    note: "Based in Dar es Salaam, Tanzania — available for remote work worldwide.",
  },
  footer: { tagline: 'Building the future, one project at a time.', copyright: `Ac ${new Date().getFullYear()} Lincoln Richard. All rights reserved.` },
  nav: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ],
} as const

export type SiteConfig = typeof siteConfig
