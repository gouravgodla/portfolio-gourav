// constants.ts
import type {
  Project,
  SkillCategory,
  EducationInfo,
  Certificate,
} from "./types";

export const PERSONAL_INFO = {
  name: "Gourav Singh",
  title: "Full-Stack Software Engineer",
  bio: "I specialize in designing scalable backend APIs, robust systems architecture, and highly responsive user interfaces. I bridge the gap between complex database systems and elegant, fluid frontend applications.",
  email: "itsgourav19@gmail.com",
  github: "https://github.com/gouravgodla",
  linkedin: "https://linkedin.com/in/gouravgodla",
};

export const PROJECTS: Project[] = [
  {
    title: "Evently — Full-Stack Event Management",
    description:
      "A comprehensive event management platform enabling users to discover, create, and manage events seamlessly. Features secure payments and modern user authentication.",
    githubUrl: "https://github.com/gouravgodla/evently-project",
    liveUrl: "https://evently-project-eo9p.vercel.app/",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Stripe",
      "Clerk",
      "Uploadthing",
      "MongoDB",
      "Tailwind CSS",
    ],
    imageUrl: "/assets/home_page_evently.png",
    challenges: "The primary challenge was integrating a secure and reliable payment gateway. Handling Stripe webhooks for different event types and ensuring transactional integrity required a robust backend architecture. Another challenge was managing image uploads and optimization efficiently.",
    solution: "I integrated Stripe Checkout for payments and used webhooks to listen for payment events, updating the database accordingly. For image handling, Uploadthing was implemented to manage uploads, transformations, and delivery, which significantly simplified the media pipeline.",
    learnings: [
      "Deepened understanding of serverless functions for handling backend logic in a Next.js environment.",
      "Mastered third-party API integration, particularly with Stripe for payments and Clerk for authentication.",
      "Gained experience in data modeling with Mongoose for complex relationships between users, events, and orders."
    ]
  },
   {
    title: "TalkSphere — Real-time Communication Platform",
    description:
      "A feature-rich platform designed to facilitate real-time messaging, video calls, and language exchange in a secure and customizable environment.",
    githubUrl: "https://github.com/gouravgodla/TalkSphere-video-call-chat.git",
    liveUrl: "https://talksphere-video-call-chat.onrender.com",
    stack: [
      "React",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Zustand",
      "TanStack Query",
      "JWT",
      "Stream",
      "Node.js",
    ],
    imageUrl: "/assets/home_page_talksphere.png",
    challenges: "Implementing a scalable real-time chat and video call system was the main hurdle. Ensuring low latency, synchronizing state across multiple clients, and managing user presence effectively required careful planning and implementation.",
    solution: "The Stream Chat and Video SDK was leveraged to handle the heavy lifting of real-time communication infrastructure. On the client side, Zustand was used for lightweight global state management, and TanStack Query was used for server state synchronization and caching.",
    learnings: [
      "Advanced state management techniques using Zustand for real-time applications.",
      "Implementing secure authentication and authorization using JSON Web Tokens (JWT).",
      "Efficiently managing server state and data fetching with TanStack Query to improve performance and user experience."
    ]
  },
  {
    title: "StackJournal — Responsive Blog Application",
    description:
      "A full-featured blog platform with complete CRUD operations for content. Implemented with a mobile-first design and server-side rendering for performance.",
    githubUrl: "https://github.com/gouravgodla/blog-application-nodejs",
    liveUrl: "https://stackjournal.example.com",
    stack: [
      "React",
      "Node.js",
      "Express.js",
      "EJS",
      "MongoDB",
      "REST APIs",
      "CSS3",
    ],
    imageUrl: "assets/home_stackJournal.png",
    challenges: "Building a classic full-stack application from scratch without a modern framework like Next.js presented challenges in routing, server-side rendering, and state management. The goal was to create a performant and SEO-friendly blog.",
    solution: "A traditional MVC (Model-View-Controller) architecture was implemented using Node.js and Express. EJS was used as the templating engine for server-side rendering, which helped with initial page load times and SEO. A RESTful API was designed to handle all CRUD operations for blog posts.",
    learnings: [
      "Solidified fundamental concepts of Node.js, Express, and REST API design.",
      "Gained proficiency in server-side rendering with EJS and understanding its trade-offs.",
      "Developed a strong understanding of the MVC architectural pattern and its benefits in organizing server-side code."
    ]
  },
  {
    title: "CryptoPlace — Blockchain Analytics Platform",
    description:
      "A real-time crypto analytics dashboard providing live insights into cryptocurrency trends using dynamic, interactive data visualizations.",
    githubUrl: "https://github.com/gouravgodla/cryptoplace",
    liveUrl: "https://cryptoplace-black-seven.vercel.app/",
    stack: [
      "React",
      "Vite",
      "JavaScript",
      "CoinGecko API",
      "React Google Charts",
      "React Router",
    ],
  imageUrl: "/assets/home_cryptomarketplace.png",
    challenges: "The key challenge was to fetch, process, and display a large volume of real-time data from the CoinGecko API without degrading performance. Creating interactive and easy-to-understand charts that update dynamically was also a priority.",
    solution: "To manage the data flow, I implemented client-side caching and debouncing for API requests to stay within rate limits. React Google Charts was used for its simplicity and power in creating responsive, interactive line and candlestick charts to visualize market trends.",
    learnings: [
      "Effective consumption of third-party APIs with rate limiting and error handling.",
      "Data visualization techniques using charting libraries to represent complex data sets.",
      "Client-side routing and state management in a single-page application (SPA) using React Router."
    ]
  },
];

