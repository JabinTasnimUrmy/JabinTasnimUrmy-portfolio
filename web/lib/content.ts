import type { Certification, Degree, Metric, NavItem, Project, Role, SkillGroup } from "./types";

export const site = {
  name: "Jabin Urmy",
  fullName: "Jabin Tasnim Khan Urmy",
  location: "Luxembourg",
  email: "jabin.tasnim.urmy@gmail.com",
  github: "https://github.com/JabinTasnimUrmy",
  linkedin: "https://www.linkedin.com/in/jabin-tasnim-khan-urmy",
  url: "https://jabintasnimurmy.com",
  /** Repository of this website. */
  repo: "https://github.com/JabinTasnimUrmy/JabinTasnimUrmy-portfolio",
  cv: "/files/Jabin_Urmy_CV.pdf",
  roles: [
    "Software Engineer",
    "Data Engineer",
    "Cloud & DevOps Engineer",
    "AI / ML Engineer",
    "Full-Stack Developer",
    "Application Support Engineer",
  ],
  lede:
    "I automate workflows and build data pipelines, Power BI dashboards and web applications. I'm finishing a Master's in High Performance Computing at the University of Luxembourg.",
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
  { value: "35+", label: "Technical projects", detail: "Software, AI/ML, Data, DevOps and HPC" },
  { value: "60+", label: "Technologies & tools", detail: "Python · SQL · Power BI · Azure · Docker · GitLab CI/CD" },
  { value: "4", label: "Roles in Luxembourg", detail: "University of Luxembourg · SnT · RTL Group" },
];

