export const tracks = [
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Master user interfaces, responsive design, and modern client-side React applications.",
    estimatedTime: "45 Hours",
    icon: "Layout",
    color: "from-blue-500 to-indigo-500",
    modules: [
      {
        id: "fe-m1",
        title: "HTML5, CSS3 & Responsive Web Design",
        description: "Learn modern semantic layouts, Flexbox, CSS Grid, and responsive strategies.",
        lessons: [
          { id: "fe-m1-l1", title: "Semantic HTML5 Elements", duration: "25 min" },
          { id: "fe-m1-l2", title: "CSS Flexbox & Layout Alignment", duration: "35 min" },
          { id: "fe-m1-l3", title: "Mastering CSS Grid", duration: "40 min" },
          { id: "fe-m1-l4", title: "Media Queries & Mobile-First Principles", duration: "30 min" }
        ]
      },
      {
        id: "fe-m2",
        title: "Modern JavaScript (ES6+)",
        description: "Deep dive into JS syntax, asynchronous programming, APIs, and DOM manipulation.",
        lessons: [
          { id: "fe-m2-l1", title: "Variables, Scope, and Arrow Functions", duration: "30 min" },
          { id: "fe-m2-l2", title: "Array Operations & Destructuring", duration: "45 min" },
          { id: "fe-m2-l3", title: "Promises, Async/Await & Fetching Data", duration: "50 min" },
          { id: "fe-m2-l4", title: "Event Bubbling & DOM Optimization", duration: "40 min" }
        ]
      },
      {
        id: "fe-m3",
        title: "React.js Essentials",
        description: "Understand state management, components, hooks, and routing.",
        lessons: [
          { id: "fe-m3-l1", title: "JSX, Virtual DOM & Components Props", duration: "35 min" },
          { id: "fe-m3-l2", title: "State hook (useState) & Effect hook (useEffect)", duration: "50 min" },
          { id: "fe-m3-l3", title: "Custom Hooks & Context API", duration: "55 min" },
          { id: "fe-m3-l4", title: "React Router Navigation", duration: "45 min" }
        ]
      }
    ]
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "Design scaleable server systems, build REST APIs, and manage databases.",
    estimatedTime: "50 Hours",
    icon: "Server",
    color: "from-emerald-500 to-teal-500",
    modules: [
      {
        id: "be-m1",
        title: "Node.js & Express Fundamentals",
        description: "Understand event-driven programming, file-system manipulation, and routing.",
        lessons: [
          { id: "be-m1-l1", title: "Node.js Runtime & Event Loop", duration: "30 min" },
          { id: "be-m1-l2", title: "Setting up Express server and Routing", duration: "35 min" },
          { id: "be-m1-l3", title: "HTTP Requests, Status Codes & Query Parameters", duration: "40 min" }
        ]
      },
      {
        id: "be-m2",
        title: "Databases & ORMs",
        description: "Interact with SQL and NoSQL storage systems dynamically.",
        lessons: [
          { id: "be-m2-l1", title: "Relational DBs (PostgreSQL) vs Document DBs (MongoDB)", duration: "45 min" },
          { id: "be-m2-l2", title: "CRUD operations with Mongoose", duration: "50 min" },
          { id: "be-m2-l3", title: "Indexing and Database Performance Optimization", duration: "40 min" }
        ]
      },
      {
        id: "be-m3",
        title: "API Security & JWT Authentication",
        description: "Protect client-server interaction with robust authentication mechanics.",
        lessons: [
          { id: "be-m3-l1", title: "Password Hashing with bcrypt", duration: "30 min" },
          { id: "be-m3-l2", title: "JSON Web Tokens (JWT) Generation & Validation", duration: "50 min" },
          { id: "be-m3-l3", title: "Role-Based Access Control (RBAC) Middleware", duration: "45 min" }
        ]
      }
    ]
  },
  {
    id: "fullstack",
    title: "Full Stack Development",
    description: "Bridge Frontend and Backend, integrate web applications, and deploy to clouds.",
    estimatedTime: "70 Hours",
    icon: "Globe",
    color: "from-purple-500 to-pink-500",
    modules: [
      {
        id: "fs-m1",
        title: "Single Page Application Frontend",
        description: "Build robust modular interface with clean form states.",
        lessons: [
          { id: "fs-m1-l1", title: "Vite React Project Configuration", duration: "25 min" },
          { id: "fs-m1-l2", title: "Tailwind Utility-First Styling System", duration: "40 min" },
          { id: "fs-m1-l3", title: "Client-Side Form Validations", duration: "35 min" }
        ]
      },
      {
        id: "fs-m2",
        title: "RESTful Server API Layer",
        description: "Establish backend microservices handling structured requests.",
        lessons: [
          { id: "fs-m2-l1", title: "REST Architecture & Endpoint Standardisation", duration: "30 min" },
          { id: "fs-m2-l2", title: "CORS Configuration & Web Security", duration: "40 min" },
          { id: "fs-m2-l3", title: "Error Handling Middleware Pattern", duration: "45 min" }
        ]
      },
      {
        id: "fs-m3",
        title: "State Integration & API Interaction",
        description: "Wire frontend components to read, write, and cache data from the backend.",
        lessons: [
          { id: "fs-m3-l1", title: "Axios Interceptors & Bearer Tokens", duration: "45 min" },
          { id: "fs-m3-l2", title: "Optimistic UI Updates", duration: "35 min" },
          { id: "fs-m3-l3", title: "Global State Management with Redux/Zustand", duration: "50 min" }
        ]
      },
      {
        id: "fs-m4",
        title: "Deployment & CI/CD Pipelines",
        description: "Set up build systems, containerize services, and orchestrate cloud releases.",
        lessons: [
          { id: "fs-m4-l1", title: "Dockerfile Composition for Frontend/Backend", duration: "40 min" },
          { id: "fs-m4-l2", title: "GitHub Actions Automations for CD", duration: "50 min" },
          { id: "fs-m4-l3", title: "Deploying to Render, Vercel & AWS", duration: "60 min" }
        ]
      }
    ]
  },
  {
    id: "datascience",
    title: "Data Science",
    description: "Analyze vast datasets, compute statistics, and build visual dashboards.",
    estimatedTime: "55 Hours",
    icon: "Database",
    color: "from-amber-500 to-orange-500",
    modules: [
      {
        id: "ds-m1",
        title: "Scientific Computing with Python",
        description: "Utilize NumPy, Pandas, and Anaconda environments.",
        lessons: [
          { id: "ds-m1-l1", title: "NumPy Arrays & Vectorized Calculations", duration: "35 min" },
          { id: "ds-m1-l2", title: "Pandas DataFrames Manipulation", duration: "50 min" },
          { id: "ds-m1-l3", title: "Data Loading: CSV, JSON & SQL", duration: "35 min" }
        ]
      },
      {
        id: "ds-m2",
        title: "Exploratory Data Analysis (EDA)",
        description: "Visualize patterns, examine distributions, and clean messy files.",
        lessons: [
          { id: "ds-m2-l1", title: "Handling Missing Data and Outliers", duration: "45 min" },
          { id: "ds-m2-l2", title: "Matplotlib & Seaborn Visualizations", duration: "45 min" },
          { id: "ds-m2-l3", title: "Statistical Hypotheses Testing", duration: "55 min" }
        ]
      },
      {
        id: "ds-m3",
        title: "Statistical Modeling & Regressions",
        description: "Fit statistical functions on data and evaluate metrics.",
        lessons: [
          { id: "ds-m3-l1", title: "Linear & Logistic Regression Models", duration: "50 min" },
          { id: "ds-m3-l2", title: "Model Evaluation: R², MSE & Accuracy", duration: "40 min" },
          { id: "ds-m3-l3", title: "Feature Selection & Dimension Reduction", duration: "45 min" }
        ]
      }
    ]
  },
  {
    id: "aiml",
    title: "AI & Machine Learning",
    description: "Construct neural networks, utilize deep learning, and integrate Generative AI.",
    estimatedTime: "60 Hours",
    icon: "Cpu",
    color: "from-red-500 to-rose-500",
    modules: [
      {
        id: "ai-m1",
        title: "Mathematics for ML & Scikit-Learn",
        description: "Understand Linear Algebra, Calculus, and classical algorithms.",
        lessons: [
          { id: "ai-m1-l1", title: "Linear Algebra & Gradient Descent", duration: "45 min" },
          { id: "ai-m1-l2", title: "Supervised Learning: Decision Trees & SVMs", duration: "50 min" },
          { id: "ai-m1-l3", title: "Unsupervised Clustering with K-Means", duration: "40 min" }
        ]
      },
      {
        id: "ai-m2",
        title: "Deep Learning & PyTorch",
        description: "Implement Artificial Neural Networks, CNNs, and RNNs.",
        lessons: [
          { id: "ai-m2-l1", title: "Tensors, Operations & Auto-Grad", duration: "40 min" },
          { id: "ai-m2-l2", title: "Building Multi-Layer Perceptrons (MLPs)", duration: "50 min" },
          { id: "ai-m2-l3", title: "Convolutional Neural Networks (CNNs) for Vision", duration: "60 min" }
        ]
      },
      {
        id: "ai-m3",
        title: "Transformers & LLM Integrations",
        description: "Explore transformer architecture, attention, and OpenAI/HuggingFace APIs.",
        lessons: [
          { id: "ai-m3-l1", title: "Attention Mechanism & Transformers", duration: "50 min" },
          { id: "ai-m3-l2", title: "Fine-tuning Small Language Models", duration: "55 min" },
          { id: "ai-m3-l3", title: "Generative AI API Orchestration", duration: "45 min" }
        ]
      }
    ]
  }
];