export const SKILLS: SkillCategory[] = [
  {
    title: "Languages",
    skills: [
        { name: "JavaScript", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Python", level: 80 },
        { name: "SQL", level: 85 },
        { name: "C++", level: 75 },
    ],
  },
  {
    title: "Frontend",
    skills: [
        { name: "HTML5", level: 98 },
        { name: "CSS3", level: 95 },
        { name: "Sass", level: 88 },
        { name: "React.js", level: 95 },
        { name: "Next.js", level: 92 },
        { name: "Redux", level: 85 },
        { name: "Zustand", level: 80 },
        { name: "Vite", level: 89 },
        { name: "Tailwind CSS", level: 97 },
        { name: "Bootstrap", level: 90 },
    ],
  },
  {
    title: "Backend",
    skills: [
        { name: "Node.js", level: 94 },
        { name: "Express.js", level: 92 },
        { name: "Mongoose", level: 88 },
        { name: "JWT", level: 90 },
        { name: "REST APIs", level: 95 },
        { name: "GraphQL", level: 80 },
    ],
  },
  {
    title: "Databases",
    skills: [
        { name: "PostgreSQL", level: 85 },
        { name: "MongoDB", level: 90 },
        { name: "Redis", level: 78 },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
        { name: "AWS", level: 75 },
        { name: "Docker", level: 80 },
        { name: "Vercel", level: 95 },
        { name: "GitHub Actions", level: 82 },
    ],
  },
  {
    title: "Developer Tools",
    skills: [
        { name: "Git", level: 95 },
        { name: "GitHub", level: 95 },
        { name: "VS Code", level: 98 },
        { name: "Notion", level: 90 },
        { name: "Postman", level: 92 },
    ],
  },
];

export const EDUCATION: EducationInfo[] = [
  {
    university: "Punjab Technical University",
    location: "Punjab",
    degree: "Bachelor of Technology",
    major: "Computer Science Engineering",
    dates: "2022 – 2026",
    coursework: [
      "Computer Networks",
      "DBMS",
      "Operating System",
      "OOPs",
      "Data Structures and Algorithm",
      "AI/ML",
    ],
  },
  {
    university: "Rabindranath Tagore University",
    location: "Madhya Pradesh",
    degree: "DCA",
    major: "Computer Science",
    dates: "Jan 2021 - Dec 2021",
    grade: "8.6 CGPA",
    coursework: [],
  },
];

export const CERTIFICATES: Certificate[] = [
  {
    name: "Full-Stack Web Development",
    organization: "Udemy",
    date: "Issued Aug 2025",
    credentialUrl:
      "https://www.udemy.com/certificate/UC-31eb11c5-0147-4cfe-9a3e-cbd2a939d9b9/",
    imageUrl: "/assets/certif/Complete_Full_Stack.jpg",
  },
  {
    name: "AWS Cloud Technical Essentials",
    organization: "Coursera",
    date: "Issued January 2025",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/verify/92VM5UIHEPGR",
    imageUrl: "/assets/certif/aws.png",
  },
  {
    name: "Introduction to Front-End Development",
    organization: "Coursera",
    date: "Issued October 2023",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/verify/6792AULAGTED",
    imageUrl: "/assets/certif/Front_End_Development.png",
  },
  {
    name: "HTML and CSS in depth",
    organization: "Coursera",
    date: "Issued December 2023",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/verify/JGERN9S2PVZF",
    imageUrl: "/assets/certif/htmlcss.png",
  },
  {
    name: "Get Started with Figma",
    organization: "Coursera",
    date: "Issued January 2024",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/certificate/LLCB55492LLE",
    imageUrl: "/assets/certif/figma.png",
  },
  {
    name: "Effective Time Management",
    organization: "Udemy",
    date: "Issued July 2023",
    credentialUrl:
      "https://www.udemy.com/certificate/UC-7ecb9428-7bc5-48f2-bdb9-ee28c10e27d2/",
    imageUrl: "/assets/certif/time_management.png",
  },
  {
    name: "Learn Content Writing using AI & Make Money Online",
    organization: "Udemy",
    date: "Issued July 2023",
    credentialUrl:
      "https://www.udemy.com/certificate/UC-05cddd47-14b7-441a-b53c-be0b55dd4a52/",
    imageUrl: "/assets/certif/content_writing.png",
  },
];