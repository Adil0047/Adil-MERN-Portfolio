export const profile = {
  name: "Adil Naeem",
  initials: "AN",
  title: "Web Developer",
  roles: [
    "Web Developer",
    "React Developer",
    "MERN Stack Developer",
    "Computer Science Student",
  ],
  location: "Rahim Yar Khan, Punjab, Pakistan",
  email: "madilnaeem047@gmail.com",
  phone: "0324-5217874",
  github: "https://github.com/Adil0047",
  linkedin: "https://www.linkedin.com/in/adil-naeem-0a0439409/",
  resume: "/adil-naeem-cv.pdf",
  portrait: "/adil-naeem.jpg",
  summary:
    "Computer Science student at UCP with a 3.91 CGPA, building web experiences with React, Node.js, Express, and MongoDB.",
  about:
    "I work across the web stack, from focused React interfaces to Node.js, Express, and MongoDB services. I enjoy solving practical problems, debugging carefully, and improving code through collaboration and review.",
  focus:
    "Currently focused on deepening full-stack development skills while completing a B.Sc. in Computer Science at the University of Central Punjab.",
};

export const highlights = [
  { value: "3.91", label: "Current CGPA", detail: "out of 4.00" },
  { value: "2024", label: "Joined Chalo Code", detail: "core team member" },
  { value: "04", label: "Verified projects", detail: "LinkedIn + GitHub sources" },
];

export const skillGroups = [
  {
    title: "Frontend",
    description: "Interfaces and component-led web experiences.",
    skills: ["HTML", "CSS", "JavaScript", "React.js"],
  },
  {
    title: "Backend",
    description: "Server-side APIs and application data.",
    skills: ["Node.js", "Express.js", "MongoDB"],
  },
  {
    title: "Systems",
    description: "Physical computing and embedded control.",
    skills: ["C/C++", "Arduino", "Embedded Systems", "Automation & Robotics"],
  },
  {
    title: "Workflow",
    description: "Collaborative, versioned delivery.",
    skills: ["Git", "GitHub", "Debugging", "Code Review"],
  },
];

export const projects = [
  {
    id: "gta-vi-guide-platform",
    title: "GTA VI Guide Platform",
    eyebrow: "Full-stack guide platform",
    period: "Aug 2026",
    organization: "",
    location: "",
    description:
      "An in-progress GTA VI companion platform for discovering guides, browsing categories, searching content, using an interactive map, and accessing user and admin workspaces.",
    contribution:
      "Structured as a pnpm monorepo with a React client, Express API, shared validation and types, authentication, bookmarks, comments, moderation tools, and MongoDB-backed models.",
    technologies: [
      "React",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
    ],
    featured: true,
    github: "https://github.com/Adil0047/gta6-guide-platform",
    liveDemo: "",
    image: "/projects/gta6-guide-platform.jpg",
    imageAlt: "GTA VI Guide Platform hero artwork from the public project repository",
    sourceLabel: "GitHub verified",
  },
  {
    id: "autonomous-maze-solving-robot",
    title: "Autonomous Maze Solving Robot",
    eyebrow: "Embedded systems / Robotics",
    period: "Jun 2024 - Aug 2024",
    organization: "University of Central Punjab (UCP)",
    location: "",
    description:
      "An autonomous Arduino-powered robot that reads three ultrasonic sensors in real time and chooses its own route through a maze without remote control or human guidance.",
    contribution:
      "Designed the embedded decision logic, wired the Arduino-compatible board, ultrasonic sensors, motors, and driver, then tested obstacle detection and navigation behavior in real environments.",
    technologies: [
      "Arduino / Microcontrollers",
      "C / Embedded Programming",
      "Ultrasonic Sensors",
      "Sensor Integration",
      "Motor Control",
      "Pathfinding Algorithms",
      "Robotic Process Automation (RPA)",
    ],
    featured: true,
    github: "",
    liveDemo: "",
    image: "/projects/autonomous-maze-solving-robot/overview.jpg",
    imageAlt: "Top view of Adil Naeem's autonomous maze-solving robot with its Arduino board, ultrasonic sensors, wiring, and motors",
    media: [
      {
        src: "/projects/autonomous-maze-solving-robot/overview.jpg",
        alt: "Top view of the complete autonomous maze-solving robot",
        label: "Complete build",
      },
      {
        src: "/projects/autonomous-maze-solving-robot/sensors.jpg",
        alt: "Three ultrasonic sensors mounted at the front and sides of the robot",
        label: "Sensor array",
      },
      {
        src: "/projects/autonomous-maze-solving-robot/motors-and-arduino.jpg",
        alt: "Arduino board, motors, and wiring installed on the robot chassis",
        label: "Arduino & motors",
      },
      {
        src: "/projects/autonomous-maze-solving-robot/code-and-documentation.jpg",
        alt: "First page of the LinkedIn code and documentation attachment for the robot",
        label: "Code & documentation",
      },
    ],
    sourceLabel: "LinkedIn verified",
  },
  {
    id: "vicehub",
    title: "ViceHub",
    eyebrow: "MERN companion application",
    period: "Jul 2026",
    organization: "",
    location: "",
    description:
      "A GTA VI companion application foundation with account registration, login, protected routing, a user dashboard, search UI, and a secured Express backend.",
    contribution:
      "Built the React and Vite client alongside an Express and MongoDB API with JWT authentication, request validation, security middleware, and reusable client services.",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Axios",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
    ],
    featured: false,
    github: "https://github.com/Adil0047/Vicehub",
    liveDemo: "",
    image: "",
    imageAlt: "",
    sourceLabel: "GitHub verified",
  },
  {
    id: "dev-connector",
    title: "Dev-Connector",
    eyebrow: "Developer network API",
    period: "Mar 2026",
    organization: "",
    location: "",
    description:
      "A backend foundation for a developer social network, with endpoints for accounts, authentication, profiles, posts, and protected user actions.",
    contribution:
      "The verified public repository currently contains the Node.js API layer. It implements Express routes, MongoDB models, JWT authentication, validation, password hashing, and Gravatar integration; no public frontend or live deployment is included.",
    technologies: [
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "JWT",
      "bcryptjs",
      "Express Validator",
    ],
    featured: false,
    github: "https://github.com/Adil0047/Dev-Connector",
    liveDemo: "",
    image: "",
    imageAlt: "",
    sourceLabel: "GitHub verified",
  },
];

export const experience = [
  {
    company: "Chalo Code",
    role: "Core Team Member",
    period: "2024 - Present",
    location: "Rahim Yar Khan, Pakistan",
    points: [
      "Collaborate with the team to develop and refine coding solutions across projects.",
      "Troubleshoot and debug software applications to improve functionality.",
      "Contribute constructive feedback in code reviews to strengthen code quality.",
    ],
  },
];

export const education = [
  {
    qualification: "B.Sc. Computer Science",
    institution: "University of Central Punjab (UCP)",
    location: "Lahore, Pakistan",
    year: "2027",
    detail: "Current CGPA: 3.91 / 4.00",
  },
  {
    qualification: "HSSC - Pre-Medical",
    institution: "Brookfield Group of Colleges",
    location: "Rahim Yar Khan, Pakistan",
    year: "2023",
    detail: "Merit-Based Full Fee Scholarship - Principal Shahzad Qayyum",
  },
];

export const languages = ["Urdu - Native", "English - Professional"];
