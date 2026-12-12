import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Lang = 'en' | 'sw'
export type Theme = 'dark' | 'light'

type DeepString<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly (infer U)[]
        ? DeepString<U>[]
        : T extends object
          ? { [K in keyof T]: DeepString<T[K]> }
          : T
export type Dict = DeepString<typeof en>

export const en = {
  skip: 'Skip to content',
  nav: { home: 'Home', about: 'About', skills: 'Skills', projects: 'Projects', experience: 'Experience', services: 'Services', contact: 'Contact', terminal: 'Terminal', resume: 'Resume', letsTalk: "Let's Talk", menuOpen: 'Open menu', menuClose: 'Close menu', primary: 'Primary navigation', mobile: 'Mobile navigation' },
  hero: {
    availability: 'Available for international projects',
    headline: ['I BUILD DIGITAL EXPERIENCES', 'THAT MOVE IDEAS FORWARD.'],
    subheading: "I'm Lincoln Richard, a software and web developer focused on creating modern digital experiences, practical applications, and intelligent technology solutions.",
    explore: 'Explore My Work',
    letsWork: "Let's Work Together",
    locationShort: 'Tanzania / Working Worldwide',
    title: 'Software & Web Developer',
    scroll: 'Scroll',
    creative: 'Creative Developer',
    based: 'Based in Tanzania',
  },
  about: {
    label: 'Journey & Philosophy',
    headline: ['CURIOUS BY NATURE.', 'BUILDER BY CHOICE.'],
    p1: "I'm a developer driven by curiosity and the desire to turn ideas into practical digital experiences. My interests include software engineering, web development, artificial intelligence, and emerging technologies.",
    p2: 'I enjoy exploring new technologies, solving problems, and building products that make everyday tasks easier.',
    portrait: 'Portrait placeholder',
    location: 'Dar es Salaam, Tanzania',
    locationNote: 'Working with clients worldwide',
    highlights: [
      { label: 'Focus', value: 'Web, software, and intelligent digital products' },
      { label: 'Approach', value: 'Curious, practical, and detail-minded' },
      { label: 'Based in', value: 'Dar es Salaam, Tanzania' },
      { label: 'Working with', value: 'Clients and collaborators worldwide' },
    ],
    interestsLabel: 'Areas of interest',
    interests: ['Software Engineering', 'Web Development', 'Artificial Intelligence', 'Emerging Technologies'],
  },
  status: { 'Live': 'Live', 'In Development': 'In Development', 'Prototype': 'Prototype', 'Concept': 'Concept' } as Record<string,string>,
  projects: {
    label: 'Selected Work',
    headlineA: 'Selected work.',
    headlineB: 'Experiments. Ideas.',
    intro: 'A mix of platform ideas, practical applications, and experiments exploring what thoughtful technology can do.',
    viewDetails: 'View details',
    linksOnRequest: 'Links available on request',
    note: 'Project statuses are shown honestly. Some projects are live, while others are prototypes, concepts, or in development as I continue building and refining them.',
    details: 'Project details',
    close: 'Close',
    focusAreas: 'Focus areas',
    problem: 'Problem',
    solution: 'Solution',
    outcome: 'Outcome',
    viewLive: 'View Live',
    sourceCode: 'Source Code',
    statusNote: 'This project is currently {status}. Public links will be added when available.',
    filterAll: 'All',
    filtersLabel: 'Filter projects',
    items: {
      teacherswap: { tagline: 'Connecting educators, professionally.', description: 'A digital platform designed to connect teachers and facilitate professional interaction and communication.', longDescription: 'TeacherSwap is a platform concept built around a simple idea: make it easier for teachers to connect, communicate, and support each other professionally. The project explores how thoughtful digital tools can bring educators together in a more useful, accessible way.', category: 'Platform' },
      orbit: { tagline: 'Your daily progress, in one place.', description: 'A personal productivity application focused on habits, daily progress, projects, and financial awareness.', longDescription: 'Orbit is a personal productivity application idea centered on everyday momentum. It brings habits, daily progress, projects, and financial awareness into one focused space, helping turn small actions into consistent progress.', category: 'Productivity App' },
      aria: { tagline: 'A personal AI, closer to home.', description: 'An experimental personal AI assistant exploring local AI models, voice interaction, and offline functionality.', longDescription: 'Aria is an experimental personal AI assistant project exploring what a more private, local-first assistant could feel like. It focuses on local AI models, voice interaction, and offline functionality — practical intelligence without always depending on the cloud.', category: 'AI Experiment' },
      quantara: { tagline: 'Research-driven trading intelligence.', description: 'A personal AI-assisted trading research project focused on market analysis, research workflows, and risk management.', longDescription: 'Quantara / Axion is a personal research project exploring how AI can support trading workflows. The focus is on market analysis, structured research, and risk management — using technology to bring more clarity and discipline to decision-making.', category: 'AI Research' },
      'david-fabrics': { tagline: 'Fabric and fashion, beautifully presented.', description: 'An e-commerce website project for a fabrics and fashion business.', longDescription: 'David Fabrics is an e-commerce website project for a fabrics and fashion business. The goal is to give the brand a clean, trustworthy online presence that showcases products clearly and makes it easier for customers to browse and connect.', category: 'E-commerce' },
      skilltrack: { tagline: 'Learn. Track. Keep going.', description: 'An offline-friendly learning and skill-tracking application.', longDescription: 'SkillTrack is an offline-friendly learning and skill-tracking application designed to make personal growth easier to follow. It focuses on keeping learning goals visible, tracking progress, and staying useful even without a constant internet connection.', category: 'Learning App' },
    } as Record<string, { tagline: string; description: string; longDescription: string; category: string }>,
    status: { Live: 'Live', 'In Development': 'In Development', Prototype: 'Prototype', Concept: 'Concept' } as Record<string, string>,
  },
  services: {
    label: 'Services',
    headlineA: 'What I can',
    headlineB: 'build for you.',
    intro: 'From polished business websites to custom digital products, I help individuals and businesses turn ideas into reliable, well-crafted online experiences.',
    requestQuote: 'Request a quote',
    quoteNote: 'Pricing is shared after understanding your project scope.',
    items: {
      'website-development': { title: 'Website Development', description: 'Modern, responsive websites built to represent your brand clearly and professionally.' },
      'software-development': { title: 'Software Development', description: 'Custom software and web applications designed around real workflows and practical needs.' },
      'poster-design': { title: 'Poster Design', description: 'Bold, clear poster designs for promotions, events, and visual communication.' },
      'business-card-design': { title: 'Business Card Design', description: 'Professional business card designs that make a strong and memorable first impression.' },
      'graphic-uiux': { title: 'Graphic Design & UI/UX', description: 'Thoughtful visual and interface design that balances aesthetics with usability.' },
      'ai-solutions': { title: 'AI Tools & Solutions', description: 'Smart AI-powered features and tools that bring useful automation into digital products.' },
    } as Record<string, { title: string; description: string }>,
  },
  tech: {
    label: 'Tech Stack',
    headlineA: 'Tools I use',
    headlineB: 'to build.',
    intro: "A growing set of technologies I use to build, learn, and experiment. I'm always exploring new tools and sharpening my craft.",
    note: '* This list grows as I learn and build.',
    filterAll: 'All',
    groups: { frontend: 'Frontend Development', backend: 'Backend Development', languages: 'Programming Languages', ai: 'AI & Machine Learning', tools: 'Tools & Platforms' },
  },
  process: {
    label: 'Process',
    headlineA: 'From idea',
    headlineB: 'to reality.',
    intro: 'A clear, collaborative process that keeps projects focused, thoughtful, and moving forward.',
    step: 'Step',
    steps: [
      { title: 'Discover', description: "Understand the client's problem, goals, and the people the product is for." },
      { title: 'Strategize', description: 'Plan the structure, design direction, and technical approach before building.' },
      { title: 'Develop', description: 'Build, test, and refine the product with care and attention to detail.' },
      { title: 'Deliver', description: 'Launch the product and provide agreed support to keep things running smoothly.' },
    ],
  },
  contact: {
    label: 'Contact',
    headlineA: 'HAVE AN IDEA?',
    headlineB: "LET'S BUILD IT.",
    intro: "Have a project in mind? I'm interested in working with ambitious people and businesses to create meaningful digital experiences.",
    email: 'Email',
    whatsapp: 'WhatsApp',
    location: 'Location',
    addEmail: 'Add your email in site config',
    addWhatsApp: 'Add your WhatsApp link in site config',
    chatWhatsApp: 'Chat on WhatsApp',
    locationNote: "Based in Dar es Salaam, Tanzania — available for remote work worldwide.",
    elsewhere: 'Elsewhere',
    addLinkedIn: 'LinkedIn link can be added in config.',
    formTitle: 'Start a conversation',
    formSubtitle: 'Tell me about your idea or project.',
    name: 'Your name',
    yourEmail: 'Your email',
    subject: 'Subject',
    projectType: 'Project type',
    budget: 'Budget (optional)',
    message: 'Message',
    namePlaceholder: 'John Doe',
    emailPlaceholder: 'john@example.com',
    subjectPlaceholder: 'Website project, collaboration, etc.',
    budgetPlaceholder: 'e.g. $300 - $1000',
    messagePlaceholder: "Tell me what you're building, what you need, and any timeline or goals...",
    send: 'Send Message',
    sending: 'Preparing...',
    copyEmail: 'Copy email',
    copied: 'Copied!',
    sendingHintConfigured: 'This will open your email client with your message.',
    sendingHintUnconfigured: 'Your message will be copied so you can paste it into any email or chat app.',
    copiedToClipboard: 'Your message is copied to the clipboard. Paste it into an email or chat app to send it.',
    validation: {
      name: 'Please enter your name.',
      email: 'Please enter your email address.',
      emailInvalid: 'Please enter a valid email address.',
      subject: 'Please add a subject.',
      message: 'Please tell me a bit about your project or idea.',
      messageShort: 'Please add a few more details (at least 20 characters).',
      fix: 'Please fix the highlighted fields and try again.',
    },
    success: "Your email client should open with the message ready to send. If it doesn't, you can email me directly.",
    notConfigured: 'Direct sending is not available right now. Copy the message below and send it with your email or chat app.',
    copyMessage: 'Copy message',
  },
  terminal: {
    label: 'Developer Terminal',
    headlineA: 'Explore through',
    headlineB: 'the command line.',
    intro: 'An interactive terminal with real answers about my work. Type a command or use the shortcuts below.',
    placeholder: 'Type a command...',
    run: 'Run command',
    welcome: 'Welcome to Lincoln Richard portfolio terminal. Type "help" to see available commands.',
    notFound: 'Command not recognized. Type "help" to see available commands.',
    empty: 'Type a command. Try "help".',
    helpTitle: 'Available commands:',
  },
  resume: {
    label: 'Resume & CV',
    headlineA: 'My journey,',
    headlineB: 'in progress.',
    intro: 'A transparent snapshot of where I am now — learning, building, and growing. No inflated titles, just real progress.',
    download: 'Download resume (PDF)',
    preview: 'Open CV preview',
    education: 'Education',
    experience: 'Experience',
    certifications: 'Certifications',
    empty: 'Details will be added here as they are confirmed. For now, my projects and skills show the most accurate picture of my work.',
    note: 'Only real and confirmed information is shown here.',
  },
  testimonials: {
    label: 'Testimonials',
    headlineA: 'Real words from',
    headlineB: 'real people.',
    intro: 'Genuine feedback will appear here once it is available.',
    emptyTitle: 'Testimonials coming soon',
    emptyBody: 'I only show genuine, verified feedback. As I work with more clients and collaborators, their words will appear here.',
  },
  footer: {
    tagline: 'Building the future, one project at a time.',
    nav: 'Navigation',
    details: 'Details',
    basedIn: 'Dar es Salaam, Tanzania',
    worldwide: 'Working worldwide',
    startProject: 'Start a project',
    backToTop: 'Back to top',
    copyright: `© ${new Date().getFullYear()} Lincoln Richard. All rights reserved.`,
  },
  controls: { theme: 'Theme', themeToLight: 'Switch to light mode', themeToDark: 'Switch to dark mode', language: 'Language', english: 'English', swahili: 'Kiswahili' },
} as const

