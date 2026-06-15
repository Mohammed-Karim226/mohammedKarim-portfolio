import { freelance } from "../assets/images";
import {
    car,
    contact,
    css,
    estate,
    express,
    git,
    github,
    html,
    javascript,
    linkedin,
    mongodb,
    motion,
    mui,
    nextjs,
    nodejs,
    pricewise,
    react,
    redux,
    snapgram,
    tailwindcss,
    threads,
    typescript
} from "../assets/icons";

export const skills = [
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: typescript,
        name: "TypeScript",
        type: "Frontend",
    },
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    {
        imageUrl: nextjs,
        name: "Next.js",
        type: "Frontend",
    },
    {
        imageUrl: redux,
        name: "Redux",
        type: "State Management",
    },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
    {
        imageUrl: mui,
        name: "Material-UI",
        type: "Frontend",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: express,
        name: "Express",
        type: "Backend",
    },
    {
        imageUrl: mongodb,
        name: "MongoDB",
        type: "Database",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
    {
        imageUrl: motion,
        name: "Framer Motion",
        type: "Animation",
    },
];

export const experiences = [
    {
        title: "JavaScript Developer",
        company_name: "Freelancer",
        icon: freelance,
        iconBg: "#accbe1",
        date: "March 2020 - April 2021",
        points: [
            "Built interactive web interfaces with vanilla JavaScript, HTML, and CSS for freelance clients.",
            "Translated UI/UX designs into responsive, cross-browser compatible layouts.",
            "Integrated REST APIs and handled client-side data fetching and state.",
            "Delivered projects on schedule while maintaining clean, maintainable code.",
        ],
    },
    {
        title: "React Developer",
        company_name: "Freelancer",
        icon: freelance,
        iconBg: "#fbc3bc",
        date: "Jan 2021 - Feb 2022",
        points: [
            "Developed single-page applications with React, component libraries, and modern hooks.",
            "Implemented Redux and Context API for predictable state management across features.",
            "Optimized rendering performance and bundle size for production deployments.",
            "Collaborated with designers to ship polished, accessible user experiences.",
        ],
    },
    {
        title: "Web Developer",
        company_name: "FCAI USC",
        icon: freelance,
        iconBg: "#b7e4c7",
        date: "Jan 2022 - Jan 2023",
        points: [
            "Contributed to academic and team projects using React and full-stack JavaScript tooling.",
            "Built reusable UI components and maintained consistent design systems across apps.",
            "Worked with MongoDB and Express backends for data-driven web applications.",
            "Participated in code reviews, sprint planning, and collaborative problem-solving.",
        ],
    },
    {
        title: "Full Stack Developer",
        company_name: "Freelancer",
        icon: freelance,
        iconBg: "#F6B6CA",
        date: "Jan 2023 - Present",
        points: [
            "Architected and shipped full-stack apps with Next.js, TypeScript, and Tailwind CSS.",
            "Built real-time features, dashboards, and API integrations for fintech, LMS, and CRM products.",
            "Applied Redux Toolkit, server actions, and modern auth patterns in production apps.",
            "Maintained open-source repositories and continuously refined UX based on user feedback.",
        ],
    },
    {
        title: "Front-End Engineer with 1+ year of production experience at GoPlace",
        company_name: "GoPlace",
        icon: freelance,
        iconBg: "#9BD5BD",
        date: "Mar 2024 – Nov 2024",
        points: [
            "Built 20+ reusable React/Next.js components adopted across 5 product modules, reducing average feature delivery time by ~30%",
            "Developed and optimized responsive landing pages, improving Lighthouse performance scores by an average of 20+ points through code splitting, lazy loading, and image optimization",
            "Owned the component design system — enforcing consistency, scalability, and accessibility standards across the platform",
            "Collaborated directly with designers to translate Figma specs into pixel-accurate, production-ready code",
            "Led code reviews and maintained engineering standards across the frontend team",
        ],
    },
    {
        title: "AI Data Trainer / Evaluator",
        company_name: "Outlier",
        icon: freelance,
        iconBg: "#2C8182",
        date: "Oct 2024 – Feb 2025",
        points: [
            "Evaluated and refined outputs for frontier LLMs across reasoning, coding, and instruction-following tasks — building strong intuition for model behavior and failure modes",
            "Performed systematic prompt engineering and output optimization to improve model response quality",
            "Ensured data consistency and quality across structured training pipelines covering complex reasoning and code generation",
        ],
    }
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
        external: false,
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/Mohammed-Karim226',
        external: true,
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/mohammed-karim-b719ba269',
        external: true,
    }
];

export const projects = [
    {
        iconUrl: threads,
        theme: 'btn-back-green',
        name: 'GrowthLab',
        description: 'YouTube Creator Outreach CRM for media buyers and outreach managers. Streamlines creator discovery, campaign tracking, and relationship management.',
        tags: ['TypeScript', 'React', 'CRM'],
        githubLink: 'https://github.com/Mohammed-Karim226/GrowthLab',
    },
    {
        iconUrl: motion,
        theme: 'btn-back-blue',
        name: 'Fitness Exercises App',
        description: 'Interactive fitness application powered by exercise APIs. Browse workouts by body part, watch guided videos, and track your training routine.',
        tags: ['React', 'API', 'JavaScript'],
        githubLink: 'https://github.com/Mohammed-Karim226/Fitness-Exercises-App-With-APIs',
    },
    {
        iconUrl: pricewise,
        theme: 'btn-back-red',
        name: 'Stock App',
        description: 'Real-time stock market application with live price tracking, interactive charts, and watchlist management built for informed investing.',
        tags: ['Next.js', 'TypeScript', 'Finance'],
        githubLink: 'https://github.com/Mohammed-Karim226/stock_app',
    },
    {
        iconUrl: estate,
        theme: 'btn-back-black',
        name: 'Banking App',
        description: 'Finance management dashboard connecting multiple bank accounts, displaying real-time transactions, and enabling secure peer-to-peer transfers.',
        tags: ['Next.js', 'Redux', 'TypeScript'],
        githubLink: 'https://github.com/Mohammed-Karim226/banking_app',
    },
    {
        iconUrl: snapgram,
        theme: 'btn-back-pink',
        name: 'PitchHub',
        description: 'A startup pitch platform where founders share ideas, gather community votes, and gain visibility for their next big venture.',
        tags: ['Next.js', 'TypeScript', 'Social'],
        githubLink: 'https://github.com/Mohammed-Karim226/PitchHub',
    },
    {
        iconUrl: react,
        theme: 'btn-back-yellow',
        name: 'LMS App',
        description: 'Real-time learning management platform with course creation, live sessions, student progress tracking, and interactive teaching tools.',
        tags: ['Next.js', 'TypeScript', 'LMS'],
        githubLink: 'https://github.com/Mohammed-Karim226/LMS_APP',
    },
    {
        iconUrl: javascript,
        theme: 'btn-back-red',
        name: 'CryptoCurrency App',
        description: 'Track cryptocurrency prices in real time with sequential rankings, detailed search, illustrative charts, and shareholder insights.',
        tags: ['React', 'JavaScript', 'Crypto'],
        githubLink: 'https://github.com/Mohammed-Karim226/CryptoCurrencey-App',
    },
    {
        iconUrl: car,
        theme: 'btn-back-blue',
        name: 'Travel App',
        description: 'Explore and book travel destinations with server-side rendering for fast loads, rich destination content, and a seamless booking flow.',
        tags: ['Next.js', 'TypeScript', 'Travel'],
        githubLink: 'https://github.com/Mohammed-Karim226/TravelApp',
    },
];
