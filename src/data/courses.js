
const courses = [
  {
    id: "web-development",
    title: "Web Development Fundamentals",
    shortDescription: "Build responsive websites using HTML, CSS, JavaScript and modern development practices.",
    description: "Learn the foundations of front-end web development and create responsive, accessible websites through practical exercises.",
    category: "Technology",
    duration: "8 Weeks",
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85",
    enrollmentStatus: "Open",
    overview: "This course introduces the core technologies used to build modern websites. You will learn how web pages are structured, styled and made interactive.",
    objectives: [
      "Understand HTML page structure and semantic elements",
      "Style responsive layouts with CSS",
      "Use JavaScript to add interactivity",
      "Build and publish a small website"
    ],
    curriculum: [
      "Introduction to the Web and HTML",
      "CSS foundations and responsive design",
      "JavaScript fundamentals",
      "DOM manipulation and events",
      "Building and publishing a project"
    ],
    prerequisites: "No previous web development experience is required. Basic computer skills and internet access are recommended."
  },
  {
    id: "python-programming",
    title: "Python Programming",
    shortDescription: "Start programming with Python and develop problem-solving skills.",
    description: "Explore Python syntax, data structures, functions and practical programming through guided exercises.",
    category: "Technology",
    duration: "6 Weeks",
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1400&q=85",
    enrollmentStatus: "Open",
    overview: "A beginner-friendly introduction to programming with Python, focused on writing clear code and solving everyday problems.",
    objectives: [
      "Write Python programs using variables and data types",
      "Use conditions, loops and functions",
      "Work with lists and dictionaries",
      "Debug simple programs"
    ],
    curriculum: [
      "Python setup and syntax",
      "Variables and data types",
      "Conditions and loops",
      "Functions and collections",
      "Files, errors and mini project"
    ],
    prerequisites: "No programming experience is necessary."
  },
  {
    id: "graphic-design",
    title: "Graphic Design Essentials",
    shortDescription: "Learn visual communication, layout, typography and design principles.",
    description: "Develop a foundation in graphic design and learn how to communicate ideas through visual content.",
    category: "Creative Skills",
    duration: "5 Weeks",
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1400&q=85",
    enrollmentStatus: "Open",
    overview: "Learn the principles behind effective visual design and practise creating clear, consistent graphics.",
    objectives: [
      "Apply basic design principles",
      "Understand colour and typography",
      "Create balanced layouts",
      "Prepare simple digital design assets"
    ],
    curriculum: [
      "Design principles",
      "Colour theory",
      "Typography",
      "Layout and composition",
      "Design project and presentation"
    ],
    prerequisites: "No formal design background is required."
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing Fundamentals",
    shortDescription: "Understand digital channels, content strategy and campaign measurement.",
    description: "Learn how organisations use digital platforms to reach audiences, communicate value and measure campaign performance.",
    category: "Business",
    duration: "6 Weeks",
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85",
    enrollmentStatus: "Open",
    overview: "An introduction to digital marketing strategy, audience research, content and performance measurement.",
    objectives: [
      "Identify key digital marketing channels",
      "Describe target audiences",
      "Plan basic content",
      "Understand campaign metrics"
    ],
    curriculum: [
      "Digital marketing overview",
      "Audience and customer journey",
      "Content and social media",
      "Search fundamentals",
      "Analytics and campaign planning"
    ],
    prerequisites: "No previous marketing experience is required."
  },
  {
    id: "data-science",
    title: "Data Science Fundamentals",
    shortDescription: "Explore data analysis, visualisation and introductory machine learning concepts.",
    description: "Discover how data is collected, prepared, analysed and communicated to support informed decisions.",
    category: "Technology",
    duration: "8 Weeks",
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85",
    enrollmentStatus: "Open",
    overview: "This course introduces a practical data science workflow, from asking questions and preparing data to communicating findings.",
    objectives: [
      "Explain the data science process",
      "Clean and explore datasets",
      "Interpret basic visualisations",
      "Describe introductory machine learning concepts"
    ],
    curriculum: [
      "Data science workflow",
      "Data types and preparation",
      "Exploratory data analysis",
      "Visualisation and interpretation",
      "Introduction to machine learning"
    ],
    prerequisites: "Basic computer literacy is required. Familiarity with spreadsheets or basic programming is helpful."
  },
  {
    id: "leadership-communication",
    title: "Leadership and Communication",
    shortDescription: "Strengthen teamwork, communication and practical leadership skills.",
    description: "Build confidence in communication, collaboration, feedback and responsible leadership.",
    category: "Personal Development",
    duration: "4 Weeks",
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",
    enrollmentStatus: "Open",
    overview: "A practical course focused on communication habits and leadership behaviours for study, work and community settings.",
    objectives: [
      "Communicate ideas clearly",
      "Practise active listening",
      "Give and receive constructive feedback",
      "Collaborate effectively in teams"
    ],
    curriculum: [
      "Communication foundations",
      "Listening and feedback",
      "Teamwork and conflict",
      "Leadership in practice"
    ],
    prerequisites: "No prior leadership experience is needed."
  },
  {
    id: "project-management",
    title: "Project Management Basics",
    shortDescription: "Learn to plan tasks, manage timelines and coordinate project teams.",
    description: "Understand the fundamentals of project planning, delivery, risk awareness and team coordination.",
    category: "Business",
    duration: "5 Weeks",
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=85",
    enrollmentStatus: "Open",
    overview: "Learn a structured approach to organising projects, defining goals and tracking progress.",
    objectives: [
      "Define project scope and goals",
      "Break work into manageable tasks",
      "Create a basic timeline",
      "Identify risks and monitor progress"
    ],
    curriculum: [
      "Project management overview",
      "Scope and requirements",
      "Scheduling and resources",
      "Risk and communication",
      "Project plan exercise"
    ],
    prerequisites: "Basic teamwork or study-project experience is helpful but not essential."
  },
  {
    id: "entrepreneurship",
    title: "Entrepreneurship and Innovation",
    shortDescription: "Explore ideas, customer needs and the basics of building a venture.",
    description: "Learn how to identify opportunities, test ideas and communicate a simple business concept.",
    category: "Business",
    duration: "6 Weeks",
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=85",
    enrollmentStatus: "Open",
    overview: "An introduction to entrepreneurial thinking and turning a problem-solving idea into a testable concept.",
    objectives: [
      "Identify problems worth solving",
      "Understand customer needs",
      "Develop and test an idea",
      "Present a simple business concept"
    ],
    curriculum: [
      "Entrepreneurial mindset",
      "Problem and opportunity discovery",
      "Customer research",
      "Business model basics",
      "Pitching an idea"
    ],
    prerequisites: "No previous business experience is required."
  }
];

export default courses;