export const sw: Dict = {
  skip: 'Ruka kwenda kwenye maudhui',
  nav: { home: 'Mwanzo', about: 'Kuhusu', skills: 'Ujuzi', projects: 'Miradi', experience: 'Uzoefu', services: 'Huduma', contact: 'Mawasiliano', terminal: 'Terminal', resume: 'Wasifu', letsTalk: 'Tuzungumze', menuOpen: 'Fungua menyu', menuClose: 'Funga menyu', primary: 'Uelekezaji mkuu', mobile: 'Uelekezaji wa simu' },
  hero: {
    availability: 'Napatikana kwa miradi ya kimataifa',
    headline: ['NAUNDA UZOEFU WA KIDIJITALI', 'UNAOSOGEZA MAWAZO.'],
    subheading: "Mimi ni Lincoln Richard, msanidi programu na tovuti anayelenga kuunda uzoefu wa kisasa wa kidijitali, programu zinazotumika, na suluhisho za teknolojia za akili.",
    explore: 'Tazama Kazi Zangu',
    letsWork: 'Tufanye Kazi Pamoja',
    locationShort: 'Tanzania / Nafanya Kazi Ulimwenguni',
    title: 'Msanidi Programu na Tovuti',
    scroll: 'Sogeza',
    creative: 'Msanidi Mbunifu',
    based: 'Niko Tanzania',
  },
  about: {
    label: 'Safari na Falsafa',
    headline: ['MDADISI KWA ASILI.', 'MUJENZI KWA HIARI.'],
    p1: 'Mimi ni msanidi programu anayeendeshwa na udadisi na hamu ya kubadilisha mawazo kuwa uzoefu wa kidijitali unaotumika. Maslahi yangu ni pamoja na uhandisi wa programu, utengenezaji wa tovuti, akili bandia, na teknolojia zinazoibuka.',
    p2: 'Nafurahia kuchunguza teknolojia mpya, kutatua matatizo, na kujenga bidhaa zinazorahisisha majukumu ya kila siku.',
    portrait: 'Nafasi ya picha',
    location: 'Dar es Salaam, Tanzania',
    locationNote: 'Nafanya kazi na wateja duniani kote',
    highlights: [
      { label: 'Mwelekeo', value: 'Tovuti, programu, na bidhaa za kidijitali zenye akili' },
      { label: 'Mtazamo', value: 'Mdadisi, wa vitendo, na makini kwa undani' },
      { label: 'Ninapotoka', value: 'Dar es Salaam, Tanzania' },
      { label: 'Ninafanya kazi na', value: 'Wateja na washirika duniani kote' },
    ],
    interestsLabel: 'Maeneo ninayovutiwa nayo',
    interests: ['Uhandisi wa Programu', 'Utengenezaji wa Tovuti', 'Akili Bandia', 'Teknolojia Zinazoibuka'],
  },
  status: { 'Live': 'Moja kwa Moja', 'In Development': 'Inaendelezwa', 'Prototype': 'Mfano wa Awali', 'Concept': 'Dhana' } as Record<string,string>,
  projects: {
    label: 'Kazi Zilizochaguliwa',
    headlineA: 'Kazi zilizochaguliwa.',
    headlineB: 'Majaribio. Mawazo.',
    intro: 'Mchanganyiko wa mawazo ya majukwaa, programu zinazotumika, na majaribio yanayochunguza jinsi teknolojia yenye kufikiri vizuri inaweza kusaidia.',
    viewDetails: 'Ona maelezo',
    linksOnRequest: 'Viungo vinapatikana ukihitaji',
    note: 'Hali za miradi zinaonyeshwa kwa uaminifu. Baadhi ya miradi iko hewani, wakati mingine ni mifano ya awali, dhana, au bado inaendelezwa ninapoendelea kuijenga na kuiboresha.',
    details: 'Maelezo ya mradi',
    close: 'Funga',
    focusAreas: 'Maeneo ya mkazo',
    problem: 'Tatizo',
    solution: 'Suluhisho',
    outcome: 'Matokeo',
    viewLive: 'Tazama Moja kwa Moja',
    sourceCode: 'Msimbo Chanzo',
    statusNote: 'Mradi huu kwa sasa uko katika hatua ya {status}. Viungo vya umma vitaongezwa vitakapopatikana.',
    filterAll: 'Zote',
    filtersLabel: 'Chuja miradi',
    items: {
      teacherswap: { tagline: 'Kuwaunganisha walimu, kwa njia ya kitaaluma.', description: 'Jukwaa la kidijitali lililoundwa kuwaunganisha walimu na kuwezesha mawasiliano na ushirikiano wa kitaaluma.', longDescription: 'TeacherSwap ni wazo la jukwaa lililojengwa juu ya dhana rahisi: kurahisisha kwa walimu kuungana, kuwasiliana, na kusaidiana kitaaluma. Mradi huu unachunguza jinsi zana za kidijitali zilizofikiriwa vizuri zinavyoweza kuwaleta walimu pamoja kwa njia yenye manufaa na inayofikika.', category: 'Jukwaa' },
      orbit: { tagline: 'Maendeleo yako ya kila siku, sehemu moja.', description: 'Programu ya uzalishaji binafsi inayolenga tabia, maendeleo ya kila siku, miradi, na uelewa wa kifedha.', longDescription: 'Orbit ni wazo la programu ya uzalishaji binafsi linalolenga mwendelezo wa kila siku. Inaunganisha tabia, maendeleo ya kila siku, miradi, na uelewa wa kifedha katika sehemu moja iliyolengwa, ikisaidia vitendo vidogo kuleta maendeleo thabiti.', category: 'Programu ya Uzalishaji' },
      aria: { tagline: 'Msaidizi wa AI wa kibinafsi, karibu zaidi nawe.', description: 'Jaribio la msaidizi wa AI wa kibinafsi linalochunguza modeli za AI za ndani, mwingiliano wa sauti, na utendaji bila mtandao.', longDescription: 'Aria ni mradi wa majaribio wa msaidizi wa AI wa kibinafsi unaochunguza jinsi msaidizi wa karibu zaidi na wa faragha unavyoweza kuhisiwa. Unalenga modeli za AI za ndani, mwingiliano wa sauti, na utendaji bila mtandao — akili inayotumika bila kutegemea wingu kila wakati.', category: 'Jaribio la AI' },
      quantara: { tagline: 'Akili ya biashara inayotegemea utafiti.', description: 'Mradi binafsi wa utafiti wa biashara unaosaidiwa na AI unaolenga uchambuzi wa soko, mtiririko wa utafiti, na usimamizi wa hatari.', longDescription: 'Quantara / Axion ni mradi binafsi wa utafiti unaochunguza jinsi AI inaweza kusaidia mtiririko wa kazi wa biashara. Mkazo uko kwenye uchambuzi wa soko, utafiti ulio na mpangilio, na usimamizi wa hatari — kutumia teknolojia kuleta uwazi na nidhamu zaidi katika maamuzi.', category: 'Utafiti wa AI' },
      'david-fabrics': { tagline: 'Vitambaa na mitindo, vikiwasilishwa kwa uzuri.', description: 'Mradi wa tovuti ya e-commerce kwa biashara ya vitambaa na mitindo.', longDescription: 'David Fabrics ni mradi wa tovuti ya e-commerce kwa biashara ya vitambaa na mitindo. Lengo ni kuipa chapa uwepo safi na wa kuaminika mtandaoni unaoonyesha bidhaa kwa uwazi na kurahisisha wateja kuvinjari na kuwasiliana.', category: 'E-commerce' },
      skilltrack: { tagline: 'Jifunze. Fuatilia. Endelea.', description: 'Programu ya kujifunza na kufuatilia ujuzi inayofaa hata bila mtandao.', longDescription: 'SkillTrack ni programu ya kujifunza na kufuatilia ujuzi inayofaa hata bila mtandao, iliyoundwa kurahisisha kufuatilia ukuaji wa kibinafsi. Inalenga kuweka malengo ya kujifunza yaonekane, kufuatilia maendeleo, na kubaki yenye manufaa hata bila muunganisho wa mara kwa mara wa intaneti.', category: 'Programu ya Kujifunza' },
    },
    status: { Live: 'Iko Hewani', 'In Development': 'Inaendelezwa', Prototype: 'Mfano wa Awali', Concept: 'Dhana' },
  },
  services: {
    label: 'Huduma',
    headlineA: 'Ninachoweza',
    headlineB: 'kukujengea.',
    intro: 'Kutoka tovuti za biashara zilizokamilika hadi bidhaa maalum za kidijitali, nawasaidia watu binafsi na biashara kubadilisha mawazo kuwa uzoefu wa mtandaoni unaoaminika na uliotengenezwa kwa ubora.',
    requestQuote: 'Omba bei',
    quoteNote: 'Bei hutolewa baada ya kuelewa ukubwa wa mradi wako.',
    items: {
      'website-development': { title: 'Utengenezaji wa Tovuti', description: 'Tovuti za kisasa na zinazojibika vizuri zinazoiwakilisha chapa yako kwa uwazi na kitaaluma.' },
      'software-development': { title: 'Utengenezaji wa Programu', description: 'Programu na programu za wavuti zilizoundwa kulingana na mahitaji halisi ya kazi.' },
      'poster-design': { title: 'Ubunifu wa Posta', description: 'Miundo ya posta iliyo wazi na yenye mvuto kwa matangazo, matukio, na mawasiliano ya kuona.' },
      'business-card-design': { title: 'Ubunifu wa Kadi za Biashara', description: 'Miundo ya kitaaluma ya kadi za biashara inayotoa mwonekano mzuri wa kwanza.' },
      'graphic-uiux': { title: 'Ubunifu wa Graphic & UI/UX', description: 'Ubunifu wa kuona na miingiliano unaounganisha uzuri na urahisi wa matumizi.' },
      'ai-solutions': { title: 'Zana na Suluhisho za AI', description: 'Vipengele vya AI vyenye manufaa vinavyoleta otomatiki na akili ndani ya bidhaa za kidijitali.' },
    },
  },
  tech: {
    label: 'Teknolojia',
    headlineA: 'Zana ninazotumia',
    headlineB: 'kujenga.',
    intro: 'Seti inayokua ya teknolojia ninazotumia kujenga, kujifunza, na kufanya majaribio. Daima nachunguza zana mpya na kuboresha ujuzi wangu.',
    note: '* Orodha hii hukua ninapojifunza na kujenga.',
    filterAll: 'Zote',
    groups: { frontend: 'Utengenezaji wa Frontend', backend: 'Utengenezaji wa Backend', languages: 'Lugha za Programu', ai: 'AI na Machine Learning', tools: 'Zana na Majukwaa' },
  },
  process: {
    label: 'Mchakato',
    headlineA: 'Kutoka wazo',
    headlineB: 'hadi ukweli.',
    intro: 'Mchakato wazi na wa ushirikiano unaosaidia miradi kubaki imelenga, yenye kufikiriwa vizuri, na kuendelea mbele.',
    step: 'Hatua',
    steps: [
      { title: 'Gundua', description: 'Kuelewa tatizo la mteja, malengo, na watu ambao bidhaa inalengwa kuwasaidia.' },
      { title: 'Panga', description: 'Kupanga muundo, mwelekeo wa ubunifu, na njia ya kiufundi kabla ya kujenga.' },
      { title: 'Jenga', description: 'Kujenga, kupima, na kuboresha bidhaa kwa umakini na uangalifu wa undani.' },
      { title: 'Wasilisha', description: 'Kuzindua bidhaa na kutoa msaada uliokubaliwa ili mambo yaendelee vizuri.' },
    ],
  },
  contact: {
    label: 'Mawasiliano',
    headlineA: 'UNA WAZO?',
    headlineB: 'TUJENGE PAMOJA.',
    intro: 'Una mradi akilini? Ninapenda kufanya kazi na watu na biashara wenye malengo makubwa kuunda uzoefu wa kidijitali wenye maana.',
    email: 'Barua pepe',
    whatsapp: 'WhatsApp',
    location: 'Mahali',
    addEmail: 'Ongeza barua pepe yako kwenye mipangilio',
    addWhatsApp: 'Ongeza kiungo chako cha WhatsApp kwenye mipangilio',
    chatWhatsApp: 'Tuma ujumbe WhatsApp',
    locationNote: 'Niko Dar es Salaam, Tanzania — napatikana kwa kazi za mbali duniani kote.',
    elsewhere: 'Kwingineko',
    addLinkedIn: 'Kiungo cha LinkedIn kinaweza kuongezwa kwenye mipangilio.',
    formTitle: 'Anza mazungumzo',
    formSubtitle: 'Niambie kuhusu wazo au mradi wako.',
    name: 'Jina lako',
    yourEmail: 'Barua pepe yako',
    subject: 'Mada',
    projectType: 'Aina ya mradi',
    budget: 'Bajeti (hiari)',
    message: 'Ujumbe',
    namePlaceholder: 'Jina lako',
    emailPlaceholder: 'jina@mfano.com',
    subjectPlaceholder: 'Mradi wa tovuti, ushirikiano, n.k.',
    budgetPlaceholder: 'mf. $300 - $1000',
    messagePlaceholder: 'Niambie unachojenga, unachohitaji, na muda au malengo yako...',
    send: 'Tuma Ujumbe',
    sending: 'Inaandaa...',
    copyEmail: 'Nakili barua pepe',
    copied: 'Imenakiliwa!',
    sendingHintConfigured: 'Hii itafungua programu yako ya barua pepe ikiwa na ujumbe tayari.',
    sendingHintUnconfigured: 'Ujumbe wako utanakiliwa ili uweze kuubandika kwenye barua pepe au programu yoyote ya mazungumzo.',
    copiedToClipboard: 'Ujumbe wako umenakiliwa. Ubandike kwenye barua pepe au programu ya mazungumzo ili kuutuma.',
    validation: {
      name: 'Tafadhali weka jina lako.',
      email: 'Tafadhali weka anwani yako ya barua pepe.',
      emailInvalid: 'Tafadhali weka anwani sahihi ya barua pepe.',
      subject: 'Tafadhali ongeza mada.',
      message: 'Tafadhali niambie kwa ufupi kuhusu mradi au wazo lako.',
      messageShort: 'Tafadhali ongeza maelezo kidogo zaidi (angalau herufi 20).',
      fix: 'Tafadhali rekebisha sehemu zilizoangaziwa kisha ujaribu tena.',
    },
    success: 'Programu yako ya barua pepe inapaswa kufunguka ikiwa na ujumbe tayari kutumwa. Ikiwa haifunguki, unaweza kunitumia barua pepe moja kwa moja.',
    notConfigured: 'Utumaji wa moja kwa moja haupatikani kwa sasa. Nakili ujumbe hapa chini na uutume kwa barua pepe au programu yako ya mazungumzo.',
    copyMessage: 'Nakili ujumbe',
  },
  terminal: {
    label: 'Terminal ya Msanidi',
    headlineA: 'Chunguza kupitia',
    headlineB: 'mstari wa amri.',
    intro: 'Terminal shirikishi yenye majibu halisi kuhusu kazi yangu. Andika amri au tumia njia za mkato hapa chini.',
    placeholder: 'Andika amri...',
    run: 'Tekeleza amri',
    welcome: 'Karibu kwenye terminal ya tovuti ya Lincoln Richard. Andika "help" kuona amri zinazopatikana.',
    notFound: 'Amri haijatambuliwa. Andika "help" kuona amri zinazopatikana.',
    empty: 'Andika amri. Jaribu "help".',
    helpTitle: 'Amri zinazopatikana:',
  },
  resume: {
    label: 'Wasifu na CV',
    headlineA: 'Safari yangu,',
    headlineB: 'inaendelea.',
    intro: 'Picha halisi ya nilipo sasa — kujifunza, kujenga, na kukua. Hakuna vyeo vilivyopulizwa, ni maendeleo halisi tu.',
    download: 'Pakua wasifu (PDF)',
    preview: 'Fungua muhtasari wa CV',
    education: 'Elimu',
    experience: 'Uzoefu',
    certifications: 'Vyeti',
    empty: 'Maelezo yataongezwa hapa yatakapothibitishwa. Kwa sasa, miradi na ujuzi wangu vinaonyesha picha sahihi zaidi ya kazi yangu.',
    note: 'Ni taarifa halisi na zilizothibitishwa pekee zinaonyeshwa hapa.',
  },
  testimonials: {
    label: 'Maoni',
    headlineA: 'Maneno halisi kutoka',
    headlineB: 'kwa watu halisi.',
    intro: 'Maoni halisi yataonekana hapa yatakapopatikana.',
    emptyTitle: 'Maoni yanakuja hivi karibuni',
    emptyBody: 'Ninaonyesha maoni halisi na yaliyothibitishwa pekee. Nitakapofanya kazi na wateja na washirika zaidi, maneno yao yataonekana hapa.',
  },
  footer: {
    tagline: 'Kujenga mustakabali, mradi mmoja baada ya mwingine.',
    nav: 'Uelekezaji',
    details: 'Maelezo',
    basedIn: 'Dar es Salaam, Tanzania',
    worldwide: 'Nafanya kazi duniani kote',
    startProject: 'Anza mradi',
    backToTop: 'Rudi juu',
    copyright: `© ${new Date().getFullYear()} Lincoln Richard. Haki zote zimehifadhiwa.`,
  },
  controls: { theme: 'Mandhari', themeToLight: 'Badili kwenda hali ya mwanga', themeToDark: 'Badili kwenda hali ya giza', language: 'Lugha', english: 'Kiingereza', swahili: 'Kiswahili' },
}

