/* Centralized data derived from resume for single source of truth.
   Updating here propagates to all pages. */

const PROFILE = {
  name: "Mohd Saddam",
  role: "Java Developer • Full-Stack Developer",
  email: "heymohdsaddam@gmail.com",
  phone: "+91 9161596155",
  location: "Delhi, India",
  summary:
    "MCA graduate from Jamia Millia Islamia with strong foundations in Java, Data Structures & Algorithms, Spring Boot, and full-stack web development. Experienced in building real-time MERN applications and currently focused on scalable Java backend systems, REST APIs, persistence, security, and cloud-native development. Seeking Software Development Engineer opportunities.",
  links: {
    github: "https://github.com/heymohdsaddam",
    linkedin: "https://www.linkedin.com/in/heymohdsaddam/",
  },
  education: [
    {
      program: "MCA – Jamia Millia Islamia",
      cgpa: "8.58",
      year: "2026",
    },
    { program: "BCA – SSDC Kanpur (CSJMU)", perc: "73.75%", year: "2020" },
    {
      program: "Senior Secondary (XII) – SGVP Inter College (UP Board)",
      perc: "84%",
      year: "2017",
    },
    {
      program: "Secondary (X) – SGVP Inter College (UP Board)",
      perc: "82%",
      year: "2015",
    },
  ],
  skills: {
    languages: ["Java", "Python", "C", "C++"],
    java: [
      "Core Java",
      "Maven",
      "Gradle",
      "JUnit",
      "JDBC",
      "Servlets and JSP",
      "Hibernate",
      "Spring Framework",
      "Spring JDBC",
      "Spring Data JPA",
      "Spring Security",
      "JWT",
      "OAuth2",
      "Log4j",
    ],
    web: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
    ],
    backend: [
      "Node.js",
      "Express.js",
      "REST API and Web Services",
      "Spring REST API Using Spring Boot",
      "Spring Boot MVC",
      "Microservices",
      "Spring Boot + Kafka",
    ],
    databases: ["MySQL", "MongoDB"],
    devops: [
      "Docker for Java Developers",
      "Cloud Deployment",
      "Linux",
      "Ansible",
      "Jenkins",
      "Terraform",
    ],
    ai: [
      "Spring AI",
      "DeepSeek Open Source Using Ollama and Spring AI",
    ],
    tools: ["Git", "GitHub", "Mongoose", "Cloudinary", "Render", "VS Code"],
    core: [
      "DSA",
      "OOP",
      "Problem Solving",
      "SDLC",
      "ORM Concepts",
      "What Is an ORM Tool?",
    ],
    coursework: [
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "Software Engineering",
    ],
  },
  projects: [
    {
      title: "Valexia — Data-Driven Technical Interview Platform",
      slug: "valexia",
      category: "fullstack",
      description:
        "MERN-based platform for real-time technical interviews with collaborative coding, video calls, analytics, chat, and anti-cheat workflows.",
      tech: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Socket.IO",
        "Clerk",
        "Stream SDK",
        "Judge0",
      ],
      links: {
        repo: "https://github.com/heymohdsaddam/Valexia",
        live: "https://valexia.onrender.com",
      },
      thumb: "assets/img/valexia-3d.png",
      details:
        "A comprehensive platform facilitating real-time coding interviews, video calls, collaboration tools, and anti-cheat mechanisms.",
      features: [
        "Real-time coding & video interviews",
        "Collaborative environment",
        "Interview analytics & reporting",
        "Anti-cheat mechanisms",
        "SaaS architecture",
      ],
    },
    {
      title: "StayNest — Airbnb-Style Web App",
      slug: "staynest",
      category: "fullstack",
      description:
        "Full-stack accommodation platform with authentication, listings, image uploads, and reviews.",
      tech: ["Node.js", "Express.js", "MongoDB Atlas", "Cloudinary", "Render"],
      links: {
        repo: "https://github.com/heymohdsaddam/airbnb-clone",
        live: "https://staynest-qfkg.onrender.com/",
      },
      thumb: "assets/img/staynest-3d.png",
      details:
        "A feature-rich booking platform allowing users to list properties, book stays, and leave reviews, deployed on Render.",
      features: [
        "User authentication & authorization",
        "Property listings with image uploads (Cloudinary)",
        "Review and rating system",
        "Responsive design",
        "Cloud database integration",
      ],
    },
    {
      title: "CyGuard — Cyber Security Management System",
      slug: "cyguard",
      category: "security",
      description:
        "Backend system for security policies, vulnerability tracking, and compliance management.",
      tech: ["Node.js", "Express.js", "MongoDB"],
      links: {
        repo: "https://github.com/heymohdsaddam/Cyber-Security-Management-System",
        live: "#",
      },
      thumb: "assets/img/cyguard-3d.png",
      details:
        "A backend solution designed to manage an organization's security posture through policy enforcement and vulnerability tracking.",
      features: [
        "Security policy management",
        "Vulnerability tracking & logging",
        "Compliance monitoring",
        "Role-based access",
        "Reporting modules",
      ],
    },
    {
      title: "Portfolio Website",
      slug: "portfolio",
      category: "web",
      description:
        "Responsive personal portfolio built using HTML, CSS, and JavaScript to showcase skills and projects.",
      tech: ["HTML", "CSS", "JavaScript"],
      links: {
        repo: "https://github.com/heymohdsaddam/heymohdsaddam.github.io",
        live: "https://mdsddm.github.io",
      },
      thumb: "assets/img/profile-1024.png",
      details:
        "The personal portfolio site you are currently viewing, designed for performance and accessibility.",
      features: [
        "Responsive layout",
        "Dark/Light theme toggle",
        "Project showcase",
        "Dynamic content loading",
        "SEO optimized",
      ],
    },
  ],
  certifications: [
    { title: "Python Certification – BTPS" },
    { title: "Web Designing Certification – HIGHPROSOFT" },
    { title: "C Programming Workshop" },
  ],
  coursework: [
    "Data Structures & Algorithms",
    "DBMS",
    "Operating Systems",
    "Computer Networks",
    "Software Engineering",
  ],
};
