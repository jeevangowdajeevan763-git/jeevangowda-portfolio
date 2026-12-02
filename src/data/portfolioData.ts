export interface ProjectItem {
  id: string;
  title: string;
  category: 'AI & ML' | 'Web & Systems';
  context: string;
  shortDescription: string;
  overview: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  /**
   * Add your live repository and deployment URLs here once published.
   */
  githubUrl: string;
  demoUrl: string;
}

export interface SkillGroup {
  id: 'programming' | 'web' | 'database' | 'tools';
  title: string;
  subtitle: string;
  items: {
    name: string;
    focus: string;
    usage: string;
  }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  status: 'In Progress' | 'Completed';
  scoreLabel: string;
  details: string;
}

export interface CertificationItem {
  title: string;
  issuer: 'IBM' | 'Udemy' | string;
  focus: string;
  topics: string[];
}

export interface AchievementItem {
  metric: string;
  scale: string;
  percentage: number;
  label: string;
  context: string;
}

export interface AboutCardItem {
  id: 'cse' | 'web' | 'programming' | 'aiml';
  title: string;
  subtitle: string;
  description: string;
}

export const PROFILE = {
  name: 'Jeevan Gowda',
  initials: 'JG',
  headline: 'Computer Science & AI/ML Student',
  degree: 'B.Tech CSE (AI & ML)',
  university: 'REVA University',
  expectedGraduation: '2029',
  yearLabel: '2nd Year Undergraduate',
  email: 'jeevangowdajeevan763@gmail.com',
  phone: '9980511614',
  linkedinUrl: 'https://www.linkedin.com/in/jeevan-gowda-7b41573a7/',
  linkedinHandle: 'linkedin.com/in/jeevan-gowda-7b41573a7',
  githubUrl: 'https://github.com/jeevangowdajeevan763-git',
  githubHandle: 'github.com/jeevangowdajeevan763-git',
  /**
   * To use your own resume PDF, replace the file at:
   * public/Jeevan_Gowda_Resume.pdf
   */
  resumePath: '/Jeevan_Gowda_Resume.pdf',
  resumeFileName: 'Jeevan_Gowda_Resume.pdf',
  heroSummary:
    'Second-year B.Tech Computer Science and Engineering (AI & ML) student at REVA University, building clean web applications and exploring practical machine learning concepts.',
  aboutIntro:
    'I am a second-year B.Tech Computer Science and Engineering (AI & ML) student at REVA University, interested in software development, web development, and practical AI/ML projects.',
  aboutParagraphs: [
    'I am a second-year B.Tech CSE (AI & ML) student at REVA University with a strong interest in software development, web development, and practical AI/ML projects. My focus is on building solid programming and problem-solving fundamentals alongside clean, maintainable code.',
    'Through coursework and self-driven student builds, I enjoy translating everyday problems into structured software—from OCR-assisted prescription guidance and sign language recognition concepts to web applications backed by databases and cloud tools.',
  ],
  aboutCards: [
    {
      id: 'cse',
      title: 'CSE (AI & ML) Student',
      subtitle: 'REVA University · Class of 2029',
      description:
        'Second-year undergraduate building a strong academic foundation in data structures, algorithms, databases, and introductory AI/ML.',
    },
    {
      id: 'programming',
      title: 'Software Development',
      subtitle: 'C, Python & Java',
      description:
        'Developing structured problem-solving skills, object-oriented programming habits, and clean algorithmic logic.',
    },
    {
      id: 'web',
      title: 'Web Development',
      subtitle: 'HTML, CSS & JavaScript',
      description:
        'Creating responsive, accessible user interfaces and interactive web applications with clean frontend architecture.',
    },
    {
      id: 'aiml',
      title: 'Practical AI / ML Projects',
      subtitle: 'OCR, NLP & Computer Vision',
      description:
        'Exploring how machine learning, optical character recognition, and vision concepts can solve everyday accessibility and utility problems.',
    },
  ] satisfies AboutCardItem[],
};

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
    institution: 'REVA University',
    period: 'Expected 2029',
    status: 'In Progress',
    scoreLabel: '2nd Year Undergraduate',
    details:
      'Focused on programming fundamentals, data structures and algorithms, database management systems, and introductory artificial intelligence and machine learning.',
  },
  {
    degree: 'Pre-University Course (PUC)',
    institution: 'STG Pre University College',
    period: 'Completed',
    status: 'Completed',
    scoreLabel: '94%',
    details:
      'Completed higher secondary education with strong academic performance in mathematics and core science subjects.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    metric: '9.45',
    scale: '/ 10.00',
    percentage: 94.5,
    label: 'Semester 1 SGPA',
    context: 'B.Tech CSE (AI & ML), REVA University',
  },
  {
    metric: '9.29',
    scale: '/ 10.00',
    percentage: 92.9,
    label: 'Semester 2 SGPA',
    context: 'B.Tech CSE (AI & ML), REVA University',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core academic & problem-solving languages',
    items: [
      {
        name: 'C',
        focus: 'Procedural logic, pointers & memory basics',
        usage: 'Coursework',
      },
      {
        name: 'Python',
        focus: 'Scripting, DSA, data analysis & AI prototyping',
        usage: 'AI / DSA',
      },
      {
        name: 'Java',
        focus: 'Object-oriented programming & class design',
        usage: 'OOP',
      },
    ],
  },
  {
    id: 'web',
    title: 'Web',
    subtitle: 'Frontend structure, styling & client-side logic',
    items: [
      {
        name: 'HTML',
        focus: 'Semantic page markup & accessible structure',
        usage: 'Structure',
      },
      {
        name: 'CSS',
        focus: 'Responsive layouts, Flexbox, Grid & visual styling',
        usage: 'Layout',
      },
      {
        name: 'JavaScript',
        focus: 'DOM manipulation, state & UI interactivity',
        usage: 'Interactivity',
      },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational data modeling & querying',
    items: [
      {
        name: 'MySQL',
        focus: 'Relational schemas, SQL queries, constraints & joins',
        usage: 'Relational DB',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Tools / Platforms',
    subtitle: 'Application services & version control',
    items: [
      {
        name: 'Firebase',
        focus: 'App backend services & realtime data prototyping',
        usage: 'Platform',
      },
      {
        name: 'GitHub',
        focus: 'Version control, repositories & collaborative workflows',
        usage: 'Version Control',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'safedose-ai',
    title: 'SafeDose AI',
    category: 'AI & ML',
    context: 'Healthcare Guidance Concept',
    shortDescription:
      'AI-assisted medicine and prescription guidance application combining OCR text extraction, NLP parsing, and voice assistance to help users read dosage instructions clearly.',
    overview:
      'SafeDose AI is designed to reduce prescription misreading by extracting text from medicine labels and prescriptions using optical character recognition, structuring dosage timings with natural language processing, and reading instructions aloud with voice assistance.',
    highlights: [
      'Extracts medicine names and dosage schedules from prescription images via OCR',
      'Structures frequency and intake notes using lightweight NLP rules',
      'Provides spoken voice guidance for improved accessibility',
    ],
    technologies: ['Python', 'OCR', 'NLP', 'Voice Assistance'],
    image: '/src/assets/images/project_safedose_ai_1796199496929.jpg',
    imageAlt: 'Prescription card, tablet displaying dosage details, and medicine bottle on a stone desk',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'farmer-connect',
    title: 'Farmer Connect',
    category: 'Web & Systems',
    context: 'Agriculture Support Concept',
    shortDescription:
      'Agriculture-focused application concept designed to help farmers monitor water and pump-related information alongside everyday agricultural needs.',
    overview:
      'Farmer Connect focuses on simplifying field utility tracking for small and medium farms. The concept brings together pump status awareness, irrigation scheduling notes, and essential agricultural resource information in one straightforward interface.',
    highlights: [
      'Tracks water availability and pump operation schedules in one view',
      'Organizes crop and seasonal agricultural supply needs clearly',
      'Designed with simple navigation suited for mobile and rural connectivity',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
    image: '/src/assets/images/project_farmer_connect_1796199497830.jpg',
    imageAlt: 'Irrigated agricultural crop rows with a solar water pump sensor stake at morning light',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'pkl-ticket-booking',
    title: 'PKL Ticket Booking',
    category: 'Web & Systems',
    context: 'Web Application Project',
    shortDescription:
      'Interactive ticket booking web application built for browsing Pro Kabaddi League fixtures, selecting match seating, and completing reservations.',
    overview:
      'PKL Ticket Booking demonstrates structured frontend state management and relational booking data modeling for sports event ticketing—covering match listings, seat tier selection, and booking summary confirmation.',
    highlights: [
      'Match fixture browsing with clear venue, date, and availability views',
      'Interactive seat category selection and fare calculation',
      'Clean booking summary workflow backed by structured data tables',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    image: '/src/assets/images/project_pkl_booking_1796199497878.jpg',
    imageAlt: 'Minimalist stadium seating chart book and printed admission tickets on a grid surface',
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'signspeak',
    title: 'SignSpeak',
    category: 'AI & ML',
    context: 'Accessibility & Vision Project',
    shortDescription:
      'Sign language recognition application focused on translating hand gestures into readable text to support more accessible everyday communication.',
    overview:
      'SignSpeak explores computer vision and gesture classification to recognize sign language hand shapes from camera input and present corresponding text output cleanly in real time.',
    highlights: [
      'Captures hand gesture frames for structured landmark recognition',
      'Maps recognized signs into readable on-screen words and phrases',
      'Built to explore assistive communication using applied Python and ML',
    ],
    technologies: ['Python', 'Computer Vision', 'Machine Learning'],
    image: '/src/assets/images/project_signspeak_1796199498592.jpg',
    imageAlt: 'Person forming a clear sign language hand gesture against a clean neutral studio backdrop',
    githubUrl: '',
    demoUrl: '',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Data Analysis with Python',
    issuer: 'IBM',
    focus:
      'Data preparation, exploratory data analysis, and working with Python libraries for structured datasets.',
    topics: ['Python', 'Data Cleaning', 'Exploratory Analysis'],
  },
  {
    title: 'Python for Data Science',
    issuer: 'IBM',
    focus:
      'Core Python programming constructs, data structures, and foundational workflows for data science tasks.',
    topics: ['Python Basics', 'Data Structures', 'Data Workflows'],
  },
  {
    title: 'Complete Data Structures and Algorithms Course in Python',
    issuer: 'Udemy',
    focus:
      'Arrays, linked lists, stacks, queues, trees, graphs, recursion, and algorithmic complexity analysis.',
    topics: ['DSA', 'Python', 'Algorithms'],
  },
];