type Ctx = {
  lang: Lang
  setLang: (l: Lang) => void
  t: Dict
  theme: Theme
  setTheme: (t: Theme) => void
  toggleTheme: () => void
}

const I18nContext = createContext<Ctx | null>(null)

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en'
  const stored = window.localStorage.getItem('lr-lang')
  return stored === 'sw' ? 'sw' : 'en'
}
function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark'
  const stored = window.localStorage.getItem('lr-theme')
  if (stored === 'light' || stored === 'dark') return stored
  return 'dark'
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang)
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.lang = lang
    window.localStorage.setItem('lr-lang', lang)
  }, [lang])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    document.documentElement.style.backgroundColor = theme === 'dark' ? '#030817' : '#eef4ff'
    document.body.style.backgroundColor = 'transparent'
    window.localStorage.setItem('lr-theme', theme)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#030817' : '#eef4ff')
  }, [theme])

  const value = useMemo(() => ({
    lang,
    setLang: (l: Lang) => setLangState(l),
    t: (lang === 'sw' ? sw : en) as Dict,
    theme,
    setTheme: (next: Theme) => setTheme(next),
    toggleTheme: () => setTheme((p) => (p === 'dark' ? 'light' : 'dark')),
  }), [lang, theme])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function usePrefs() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('usePrefs must be used within PreferencesProvider')
  return ctx
}
