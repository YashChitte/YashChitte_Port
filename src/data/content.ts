export const EXPERIENCE = [
  { id: "surreal", role: "Data Analyst", org: "Surreal Diamonds", where: "New York, NY", when: "Dec 2026 – Present", points: ["Own sales data analysis end to end: clean and standardize sales data in Excel.", "Build next year sales forecasts from historical trends, working in lab grown jewelry market trends and scenario analysis.", "Maintain and manage the company website, a major source of incoming business, fixing issues and updating content."] },
  { id: "bajaj", role: "Licensed Insurance Consultant", org: "Bajaj Allianz Life Insurance", where: "India", when: "2020 – 2023", points: ["Generated $900,000 in revenue over 3 years, MDRT Top 1 percent globally.", "Worked in a regulated environment where compliance, accurate records and clear disclosures were part of every transaction.", "Learned to explain a complex financial product simply to customers."] },
  { id: "mira", role: "Python Developer (Contract)", org: "MIRA Advanced Engineering", where: "Remote", when: "Jun – Jul 2023", points: ["Sole developer on a 6 week remote contract.", "Diagnosed a production performance issue in an undocumented codebase and delivered a 45% latency improvement."] },
  { id: "q3", role: "Data and Automation Engineer Intern", org: "Q3 Technologies", where: "India", when: "Jun – Aug 2023", points: ["Built automation that replaced manual work across 1,000+ test cases.", "Reduced manual processing time by 85% and improved coverage by 30%."] },
];

export const PROJECTS = [
  { id: "pipeline", title: "HTML Table Ingestion Pipeline", sub: "Reliable distributed system", cat: "Systems", desc: "A production pipeline built from scratch: decoupled producer and consumer services over Kafka with SASL/TLS, SHA-256 idempotent writes so no record is processed twice, exponential backoff retries and structured logging. I learned Go while building it and covered it with a full unit test suite.", stack: ["Go", "Python", "Kafka", "PostgreSQL", "Docker", "Kubernetes", "AWS"], url: "https://github.com/Yash-2982/html-table-ingestion-pipeline", featured: true },
  { id: "ragebait", title: "Ragebait AIs", sub: "Multi agent system with built in controls", cat: "AI", desc: "A multi agent application with a React and TypeScript frontend and a FastAPI backend. An evaluation framework scores every agent output across 5 dimensions, with structured logging of every prompt and tool call.", stack: ["Python", "FastAPI", "LangChain", "LangGraph", "Pinecone", "Claude API", "React"], url: "https://github.com/Yash-2982/ragebait-ais" },
  { id: "revenue", title: "Revenue Pipeline Reconciliation", sub: "Reporting system", cat: "Data", desc: "Reconciles three disagreeing financial style data sources, flags four types of exceptions automatically and keeps a clear record of every data rule, with a plain language summary for stakeholders.", stack: ["Python", "SQL", "Streamlit", "Plotly"], url: "https://github.com/Yash-2982/revenue-pipeline-reconciliation" },
  { id: "spine", title: "Cervical Spine Fracture Detection", sub: "Deep learning, medical imaging", cat: "AI", desc: "A CNN-based pipeline that detects C1–C7 spinal fractures from CT scans using optimized preprocessing. Published in 2024.", stack: ["TensorFlow", "Keras", "Python", "OpenCV", "NumPy"], url: "https://github.com/Yash-2982/cervical-Spine-Fracture-Detection" },
  { id: "squad", title: "FindMySquad", sub: "Game and esports tournament platform", cat: "Web", desc: "A full-stack platform for hosting esports tournaments with smart team registration, matchmaking and validation logic.", stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Joi"], url: "https://github.com/78himanshu/FindMySquad" },
];

export const SKILLS: Record<string, string[]> = {
  Languages: ["Python", "TypeScript", "JavaScript", "Go", "Java", "SQL"],
  "Frameworks and APIs": ["React", "FastAPI", "Node.js", "Django REST", "REST API design"],
  "Infrastructure and reliability": ["Docker", "Kubernetes", "AWS (EC2, S3, Lambda)", "Kafka", "GitHub Actions CI/CD", "Idempotent and fault tolerant design", "Structured logging"],
  "Data and AI": ["PostgreSQL", "MySQL", "MongoDB", "LangChain", "LangGraph", "RAG pipelines", "Pinecone", "Agent evaluation", "Guardrails"],
  Domain: ["Regulated financial services", "Financial products and client portfolios", "Auditability in record keeping"],
};

export const EDUCATION = [
  { degree: "M.S. Computer Science", school: "Stevens Institute of Technology", place: "Hoboken, NJ", when: "May 2026", score: "GPA 3.3 / 4.0", note: "Algorithms and Data Structures, Distributed Systems, Database Systems, Cloud Computing, Machine Learning" },
  { degree: "B.E. Computer Engineering, Honors in Data Science", school: "Datta Meghe College of Engineering", place: "Mumbai, India", when: "May 2024", score: "GPA 8.78 / 10", note: "Published deep learning research in medical imaging" },
];
