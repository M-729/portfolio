export const profile = {
  name: 'Mohamad Ali',
  role: 'Full-Stack Web Developer',
  location: 'Saida, Lebanon',
  education: 'B.S. in Computer Science, Lebanese International University',
  email: 'mohamadwassim.dev@gmail.com',
  phone: '+961 81 252 720',
  whatsapp: 'https://wa.me/96181252720',
  github: 'https://github.com/M-729',
  linkedin: 'https://linkedin.com/in/mohamad-ali-cs',
  resumeUrl: '/MohamadAli_Resume.pdf',
  web3formsKey: 'a25c74ec-3faa-4257-bb39-055c870ed5e9',
  photo: '/profile.png',
  summary:
    'Full-Stack Developer with hands-on experience building responsive web applications, backend systems, and RESTful APIs using modern technologies. Skilled in React, Next.js, Node.js, Django, FastAPI, database design, and Git/GitHub. Eager to learn, grow, and contribute to innovative software projects while continuously developing technical expertise.',
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const aboutStats = [
  { value: '2026', label: 'CS Graduate' },
  { value: '6+', label: 'Projects Built' },
  { value: '7+', label: 'Tech Domains' },
];

export const technologies = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'Tailwind CSS',
  'React',
  'Vue.js',
  'Node.js',
  'Express.js',
  'Fastify',
  'Django',
  'FastAPI',
  'REST APIs',
  'JWT Authentication',
  'Java',
  'Python',
  'MySQL',
  'PostgreSQL',
  'MongoDB',
  'Supabase',
  'Postman',
  'Swagger/OpenAPI',
  'Figma',
  'Git',
  'GitHub',
];

export const skillGroups = [
  {
    title: 'Front-End Development',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'React.js', 'Next.js', 'Vue.js', 'Responsive Web Design'],
  },
  {
    title: 'Back-End Development',
    skills: ['Node.js', 'Express.js', 'Django', 'FastAPI', 'REST APIs', 'JWT Authentication', 'Rate Limiting'],
  },
  {
    title: 'Programming & Computer Science',
    skills: ['Java', 'Python', 'Object-Oriented Programming (OOP)', 'Data Structures & Algorithms'],
  },
  {
    title: 'API & Development Tools',
    skills: ['Postman', 'Swagger / OpenAPI', 'API Integration'],
  },
  {
    title: 'Software Engineering',
    skills: ['Software Engineering Principles', 'API Design', 'Authentication & Authorization'],
  },
  {
    title: 'Databases & Database Design',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Supabase', 'Database Design'],
  },
  {
    title: 'UI/UX Design',
    skills: ['UI/UX Design', 'Figma'],
  },
  {
    title: 'Version Control & Collaboration',
    skills: ['Git', 'GitHub'],
  },
];

export const experience = [
  {
    role: 'Full-Stack Web Developer Intern',
    company: 'Digital Hub (by UNRWA)',
    period: '05/2026 – Present',
    location: 'Sibline, Lebanon',
    points: [
      'Developed front-end and back-end features for web applications.',
      'Tested, debugged, and maintained code to improve performance and reliability.',
      'Collaborated with the team to build and enhance application features.',
    ],
  },
];

export const education = [
  {
    degree: 'Bachelor Degree in Computer Science',
    school: 'Lebanese International University',
    period: '10/2023 – 06/2026',
    location: 'Saida, Lebanon',
    description: 'Focused on software development, databases, algorithms, and computer science fundamentals.',
  },
  {
    degree: 'Introduction to Cyber Security',
    school: 'Semicolon Security Academy',
    period: '01/2026',
    location: '',
    description: 'Cyber security fundamentals and core concepts.',
  },
  {
    degree: 'Elements of AI for Business',
    school: 'MinnaLearn / University of Helsinki',
    period: '08/2025',
    location: 'Online',
    description: 'AI prompt engineering.',
  },
  {
    degree: 'App Development',
    school: 'Human Development Center',
    period: '01/2023',
    location: 'Saida, Lebanon',
    description: 'The basics of app development.',
  },
];

