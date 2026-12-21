export const profile = {
  name: "Purva Tayde",
  role: "Senior Frontend Developer",
  experience: "6.5+",
  location: "India · Open to Remote",
  email: "purvatayde1908@gmail.com", // TODO: replace with your professional email
  linkedin: "https://www.linkedin.com/in/purva-tayde-971b60161/", // TODO
  github: "https://github.com/purva1908", // TODO
  resume: "/Purva_Tayde_Resume.pdf", // add your PDF to public/
  intro:
    "I build thoughtful, scalable and high-performance web experiences. I enjoy turning complex product requirements into intuitive interfaces, reusable systems and maintainable frontend architecture.",
};

export const skills = [
  { title: "Core frontend", items: ["React.js", "JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "Responsive UI"] },
  { title: "Architecture & state", items: ["Component architecture", "Reusable components", "Redux", "Hooks", "Micro-frontends (MFE)", "API integration"] },
  { title: "UI & quality", items: ["Material UI", "Design systems", "Accessibility", "Performance optimization", "Code reviews", "UAT support"] },
  { title: "Tools & workflow", items: ["Git", "Azure DevOps", "npm", "Vite", "Jest", "Agile / Scrum"] },
];

type Project = {
  number: string;
  name: string;
  type: string;
  description: string;
  highlights: string[];
  stack: string[];
  note?: string;
  link?: string;
};

export const projects: Project[] = [
  {
    number: "01",
    name: "Enterprise Operations Platform",
    type: "Enterprise application · Professional experience",
    description:
      "Contributed to a complex enterprise platform with data-heavy workflows, reusable search experiences and operational dashboards.",
    highlights: [
      "Built reusable search filters, autocomplete and date-time picker experiences using React and Material UI.",
      "Enhanced grid workflows, including persistent row selection and custom selection behavior.",
      "Implemented checkbox persistence for batch update workflows and supported UAT defect resolution.",
    ],
    stack: ["React", "JavaScript", "Material UI", "Redux", "REST APIs"],
    note: "Use only non-confidential screenshots or recreated sample UI.",
  },
  {
    number: "02",
    name: "Product Management Dashboard",
    type: "Personal project · React + TypeScript",
    description:
      "A responsive dashboard concept for browsing products, searching inventory and monitoring stock status.",
    highlights: [
      "Structured the UI into reusable, typed React components.",
      "Added product search, category/stock filtering and clear empty states.",
      "Designed for responsive layouts and maintainable component boundaries.",
    ],
    stack: ["React", "TypeScript", "CSS", "Vite"],
    link: "https://github.com/purva1908/cnapp-dashboard-assignment",
  },
  {
    number: "03",
    name: "Face Recognition Attendance",
    type: "Personal project · Computer vision in the browser",
    description:
      "An experimental attendance interface exploring webcam access and browser-based face matching.",
    highlights: [
      "Integrated webcam capture into a React interface.",
      "Explored face-api.js for face detection and recognition workflows.",
      "Built the application with a component-driven approach.",
    ],
    stack: ["React", "TypeScript", "React Webcam", "face-api.js"],
    note: "Add repository and demo links after confirming they are public and working.",
  },
];

export const experience = [
  {
    company: "Infogain",
    title: "Frontend Developer",
    period: "2022-Present",
    description:
      "Worked on enterprise frontend development, delivering React-based interfaces and reusable UI functionality.",
    bullets: [
      "Developed and enhanced application features using React and modern JavaScript.",
      "Built reusable UI components and collaborated with QA, product and engineering teams.",
      "Participated in code reviews, defect fixes and release/UAT support.",
    ],
  },
  {
    company: "TCS",
    title: "Frontend Developer",
    period: "2019-2021",
    description:
      "Contributed to frontend application development and collaborative delivery in an enterprise environment.",
    bullets: [
      "Developed user-facing features and maintained existing application workflows.",
      "Collaborated with cross-functional teams to deliver maintainable solutions.",
    ],
  },
];
