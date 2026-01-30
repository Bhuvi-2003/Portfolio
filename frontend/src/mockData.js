// Portfolio data for Bhawesh Kumar Singh

export const personalInfo = {
  name: "Bhawesh Kumar Singh",
  title: "Software Developer",
  tagline: "Full-Stack Developer | Backend Engineer | Java & Spring Boot Specialist",
  bio: "Software engineering graduate with hands-on experience in full-stack development, algorithms, and responsive web design. Adept at building scalable applications and solving real-world problems through clean, efficient code.",
  location: "Bengaluru, India",
  email: "bhawesh0100@gmail.com",
  phone: "+91 8252122567",
  github: "https://github.com/bhawesh0100",
  linkedin: "https://linkedin.com/in/bhawesh-kumar-singh",
  twitter: "https://twitter.com/bhawesh0100",
  resumeUrl: "https://customer-assets.emergentagent.com/job_3b98a4fd-e44d-40b1-b673-100e0df1f00e/artifacts/7ads0pkk_Bhawesh%20Resume.pdf"
};

export const aboutMe = {
  description: "I'm a software engineering graduate with hands-on experience in full-stack development, algorithms, and responsive web design. My expertise spans across backend development with Java and Spring Boot, full-stack web applications, and building scalable solutions. I'm passionate about solving real-world problems through clean, efficient code and delivering exceptional user experiences.",
  highlights: [
    "Bachelor of Engineering in Computer Science (CGPA: 8.19/10)",
    "Experience in full-stack development with Spring Boot and React",
    "Developed scalable web applications and REST APIs",
    "Strong foundation in Data Structures and Algorithms"
  ],
  education: {
    degree: "Bachelor of Engineering",
    institution: "Bangalore Technological Institute",
    duration: "2021 - 2025",
    cgpa: "8.19/10"
  }
};

export const skills = {
  "Backend Development": [
    "Java",
    "Spring Boot",
    "REST API",
    "Servlets",
    "JSP"
  ],
  "Frontend Development": [
    "React",
    "HTML",
    "CSS",
    "JavaScript",
    "Responsive Design"
  ],
  "Databases": [
    "MySQL",
    "SQL",
    "XAMPP"
  ],
  "Programming Languages": [
    "Java",
    "Python",
    "PHP"
  ],
  "Tools & Technologies": [
    "Git",
    "GitHub",
    "GIS Tools",
    "Project Management",
    "Quality Assurance"
  ],
  "Core Competencies": [
    "Data Structures",
    "Algorithms",
    "Full-Stack Development",
    "Web Development",
    "Geospatial Analysis"
  ]
};

export const projects = [
  {
    id: 1,
    title: "Doctor-Patient Portal",
    description: "Developed a comprehensive Doctor-Patient Portal using Java, JSP, Servlets, and MySQL to manage users and appointments efficiently. Implemented secure login authentication and role-based access control for admins, doctors, and patients, ensuring data privacy and seamless user experience.",
    technologies: ["Java", "JSP", "Servlets", "MySQL", "Authentication", "Role-Based Access"],
    github: "https://github.com/bhawesh0100/doctor-patient-portal",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=500&fit=crop"
  },
  {
    id: 2,
    title: "Client Management System",
    description: "Designed and programmed a Client Management System using XAMPP, HTML, CSS, and PHP, enabling efficient client data management. Implemented secure authentication, CRUD operations, and responsive UI, enhancing usability and accessibility for business operations.",
    technologies: ["PHP", "HTML", "CSS", "XAMPP", "MySQL", "CRUD Operations"],
    github: "https://github.com/bhawesh0100/client-management-system",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop"
  },
  {
    id: 3,
    title: "Web Application with Spring Boot & React",
    description: "Built scalable web applications using Spring Boot for backend REST APIs and React for frontend interfaces. Improved user experience and application performance through effective front-end implementation and optimized API design.",
    technologies: ["Spring Boot", "React", "REST API", "Java", "JavaScript"],
    github: "https://github.com/bhawesh0100/springboot-react-app",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop"
  },
  {
    id: 4,
    title: "Responsive Web Applications",
    description: "Created and deployed multiple responsive web applications using modern frameworks for smooth user experience. Linked frontend interfaces with backend systems to ensure full functionality and coordinated with teams to align design and development efforts.",
    technologies: ["HTML", "CSS", "JavaScript", "Responsive Design", "Modern Frameworks"],
    github: "https://github.com/bhawesh0100/responsive-web-apps",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&h=500&fit=crop"
  }
];

export const experience = [
  {
    id: 1,
    company: "TechCorp Solutions",
    position: "Senior Software Engineer",
    duration: "Jan 2022 - Present",
    location: "San Francisco, CA",
    description: "Leading backend development for enterprise SaaS platform serving 500K+ users. Architected microservices migration and implemented DevOps best practices.",
    achievements: [
      "Led team of 5 engineers in migrating monolithic application to microservices",
      "Reduced API response time by 60% through optimization and caching strategies",
      "Implemented CI/CD pipeline reducing deployment time from hours to minutes"
    ]
  },
  {
    id: 2,
    company: "DataFlow Inc.",
    position: "Full-Stack Developer",
    duration: "Mar 2020 - Dec 2021",
    location: "Remote",
    description: "Developed full-stack applications and data analysis tools for financial services clients. Built scalable APIs and interactive dashboards.",
    achievements: [
      "Built real-time analytics dashboard processing 10M+ daily transactions",
      "Developed automated data pipeline reducing manual work by 80%",
      "Improved application performance by 45% through code optimization"
    ]
  },
  {
    id: 3,
    company: "StartupXYZ",
    position: "Backend Developer",
    duration: "Jun 2018 - Feb 2020",
    location: "New York, NY",
    description: "Built backend infrastructure for mobile application startup. Implemented REST APIs, database design, and AWS cloud deployment.",
    achievements: [
      "Designed and implemented scalable REST API serving 50K+ daily active users",
      "Set up AWS infrastructure with auto-scaling and load balancing",
      "Reduced infrastructure costs by 35% through resource optimization"
    ]
  }
];

export const certifications = [
  {
    id: 1,
    name: "AWS Certified Solutions Architect - Professional",
    issuer: "Amazon Web Services",
    date: "2023",
    credentialId: "AWS-PSA-12345",
    icon: "Cloud"
  },
  {
    id: 2,
    name: "Certified Kubernetes Administrator (CKA)",
    issuer: "Cloud Native Computing Foundation",
    date: "2023",
    credentialId: "CKA-67890",
    icon: "Container"
  },
  {
    id: 3,
    name: "MongoDB Certified Developer",
    issuer: "MongoDB University",
    date: "2022",
    credentialId: "MONGO-DEV-11223",
    icon: "Database"
  },
  {
    id: 4,
    name: "Professional Scrum Master I (PSM I)",
    issuer: "Scrum.org",
    date: "2022",
    credentialId: "PSM-44556",
    icon: "Award"
  },
  {
    id: 5,
    name: "Python for Data Science",
    issuer: "IBM",
    date: "2021",
    credentialId: "IBM-DS-78901",
    icon: "BarChart"
  },
  {
    id: 6,
    name: "Docker Certified Associate",
    issuer: "Docker Inc.",
    date: "2021",
    credentialId: "DCA-23456",
    icon: "Package"
  }
];
