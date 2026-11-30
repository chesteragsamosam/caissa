export const profile = {
  name: 'Chester Agsamosam',
  shortName: 'CA',
  role: 'AI Agentic Engineer',
  title: 'AI Agentic Engineer',
  location: 'Lipa City, Batangas, Philippines',
  birthDate: 'April 2, 1997',
  nationality: 'Filipino',
  gender: 'Male',
  maritalStatus: 'Single',
  height: '152 centimeters (5\'1")',
  weight: '52 kilograms (114.64 pounds)',
  eyeColor: 'Black',
  hairColor: 'Black',
  skinColor: 'Brown',
  ethnicity: 'Filipino',
  snapshot: [
    { label: 'In production engineering', value: '9 years' },
    { label: 'On a major Philippine e-wallet', value: '5 years' },
    { label: 'Live AI demos to try here', value: '4' },
    { label: 'Remote clients, any time zone', value: 'Worldwide' },
  ],
  headline:
    'I build AI-powered websites and assistants for local businesses, online stores, startups, and agencies. They answer customers, take bookings, qualify leads, and connect to the tools you already use.',
  photo: {
    src: 'portrait.jpg',
    alt: 'Black-and-white portrait of Chester Agsamosam',
  },
  coverLetter: {
    greeting: 'Dear Hiring Manager,',
    closing: 'Respectfully,',
    paragraphs: [
    `I’m an AI agentic engineer with 9 years of experience building and maintaining production web applications. I design and ship AI agents that do real work: they read data, call APIs, run multi-step workflows inside guardrails, and hand off to a person when they should.`,
    'Most of my engineering now runs through AI agents. I plan the work, break it into checked steps, have agents draft and review the code, and verify every change against the real product before it ships. I build with tool calling, the Model Context Protocol (MCP), retrieval-augmented generation (RAG), and prompt and evaluation design, and I deploy agents to the edge on Cloudflare Workers. The AI digital twin on my portfolio is a working example: a streaming chat agent grounded in my own profile so it answers from facts instead of guessing.',
    'That agent work sits on a strong production foundation. At Ascendion I contribute to a widely used digital wallet in the Philippines, shipping features, reusable components, optimizations, and fixes under enterprise quality bars, and mentoring fellow developers. Before that, as a Full-Stack Developer at Codabyte, I handled website development, database administration, and real-time crypto data streaming.',
    'Because I have shipped across the stack, from TypeScript, Vue.js, Nuxt, and Svelte interfaces to Laravel back ends and APIs, the agents I build come with a usable interface, sane error handling, and logs you can read, not only a demo.',
    'I’m looking for an AI engineering role where I can build agents and AI features that run reliably in production, keep growing, and contribute to useful products.',
    ],
  },
  summary:
    'You work with one engineer who owns the whole thing: the website, the AI assistant, the connections to your tools, and keeping it running. I start small, show you a working version on your own content early, and measure whether it saves you time or brings in customers.',
  audiences: [
    {
      id: 'local',
      title: 'Local businesses',
      who: 'Restaurants, clinics, salons, repair shops',
      pain: 'Missed calls and unanswered messages are missed customers.',
      build: 'A website with an AI receptionist that answers questions and books appointments or tables, day and night.',
      demo: 'ai-receptionist',
      demoLink: 'Try the restaurant demo',
    },
    {
      id: 'ecommerce',
      title: 'Online stores',
      who: 'Shopify, WooCommerce, and custom shops',
      pain: 'Shoppers leave when they can\'t find the right product, and support drowns in "where is my order?"',
      build: 'A shopping assistant that recommends from your catalog, helps with sizing, and answers order questions.',
      demo: 'shop-assistant',
      demoLink: 'Try the online store demo',
    },
    {
      id: 'saas',
      title: 'Startups and SaaS',
      who: 'Product teams that want AI inside their app',
      pain: 'Customers don\'t read the docs, and support answers the same questions every day.',
      build: 'A copilot that answers from your docs with sources, plus AI features built into your product.',
      demo: 'docs-copilot',
      demoLink: 'Try the SaaS docs demo',
    },
    {
      id: 'agency',
      title: 'Agencies',
      who: 'Web, marketing, and real estate agencies',
      pain: 'Clients ask for AI, and you don\'t have an engineer to build it.',
      build: 'White-label AI assistants and sales agents you can resell under your brand. We stay behind the scenes.',
      demo: 'lead-agent',
      demoLink: 'Try the real estate demo',
    },
  ],
  faq: [
    {
      q: 'How much does it cost?',
      a: 'It depends on what the assistant needs to do and which tools it connects to, so every project gets a fixed quote after a short call. Send a few lines about your business with the form and we\'ll reply with a quote and a suggested first version.',
    },
    {
      q: 'How long does it take?',
      a: 'A first working version on your own content usually takes days, not months. A simple FAQ and booking assistant is the fastest; assistants that connect to your store, CRM, or booking system take longer. You\'ll get a timeline with the quote.',
    },
    {
      q: 'Can it work with my existing website?',
      a: 'Yes. The assistant can be added to most websites (WordPress, Shopify, Wix, custom sites) with a small snippet. If you need a new website, we can build that too.',
    },
    {
      q: 'What if the AI gets something wrong?',
      a: 'Assistants answer only from your content, follow rules you approve, and hand off to a person when they\'re unsure. Before launch, we test them against the real questions your customers ask, and you get logs of every conversation.',
    },
    {
      q: 'Can it talk to my customers in Tagalog?',
      a: 'Yes. Assistants reply in English, Filipino, or Taglish, matching how each customer writes, and they switch if the customer does. Try the Tagalog buttons on any demo. Other languages are possible too.',
    },
    {
      q: 'Do I own it?',
      a: 'Yes. You own the code and your data. We can host and maintain it for you, or hand it over with documentation so your team runs it.',
    },
    {
      q: 'Can my agency resell your work?',
      a: 'Yes. We build white-label for agencies: your brand on the product, your relationship with the client, and CAISSA behind the scenes.',
    },
    {
      q: 'Which AI models do you use?',
      a: 'Whichever fits your budget and the job: models from OpenAI, Anthropic, Google, or open-source models. We pick for quality and running cost, and can switch later without rebuilding.',
    },
  ],
  about: [
    'I am an AI agentic engineer. I build software where language models do more than chat. They read your data, call your APIs, make decisions inside guardrails you set, and hand off to a person when they should.',
    'Before agents, I spent nine years shipping production web apps: five of them on a widely used Philippine digital wallet, plus Laravel full-stack and real-time data work. That background is why my agents come with a usable interface, sane error handling, and logs you can read.',
    'The AI twin in the corner of this page is a small example. It is a streaming chat agent on a Cloudflare Worker, grounded in my own profile so it answers from facts instead of guessing.',
  ],
  services: [
    {
      title: 'Software',
      icon: 'code',
      outcome: 'Websites and custom business applications, built to be handed over: readable code, tests, and documentation included.',
      deliverables: ['Websites', 'Web apps', 'APIs', 'Integrations'],
    },
    {
      title: 'Systems',
      icon: 'server',
      outcome: 'Networks, servers and cloud infrastructure designed, migrated and hardened. Monitoring and backups from day one.',
      deliverables: ['Cloud', 'Networks', 'Backup'],
    },
    {
      title: 'AI',
      icon: 'nodes',
      outcome: 'Chat assistants, document intelligence and decision support wired into the tools your team already uses.',
      deliverables: ['Assistants', 'Extraction', 'Search'],
    },
    {
      title: 'Automation',
      icon: 'cycle',
      outcome: 'The repetitive work removed: approvals, bookings, reporting, data entry and handoffs that run themselves.',
      deliverables: ['Workflows', 'Reporting', 'RPA'],
    },
  ],
  process: [
    { phase: 'Analysis', step: 'We map the board', detail: 'An audit of your systems, data and workflows before a line of code is written. You get the findings whether or not you hire us.' },
    { phase: 'Opening', step: 'We plan the first moves', detail: 'Architecture, a fixed quote and a sequenced plan with fixed checkpoints, so you know what lands when.' },
    { phase: 'Middlegame', step: 'We build and adapt', detail: 'Working software every sprint, tested on your own content and reviewed with you. Priorities can change; the delivery rhythm does not.' },
    { phase: 'Endgame', step: 'We hand over clean', detail: 'Documentation, training and credentials transferred. Ongoing support is an option, never a dependency.' },
  ],
  contact: {
    email: 'chesteragsamosam@gmail.com',
    phone: '+63 962 690 8392',
    phoneHref: 'tel:+639626908392',
    linkedin: 'https://www.linkedin.com/in/chesteragsamosam',
    linkedinLabel: 'linkedin.com/in/chesteragsamosam',
  },
  resume: {
    file: '/chesteragsamosam/Chester%20Agsamosam%20Resume.pdf',
    label: 'Download resume (PDF)',
    name: 'Chester-Agsamosam-Resume.pdf',
  },
  cv: {
    file: '/chesteragsamosam/CHESTER%20AGSAMOSAM%20CV.docx',
    label: 'Download CV (DOCX)',
    name: 'Chester-Agsamosam-CV.docx',
  },
  skills: [
    { group: 'Agentic', items: ['AI agents', 'Tool calling', 'MCP', 'RAG', 'Prompt and eval design', 'Claude Code', 'OpenRouter'] },
    { group: 'Core', items: ['TypeScript', 'JavaScript', 'Vue.js 2/3', 'Nuxt', 'Svelte'] },
    { group: 'Systems', items: ['Laravel', 'Cloudflare Workers', 'REST APIs', 'Real-time data', 'Full-stack delivery'] },
    { group: 'Interface', items: ['Web Design', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap'] },
  ],
  personal: {
    chess:
      'I love playing chess. strategy, patience, and thinking a few moves ahead. It is a genuine hobby, not a professional claim: I do not list ratings, titles, or tournament results unless asked and I would not invent them.',
  },
  chat: {
    intro:
      "Hi, I'm Chester's AI twin. Through CAISSA I build software, AI assistants, and automations for businesses. Tell me what your business does and I'll suggest what AI could take off your plate.",
    starters: [
      { label: 'I run a restaurant', prompt: 'I run a restaurant. What could AI do for me?' },
      { label: 'I sell online', prompt: 'I have an online store. How could an AI assistant help me sell more?' },
      { label: 'How it works', prompt: 'How does a project with you work, from first message to launch?' },
      { label: 'May negosyo ako', prompt: 'May maliit akong negosyo dito sa Pilipinas. Paano makakatulong ang AI sa akin?', lang: 'fil' },
    ],
  },
  languages: [
    { name: 'Filipino', level: 'Native or bilingual' },
    { name: 'English', level: 'Limited working' },
  ],
  education: [
    {
      school: 'Kolehiyo ng Lungsod ng Lipa (2017-2021)',
      degree: 'Bachelor of Science, Computer Science',
    },
    {
      school: 'AMA University (2015-2017)',
      degree: 'Bachelor of Science, Computer Engineering',
    },
    {
      school: 'Lipa City Colleges (2013-2015)',
      degree: 'Bachelor of Science, Computer Engineering',
    },
  ],
  companies: [
    {
      id: 'ascendion',
      company: 'Ascendion',
      tenure: '2021 — Present',
      span: '5 years',
      roles: [
        {
          title: 'Development Specialist',
          dates: '2021 — Present',
          points: [
            'Optimization and refactoring of production code: structure, performance, maintainability, and reuse.',
            'Proactively proposing technical solutions during refinement and catching issues before they ship.',
            'Technical guidance and mentorship for fellow developers.',
          ],
        },
        {
          title: 'Frontend Developer',
          dates: 'November 2021 — Present',
          points: [
            'Feature work, support, and web-component development for a highly popular e-wallet in the Philippines.',
            'Delivered production software under enterprise quality bars — maintainable, performant, and built for continued evolution of the platform.',
          ],
        },
      ],
    },
    {
      id: 'codabyte',
      company: 'codabyte.io',
      tenure: '2020 — 2021',
      span: '1 year',
      roles: [
        {
          title: 'Full Stack Developer / Engineer',
          dates: '2020 — December 2021',
          points: [
            'Database administration and website design.',
            'Real-time crypto data streaming.',
            'Troubleshooting, debugging, and resolving defects across the stack.',
          ],
        },
      ],
    },
    {
      id: 'freelancing',
      company: 'Freelancing',
      tenure: '2020 — 2021',
      span: '3 years',
      roles: [
        {
          title: 'Web Application Developer',
          dates: '2017 — 2020',
          points: [
            'Developed and maintained web applications for clients using a variety of technologies including JavaScript, HTML, CSS, Bootstrap, Tailwind, PHP, and MySQL.',
            'Worked on a variety of projects including e-commerce websites, landing pages, and web applications.',
          ],
        },
      ],
    },
  ],
} as const