export const projects = [
  {
    name: 'TalentIQ',
    type: 'AI-Powered ATS',
    description:
      'A full-stack applicant tracking system managing the recruitment lifecycle from job publishing and candidate applications to AI-assisted CV screening, hiring pipelines, interviews, assessments, offers, and final hiring decisions. Integrated Groq AI, Google Calendar/Meet, secure email workflows, Cloudflare R2, JWT authentication, and role-based access.',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Groq AI'],
    image: '/projects/talentiq.png',
    live: 'https://talent-iq-msh.vercel.app/',
    github: 'https://github.com/M-729/TalentIQ',
  },
  {
    name: 'EatWise',
    type: 'MERN Project',
    description:
      'A nutrition planning application with personalized meal recommendations. Integrated external APIs for meal and nutrition data, and explored AI-powered features to improve the user experience.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs'],
    image: '/projects/eatwise.png',
    live: 'https://eatwise-mealplanner.vercel.app/',
  },
  {
    name: 'Wholesale Accounting System',
    type: 'Team Project',
    description:
      'A full-stack Django application for wholesale business operations: purchasing, inventory, sales, payments, and an accrual-basis double-entry general ledger, built with a 4-person team from a business requirements document.',
    tech: ['Django', 'PostgreSQL', 'PL/pgSQL'],
    image: '/projects/wholesale.png',
    live: 'https://wams-web.onrender.com/',
    github: 'https://github.com/M-729/Wholesale-Django',
  },
  {
    name: 'Aurum',
    type: 'Next.js Platform',
    description:
      'A premium event discovery and ticket booking platform with event browsing, checkout, Stripe payments, and an admin dashboard, built on Next.js with a MongoDB backend and Google Maps integration.',
    tech: ['Next.js', 'TypeScript', 'MongoDB', 'Stripe', 'Tailwind CSS'],
    image: '/projects/aurum.png',
    live: 'https://aurum-seven-liart.vercel.app',
    github: 'https://github.com/M-729/event-ticket',
  },
  {
    name: 'RentHub',
    type: 'Backend API',
    description:
      'A property rental management REST API in active development, built with FastAPI and PostgreSQL. Focuses on a clean backend architecture using SQLAlchemy 2.x, Alembic migrations, and Pydantic validation.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy'],
    image: '/projects/renthub.png',
    github: 'https://github.com/M-729/rent-hub',
  },
  {
    name: 'Checkout Flow',
    type: 'Frontend Payment Flow',
    description:
      'A checkout experience that collects customer, address, and payment information with a clear step-by-step user flow. It highlights form structure, validation thinking, loading states, and success/failure feedback.',
    tech: ['HTML', 'CSS', 'JavaScript', 'UX Forms'],
    image: '/projects/checkout-flow.png',
    github: 'https://github.com/M-729/Checkout--Flow-project',
  },
  {
    name: 'Blood Donation Web',
    type: 'Team Project',
    description:
      'A full-stack blood donation platform supporting donor and recipient management, blood donation requests, appointment booking, and interactive maps for locating donation centers and users. Built RESTful APIs and a responsive, user-friendly interface.',
    tech: ['Vue.js', 'TypeScript', 'Fastify', 'REST APIs', 'Maps API'],
    image: '/projects/blood-donation.png',
    github: 'https://github.com/M-729/Blood-donation-web',
  },
];

export const hireReasons = [
  'Computer Science graduate with hands-on full-stack internship experience through a UNRWA-supported program.',
  'Comfortable building with both the MERN and Vue.js/Fastify stacks, plus Django and FastAPI on the back end.',
  'Combines full-stack development with UI/UX design thinking, using Figma to design usable interfaces.',
  'Applies solid software engineering principles: API design, authentication, database design, and documentation with Postman and Swagger.',
  'Quick learner who is reliable, collaborative, and focused on writing clean, maintainable code.',
];