export const about: string[] = [
  "I'm a software engineer pursuing a Master's in High Performance Computing at the University of Luxembourg, with professional experience spanning software development, data analytics, enterprise IT, and applied research.",
  "Currently at RTL Group, I automate support workflows, build Power BI dashboards and support enterprise applications. Previously, at SnT, I developed a C++ optimisation solver and ran large-scale experiments on HPC infrastructure.",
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
      "Automation, Power BI reporting and support for business-critical enterprise applications in an international media group.",
    highlights: [
      "Automated ServiceNow FQA/RQA ticket workflows and incoming-ticket checks to remove repetitive manual steps.",
      "Built a Power BI dashboard integrated with Power Automate that monitors the health of automated flows in development and production.",
      "Handle incidents, service requests and access requests in ServiceNow and follow each ticket through to closure with application owners.",
      "Support business users of SAP S/4HANA, Kyriba and SAP Financial Consolidation and coordinate fixes with application owners.",
      "Support user-account management and account lifecycle processes for enterprise applications, including Azure-connected services.",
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
    id: "disclosure",
    title: "Financial Disclosure Intelligence",
    summary:
      "AI analyst for the official reports of 100 large listed companies. It plans its own research with seven tools, writes a short brief with a source for every sentence and checks each one before showing it. In the final test it answered 173 of 175 questions correctly and none wrongly.",
    categories: ["ai", "data", "fullstack"],
    stack: ["Python", "Databricks", "RAG", "LLM (GPT OSS 120B)", "FastAPI", "PySpark", "Docker", "GitHub Actions"],
    href: "https://github.com/JabinTasnimUrmy/financial-disclosure-intelligence",
    demo: "https://jabintasnimurmy.github.io/financial-disclosure-intelligence/",
    media: { src: "/images/financial_disclosure.webp", alt: "A finished brief about Intel with sources and evidence" },
    badge: "New",
    featured: true,
  },
  {
    id: "funds",
    title: "Investment Fund Data Platform",
    summary:
      "Data platform that shows what investment funds own and where too much money sits in one place. An Airflow workflow cleans 5.6 million holdings with PySpark, loads them into PostgreSQL and builds the reporting tables with dbt in about two minutes on a laptop. 26 data tests check the result.",
    categories: ["data"],
    stack: ["Apache Airflow", "PySpark", "dbt", "PostgreSQL", "SQL", "Python", "Streamlit", "Docker"],
    href: "https://github.com/JabinTasnimUrmy/investment-fund-data-platform",
    media: { src: "/images/investment_funds.webp", alt: "Shock test page showing which funds lose most if a share price falls" },
    badge: "New",
    featured: true,
  },
  {
    id: "devsecops",
    title: "Azure DevSecOps Pipeline",
    summary:
      "Release pipeline that takes a Python service from a code change to production on a test Kubernetes cluster in Azure. Tests and three Trivy scans run first, then UAT, then a manual approval. The first run was blocked by 8 serious security findings, which I fixed before the release.",
    categories: ["devops"],
    stack: ["Azure DevOps", "Terraform", "Kubernetes (AKS)", "Docker", "Trivy", "FastAPI", "pytest"],
    href: "https://github.com/JabinTasnimUrmy/azure-devsecops-pipeline",
    media: { src: "/images/azure_devsecops.webp", alt: "Architecture of the Azure release pipeline" },
    badge: "New",
    featured: true,
  },
  {
    id: "food",
    title: "Food Batch Traceability",
    summary:
      "Recall tool for the quality team of a food company. It follows a batch of meat from the supplier to the stores, shows which products contain it and records which stores have removed them. It uses simulated data with 42 planted errors, and the checks find all of them.",
    categories: ["data", "fullstack"],
    stack: ["PostgreSQL", "SQL", "Python", "Streamlit", "Docker", "BPMN"],
    href: "https://github.com/JabinTasnimUrmy/food-batch-traceability",
    media: { src: "/images/food_traceability.webp", alt: "Home page of the food batch recall tool" },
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
    media: { src: "/images/repofinder.webp", alt: "RepoFinder AI with a project idea and the matching repository" },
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
    id: "portfolio",
    title: "This portfolio",
    tagline: "Built with Next.js, TypeScript & Go",
    summary:
      "I designed and built this site with Next.js and TypeScript: project search and filters, a command palette, and an iOS-style design with liquid-glass cards and spring animations. It includes a Go contact API with validation, rate limiting and MongoDB storage, automated tests in GitHub Actions, and continuous deployment on Netlify.",
    categories: ["fullstack", "devops"],
    stack: ["Next.js", "TypeScript", "React", "Go", "MongoDB", "Docker", "GitHub Actions", "Vitest"],
    href: site.repo,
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
    badge: "Team of two",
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
  { id: "lang", label: "Languages", items: ["Python", "C++20", "C", "TypeScript", "JavaScript", "Go", "SQL", "Java", "Scala", "PHP", "Bash", "PowerShell"] },
  { id: "web", label: "Web & services", items: ["Next.js", "React", "Node.js", "Express", "Laravel", "Flask", "FastAPI", "REST APIs", "MongoDB", "PostgreSQL", "MySQL"] },
  { id: "hpc", label: "HPC", items: ["OpenMP", "MPI", "CUDA", "SLURM", "ReFrame", "OSU Benchmarks", "Profiling", "Chapel"] },
  { id: "ops", label: "DevOps", items: ["Docker", "Docker Compose", "GitHub Actions", "GitLab CI/CD", "Azure DevOps", "Terraform", "Kubernetes (AKS)", "Trivy", "Ansible", "Vagrant", "Linux", "Git"] },
  { id: "data", label: "Data", items: ["ETL", "Power BI", "Power Automate", "PySpark", "Apache Spark", "Databricks", "Apache Airflow", "dbt", "Data warehousing", "Data quality tests", "Streamlit", "Hadoop", "Excel/VBA", "Azure", "PostGIS"] },
  { id: "ai", label: "AI / ML", items: ["LLM apps", "RAG", "AI agents", "Vector search", "LLM evaluation", "PyTorch", "Computer Vision", "OpenCV", "YOLO", "SegFormer", "Sentence Transformers", "Spark MLlib"] },
  { id: "opt", label: "Optimisation", items: ["Genetic & memetic algorithms", "Island models", "MILP (Gurobi)", "Statistical testing"] },
  { id: "eng", label: "Practices", items: ["Testing & validation", "Security scanning", "Functional specifications", "BPMN", "Reproducibility", "ServiceNow / ITSM", "Documentation", "Code review", "Agile"] },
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
