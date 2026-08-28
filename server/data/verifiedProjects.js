const verifiedProjects = [
  {
    title: "GTA VI Guide Platform",
    description:
      "An in-progress GTA VI companion platform for discovering guides, browsing categories, searching content, using an interactive map, and accessing user and admin workspaces.",
    category: "Full-stack guide platform",
    period: "Aug 2026",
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
    github: "https://github.com/Adil0047/gta6-guide-platform",
    image: "/projects/gta6-guide-platform.jpg",
    imageAlt: "GTA VI Guide Platform hero artwork from the public project repository",
    sourceLabel: "GitHub verified",
    featured: true,
  },
  {
    title: "Autonomous Maze Solving Robot",
    description:
      "An autonomous Arduino-powered robot that reads three ultrasonic sensors in real time and chooses its own route through a maze without remote control or human guidance.",
    category: "Embedded systems / Robotics",
    period: "Jun 2024 - Aug 2024",
    organization: "University of Central Punjab (UCP)",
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
    featured: true,
  },
  {
    title: "ViceHub",
    description:
      "A GTA VI companion application foundation with account registration, login, protected routing, a user dashboard, search UI, and a secured Express backend.",
    category: "MERN companion application",
    period: "Jul 2026",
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
    github: "https://github.com/Adil0047/Vicehub",
    sourceLabel: "GitHub verified",
    featured: false,
  },
  {
    title: "Dev-Connector",
    description:
      "A backend foundation for a developer social network, with endpoints for accounts, authentication, profiles, posts, and protected user actions.",
    category: "Developer network API",
    period: "Mar 2026",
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
    github: "https://github.com/Adil0047/Dev-Connector",
    sourceLabel: "GitHub verified",
    featured: false,
  },
];

export default verifiedProjects;
