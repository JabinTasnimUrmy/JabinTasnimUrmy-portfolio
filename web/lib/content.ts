import type { Certification, Degree, Metric, NavItem, Project, Role, SkillGroup } from "./types";

export const site = {
  name: "Jabin Urmy",
  fullName: "Jabin Tasnim Khan Urmy",
  location: "Luxembourg",
  email: "jabin.tasnim.urmy@gmail.com",
  github: "https://github.com/JabinTasnimUrmy",
  linkedin: "https://www.linkedin.com/in/jabin-tasnim-khan-urmy",
  url: "https://jabintasnimurmy.com",
  /** Repository of this website. Change it if you publish the code under another name. */
  repo: "https://github.com/JabinTasnimUrmy/JabinTasnimUrmy-portfolio",
  roles: [
    "Software Engineer",
    "Data Engineer",
    "Cloud & DevOps Engineer",
    "AI / ML Engineer",
    "Full-Stack Developer",
    "Application Support Engineer",
  ],
  lede:
    "I build reliable software, from a C++20 optimisation solver on an HPC cluster to data pipelines, support automation and full-stack web applications.",
};

export const nav: NavItem[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export const metrics: Metric[] = [
  { value: "3+", label: "Years in tech", detail: "Software Development · Data Analytics · Enterprise IT Support" },
  { value: "25+", label: "Technical projects", detail: "Software, AI/ML, Data, DevOps and HPC" },
  { value: "20+", label: "Technologies & tools", detail: "Python · SQL · Power BI · Azure · Docker · GitLab CI/CD" },
  { value: "4", label: "Roles in Luxembourg", detail: "University of Luxembourg · SnT · RTL Group" },
];

export const aboutLead = "Building reliable software, intelligent systems, and data-driven solutions.";

export const about: string[] = [
  "I'm a software engineer pursuing a Master's in High Performance Computing at the University of Luxembourg, with professional experience spanning software development, data analytics, enterprise IT, and applied research.",
  "Currently at RTL Group, I work with enterprise applications, incident management and workflow automation. Previously, at SnT, I developed a C++ optimisation solver and ran large-scale experiments on HPC infrastructure.",
  "Beyond my professional roles, I build projects across full-stack development, data engineering, AI/ML, cloud and DevOps. I enjoy turning complex technical challenges into practical, maintainable solutions.",
];

export const focusAreas = [
  "Software Engineering",
  "Data Engineering & Analytics",
  "Cloud & DevOps",
  "AI & Machine Learning",
  "Full-Stack Development",
  "HPC & Parallel Computing",
];

export const roles: Role[] = [
  {
    id: "rtl",
    title: "Applications Global Support Trainee",
    org: "RTL Group",
    place: "Luxembourg",
    start: "2026-09",
    logo: "/images/rtl.png",
    summary:
      "Support for business-critical enterprise applications in an international media group, with a focus on ticket handling, access management and automation.",
    highlights: [
      "Handle incidents, service requests and access requests in ServiceNow and follow each ticket through to closure with application owners.",
      "Support user-account management and account lifecycle processes for enterprise applications, including Azure-connected services.",
      "Automated ServiceNow FQA/RQA ticket workflows and incoming-ticket checks to remove repetitive manual steps.",
      "Built a Power BI dashboard integrated with Power Automate that monitors the health of automated flows in development and production.",
      "Support business users of SAP S/4HANA, Kyriba and SAP Financial Consolidation and coordinate fixes with application owners.",
    ],
    stack: ["ServiceNow", "Power Automate", "Power BI", "Microsoft 365", "SAP S/4HANA", "Kyriba"],
  },
  {
    id: "pcog",
    title: "Software Development & Optimization Engineer",
    org: "SnT, Parallel Computing and Optimisation Group (PCOG)",
    place: "University of Luxembourg",
    start: "2026-03",
    end: "2026-08",
    logo: "/images/snt.jpg",
    summary:
      "Master's thesis work supervised by Prof. Grégoire Danoy: a genetic algorithm for the electric pickup-and-delivery problem with transfers.",
    highlights: [
      "Designed and implemented a C++20 genetic algorithm for a complex electric vehicle routing and scheduling problem, integrating constraint handling, local search, repair mechanisms and Gurobi-based mathematical optimization.",
      "Implemented an OpenMP-based island model and automated multi-seed experiments on the Iris HPC cluster, achieving up to 27.9× experimental throughput across 28 CPU cores.",
      "Evaluated solutions across 417 benchmark instances, building reproducible experiments and independent validation routines to verify feasibility, solution quality and consistency.",
      "Integrated genetic algorithms with mixed-integer linear programming (MILP), using warm starts to improve solutions and compare heuristic results against proven optimal solutions.",
    ],
    stack: ["C++20", "OpenMP", "Gurobi", "Python", "SLURM", "Linux", "Git"],
  },
  {
    id: "tto",
    title: "Junior Data Analyst",
    org: "SnT Technology Transfer Office & Open Source Programme Office",
    place: "University of Luxembourg",
    start: "2025-03",
    end: "2026-02",
    logo: "/images/snt.jpg",
    summary: "Data management, integration and reporting for technology-transfer, IP and open-source records.",
    highlights: [
      "Built REST API integrations and Python/SQL ETL pipelines between internal platforms, with Azure and Power Platform workflows for validation, monitoring and notifications.",
      "Maintained and validated the relational databases behind reporting; ran consistency checks on sensitive FOSS and IP records for audit readiness.",
      "Produced Power BI and Excel reports and KPI summaries, and was the first point of contact for researchers on data submissions.",
    ],
    stack: ["Python", "SQL", "REST APIs", "Power Platform", "Azure", "Power BI", "Excel/VBA"],
  },
  {
    id: "qa",
    title: "Quality Assurance Test Engineer",
    org: "University of Luxembourg",
    place: "Luxembourg",
    start: "2024-11",
    end: "2025-02",
    logo: "/images/unilu.png",
    summary: "Testing and validation of Python command-line tools used for research metrics.",
    highlights: [
      "Ran functional and acceptance tests, reproduced and documented defects for developers, and validated analytical outputs.",
      "Improved user documentation and the reproducibility of the tools under test.",
    ],
    stack: ["Python", "Testing", "Documentation"],
  },
  {
    id: "bizcope",
    title: "Software Developer",
    org: "Bizcope BD",
    place: "Dhaka, Bangladesh",
    start: "2023-09",
    end: "2024-08",
    logo: "/images/bizcope.png",
    summary: "Full-stack development of database-backed web applications, front end and back end, from requirements to deployment.",
    highlights: [
      "Built an e-commerce application with product management, cart, order processing, payment-gateway integration and inventory tracking.",
      "Built a CRM for customer inquiries, lead tracking and follow-up automation, and a marketing-analytics dashboard for campaign KPIs.",
      "Wrote SQL queries and REST APIs and handled debugging, testing, deployment and documentation with business stakeholders.",
    ],
    stack: ["PHP", "Laravel", "JavaScript", "MySQL", "REST APIs"],
  },
  {
    id: "nsu",
    title: "Undergraduate Teaching Assistant",
    org: "North South University",
    place: "Dhaka, Bangladesh",
    start: "2021-09",
    end: "2023-06",
    logo: "/images/nsu.png",
    summary: "Tutorials and lab sessions for undergraduate programming and data-structures courses.",
    highlights: [
      "Taught C and C++ fundamentals in tutorials and hands-on labs.",
      "Guided students through debugging and algorithm design; graded assignments with structured feedback.",
    ],
    stack: ["C", "C++", "Data Structures"],
  },
];

export const projects: Project[] = [
  {
    id: "portfolio",
    title: "This portfolio",
    tagline: "Built with Next.js, TypeScript & Go",
    summary:
      "I built this site with Next.js and TypeScript, adding project search, a command palette and iOS-style spring animations. The contact form runs through a Go API that validates requests, limits spam and stores messages in MongoDB. GitHub Actions runs automated tests on every push.",
    categories: ["fullstack", "devops"],
    stack: ["Next.js", "TypeScript", "React", "Go", "MongoDB", "Docker", "GitHub Actions", "Vitest"],
    href: site.repo,
    badge: "New",
    featured: true,
  },
  {
    id: "repofinder",
    title: "RepoFinder AI",
    summary:
      "Full-stack search app: a Llama 3 reasoning agent turns a natural-language idea into GitHub search queries, and a Sentence Transformer verifies and ranks the results. Flask REST backend, JavaScript front end, GitHub REST API.",
    categories: ["ai", "fullstack"],
    stack: ["Python", "Flask", "Llama 3", "Sentence Transformers", "JavaScript", "GitHub API"],
    href: "https://github.com/JabinTasnimUrmy/my-projects/tree/main/repofinder-chatbot",
    media: { src: "/videos/repofinder-demo.gif", alt: "RepoFinder AI demo" },
    featured: true,
  },
  {
    id: "omb",
    title: "HPC Regression Testing of MPI Communication",
    summary:
      "Automated ReFrame regression suite running OSU Micro-Benchmarks (latency and bandwidth) across compilation environments, intranode and internode, on the Iris cluster. Found 2–3× latency differences between software-build environments.",
    categories: ["hpc"],
    stack: ["ReFrame", "OSU Micro-Benchmarks", "MPI", "EasyBuild", "EESSI", "Python"],
    href: "https://github.com/JabinTasnimUrmy/HPC_OMB_Regression_Tests",
    media: { src: "/images/aion_performance.png", alt: "MPI benchmark results" },
    featured: true,
  },
  {
    id: "gitlab",
    title: "GitLab CI/CD Infrastructure Automation",
    summary:
      "Self-hosted GitLab provisioned with Vagrant and Ansible, plus a four-stage build, test and deploy pipeline for a Java Maven application using GitLab Runner and Docker.",
    categories: ["devops"],
    stack: ["GitLab CI/CD", "Ansible", "Vagrant", "Docker", "Maven"],
    href: "https://github.com/JabinTasnimUrmy/gitlab-ci-infrastructure-automation",
    media: { src: "/images/image-2.png", alt: "GitLab infrastructure diagram" },
  },
  {
    id: "e4l",
    title: "End-to-End CI/CD for a Full-Stack App",
    summary:
      "Development, staging and production environments for a React, Spring Boot, MariaDB and Nginx application, automated with GitLab CI/CD, Docker Compose and Ansible.",
    categories: ["devops", "fullstack"],
    stack: ["React", "Spring Boot", "MariaDB", "Nginx", "Docker Compose", "Ansible"],
    href: "https://github.com/JabinTasnimUrmy/Software_Development_Environments_Course_Project_CI-CD_Pipeline_E4L",
    media: { src: "/images/image-1.png", alt: "CI/CD pipeline architecture" },
    badge: "Team of two",
  },
  {
    id: "violence",
    title: "Real-Time Violence Detection",
    summary:
      "Fine-tuned an R(2+1)D-18 video model on RWF-2000 with two-phase training, differential learning rates, cosine annealing and mixed precision; tensor-caching data pipeline and real-time webcam inference.",
    categories: ["ai"],
    stack: ["PyTorch", "R(2+1)D-18", "OpenCV", "AMP"],
    href: "https://github.com/JabinTasnimUrmy/my-projects/tree/main/violence-detector",
    media: { src: "/videos/violence-demo.gif", alt: "Violence detection demo" },
  },
  {
    id: "lipreading",
    title: "Real-Time Lip Reading",
    summary:
      "CNN + bidirectional LSTM trained with CTC loss in PyTorch to turn lip movements into text, with preprocessing, training and evaluation scripts and live webcam inference.",
    categories: ["ai"],
    stack: ["PyTorch", "CNN", "BiLSTM", "CTC"],
    href: "https://github.com/JabinTasnimUrmy/my-projects/tree/main/lip_reading_project",
    media: { src: "/images/Lip_reading.jpg", alt: "Lip reading demo" },
  },
  {
    id: "spacecraft",
    title: "Spacecraft Detection & Segmentation",
    summary:
      "Two-stage computer-vision pipeline for the SPARK 2024 challenge: YOLO11-Small detection followed by SegFormer-B1 segmentation of spacecraft bodies and solar panels.",
    categories: ["ai"],
    stack: ["YOLO11", "SegFormer", "PyTorch"],
    href: "https://github.com/JabinTasnimUrmy/spacecraft_eta25/tree/stefano",
    media: { src: "/images/spacecraft.png", alt: "Spacecraft segmentation output" },
    badge: "Team of two",
  },
  {
    id: "housing",
    title: "Housing Data Visualization",
    summary:
      "Interactive React and D3.js dashboard for exploring housing-market data, with linked views and real-time brushing and selection.",
    categories: ["fullstack", "data"],
    stack: ["React", "D3.js", "JavaScript"],
    href: "https://github.com/JabinTasnimUrmy/Housing-Data-Interactive-Visualization",
    media: { src: "/videos/demo.gif", alt: "Housing visualization demo" },
  },
  {
    id: "vast",
    title: "VAST Challenge 2022 Visual Analytics",
    summary:
      "Full-stack visual analytics app with a D3.js front end, Node.js/Express API and PostgreSQL/PostGIS database for exploring urban data through linked views.",
    categories: ["fullstack", "data"],
    stack: ["D3.js", "Node.js", "Express", "PostgreSQL", "PostGIS"],
    href: "https://github.com/JabinTasnimUrmy/VAST-Challenge-2022-MC3-Project/tree/main",
    media: { src: "/images/image-3.png", alt: "VAST Challenge application" },
  },
  // Private course repositories (available on request)
  p("bfs", "Big Graph Processing with OpenMP", "Hybrid top-down/bottom-up BFS with dynamic direction switching for graphs with hundreds of millions of edges.", ["hpc"], ["C++", "OpenMP"]),
  p("maze", "Parallel Maze Pathfinding with MPI", "Three MPI domain decompositions for distributed pathfinding, benchmarked for communication and scalability trade-offs on an HPC cluster.", ["hpc"], ["C", "MPI"]),
  p("scan", "Parallel Prefix-Sum with CUDA", "GPU prefix-sum and find-repeats primitives built on it.", ["hpc"], ["CUDA"]),
  p("matmul", "Tiled Matrix Multiplication with CUDA", "Shared-memory tiling to cut global-memory traffic in matrix multiplication.", ["hpc"], ["CUDA"]),
  p("mapreduce", "Word & Pair Counting: MapReduce and Spark", "Hadoop MapReduce jobs in Java with regex filtering and scalability tests, re-implemented with Spark RDDs in Scala.", ["data"], ["Hadoop", "Java", "Spark", "Scala"]),
  p("var", "Monte Carlo VaR/CVaR in Spark", "Distributed Monte Carlo simulation of portfolio risk metrics (VaR and CVaR).", ["data"], ["Spark", "Scala"]),
  p("taxi", "NYC Taxi Geospatial Analysis", "Borough-level statistics and anomalous trip-duration detection on large geospatial data.", ["data"], ["Spark", "Geospatial"]),
  p("graphx", "Social Network Graph Analysis", "PageRank and connected components on the Marvel social network with Spark GraphX.", ["data"], ["Spark GraphX"]),
  p("mllib", "Spark MLlib Suite", "Heart-disease classification with CrossValidator, weather regression, ALS music recommender, LSA on 40k+ Wikipedia articles and K-Means outliers on 14M sensor readings.", ["data", "ai"], ["Spark MLlib", "Scala"]),
  p("hand", "Hand-Raise Detection", "Real-time detection with OpenCV and MediaPipe using a wrist-above-elbow heuristic and persistent labels.", ["ai"], ["OpenCV", "MediaPipe"]),
];

function p(id: string, title: string, summary: string, categories: Project["categories"], stack: string[]): Project {
  return { id, title, summary, categories, stack, badge: "Private repo" };
}

export const skills: SkillGroup[] = [
  { id: "lang", label: "Languages", items: ["Python", "C++20", "C", "TypeScript", "JavaScript", "Go", "SQL", "Java", "Scala", "PHP", "Bash"] },
  { id: "web", label: "Web & services", items: ["Next.js", "React", "Node.js", "Express", "Laravel", "Flask", "REST APIs", "MongoDB", "PostgreSQL", "MySQL"] },
  { id: "hpc", label: "HPC", items: ["OpenMP", "MPI", "CUDA", "SLURM", "ReFrame", "OSU Benchmarks", "Profiling", "Chapel"] },
  { id: "ops", label: "DevOps", items: ["Docker", "Docker Compose", "GitHub Actions", "GitLab CI/CD", "Ansible", "Vagrant", "Kubernetes", "Linux", "Git"] },
  { id: "data", label: "Data", items: ["ETL", "Power BI", "Power Automate", "Apache Spark", "Hadoop", "Excel/VBA", "Azure", "PostGIS"] },
  { id: "ai", label: "AI / ML", items: ["PyTorch", "Computer Vision", "OpenCV", "YOLO", "SegFormer", "LLM apps", "Sentence Transformers", "Spark MLlib"] },
  { id: "opt", label: "Optimisation", items: ["Genetic & memetic algorithms", "Island models", "MILP (Gurobi)", "Statistical testing"] },
  { id: "eng", label: "Practices", items: ["Testing & validation", "Reproducibility", "ServiceNow / ITSM", "Documentation", "Code review", "Agile"] },
];

export const degrees: Degree[] = [
  {
    degree: "Master in High Performance Computing",
    school: "University of Luxembourg",
    href: "https://www.uni.lu/fstm-en/study-programs/master-in-high-performance-computing/",
    period: "Sep 2024 – expected Feb 2027",
    logo: "/images/unilu.png",
    notes: [
      "Thesis defended August 2026: A Genetic Algorithm for the Electric Pickup and Delivery Problem with Transfers.",
      "Modules include parallel programming, GPU programming, big data analytics, distributed systems, computer vision and software engineering environments.",
    ],
  },
  {
    degree: "BSc Computer Science and Engineering",
    school: "North South University, Dhaka",
    href: "https://www.northsouth.edu/",
    period: "Sep 2019 – Aug 2023",
    logo: "/images/nsu.png",
    notes: ["GPA 3.77/4.00, Magna Cum Laude.", "Sports programmer in the NSU Problem Solvers club (competitive programming)."],
  },
];

export const certifications: Certification[] = [
  { name: "Google IT Support", issuer: "Google", logo: "/images/certs/google.png", date: "Oct 2025" },
  { name: "DevOps, Cloud, and Agile Foundations", issuer: "IBM", logo: "/images/certs/ibm.png", date: "Sep 2025" },
  { name: "Introduction to Containers w/ Docker, Kubernetes & OpenShift", issuer: "IBM", logo: "/images/certs/ibm.png", date: "Sep 2025" },
  { name: "Developing AI Applications with Python and Flask", issuer: "IBM", logo: "/images/certs/ibm.png", date: "Sep 2025" },
  { name: "Application Development using Microservices and Serverless", issuer: "IBM", logo: "/images/certs/ibm.png", date: "Sep 2025" },
  { name: "Getting Started with Accelerated Computing in CUDA C/C++", issuer: "NVIDIA", logo: "/images/certs/nvidia.png", date: "Jul 2025" },
  { name: "The Complete Full-Stack Web Development Bootcamp", issuer: "Udemy", logo: "/images/certs/udemy.png", date: "Jul 2025" },
];
