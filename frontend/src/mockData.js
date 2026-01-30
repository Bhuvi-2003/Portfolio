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
    "Python",
    "Node.js",
    "FastAPI",
    "Express.js",
    "Django",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "GraphQL",
    "REST APIs"
  ],
  "Frontend Development": [
    "React",
    "JavaScript",
    "TypeScript",
    "HTML/CSS",
    "Tailwind CSS",
    "Next.js",
    "Redux"
  ],
  "DevOps & Cloud": [
    "Docker",
    "Kubernetes",
    "AWS",
    "Azure",
    "CI/CD",
    "Jenkins",
    "GitHub Actions",
    "Terraform",
    "Nginx"
  ],
  "Data Analysis": [
    "Pandas",
    "NumPy",
    "SQL",
    "Data Visualization",
    "Jupyter",
    "Machine Learning",
    "Power BI",
    "Tableau"
  ],
  "Tools & Others": [
    "Git",
    "Linux",
    "Agile/Scrum",
    "Microservices",
    "System Design",
    "API Design"
  ]
};

export const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Built a scalable e-commerce platform handling 100K+ daily users with microservices architecture. Implemented payment processing, inventory management, and real-time analytics.",
    technologies: ["Python", "FastAPI", "React", "PostgreSQL", "Redis", "Docker", "AWS"],
    github: "https://github.com/alexmorgan/ecommerce-platform",
    live: "https://demo-ecommerce.com",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=500&fit=crop"
  },
  {
    id: 2,
    title: "Real-Time Analytics Dashboard",
    description: "Developed a real-time analytics dashboard for monitoring application metrics and user behavior. Processes 10M+ events daily with sub-second latency.",
    technologies: ["Node.js", "React", "MongoDB", "WebSocket", "D3.js", "Kubernetes"],
    github: "https://github.com/alexmorgan/analytics-dashboard",
    live: "https://analytics-demo.com",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop"
  },
  {
    id: 3,
    title: "DevOps Automation Suite",
    description: "Created a comprehensive DevOps automation suite for CI/CD pipelines, infrastructure provisioning, and monitoring. Reduced deployment time by 70%.",
    technologies: ["Python", "Terraform", "Jenkins", "Docker", "Kubernetes", "AWS"],
    github: "https://github.com/alexmorgan/devops-suite",
    image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&h=500&fit=crop"
  },
  {
    id: 4,
    title: "Customer Insights Platform",
    description: "Built a data analysis platform for customer behavior insights using machine learning. Helped increase customer retention by 25% through predictive analytics.",
    technologies: ["Python", "Pandas", "FastAPI", "PostgreSQL", "Machine Learning", "React"],
    github: "https://github.com/alexmorgan/customer-insights",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop"
  },
  {
    id: 5,
    title: "Microservices API Gateway",
    description: "Designed and implemented an API gateway for microservices architecture with rate limiting, authentication, and service discovery.",
    technologies: ["Node.js", "Express", "Redis", "Docker", "Nginx", "JWT"],
    github: "https://github.com/alexmorgan/api-gateway",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop"
  },
  {
    id: 6,
    title: "Data Pipeline Framework",
    description: "Developed a reusable data pipeline framework for ETL operations, data validation, and transformation with support for multiple data sources.",
    technologies: ["Python", "Apache Airflow", "PostgreSQL", "S3", "Pandas"],
    github: "https://github.com/alexmorgan/data-pipeline",
    image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800&h=500&fit=crop"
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
