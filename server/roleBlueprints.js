/**
 * Verified learning resources, skill blueprints, practice exercises,
 * and topic quizzes for CareerOS multi-role roadmaps.
 * Every external URL here was verified; no YouTube playlist IDs are invented.
 */

const VERIFIED_RESOURCES = {
  java_core: [
    {
      title: 'Java Tutorial for Beginners (Playlist)',
      provider: 'Bro Code · YouTube',
      type: 'YouTube Playlist',
      level: 'Beginner',
      language: 'English',
      url: 'https://www.youtube.com/playlist?list=PLZPZq0r_RZOOj_NOZYq_R2PECIMglLemc',
    },
    {
      title: 'Java Full Course for Free (12 Hours)',
      provider: 'Bro Code · YouTube',
      type: 'YouTube Video',
      level: 'Beginner',
      language: 'English',
      url: 'https://www.youtube.com/watch?v=xk4_1vDrzzo',
    },
    {
      title: 'The Java Tutorials (Official Oracle Documentation)',
      provider: 'Oracle',
      type: 'Official Docs',
      level: 'All Levels',
      language: 'English',
      url: 'https://docs.oracle.com/javase/tutorial/',
    },
  ],
  java_spring: [
    {
      title: 'Java Tutorial for Beginners | Core & OOP',
      provider: 'Telusko · YouTube',
      type: 'YouTube Video',
      level: 'Beginner',
      language: 'English',
      url: 'https://www.youtube.com/watch?v=hBh_cc5y8-s',
    },
    {
      title: 'Spring Boot Official Documentation',
      provider: 'Spring.io',
      type: 'Official Docs',
      level: 'Intermediate',
      language: 'English',
      url: 'https://spring.io/guides',
    },
  ],
  web_html_css: [
    {
      title: 'Learn Web Development (MDN Curriculum)',
      provider: 'MDN Web Docs',
      type: 'Official Docs',
      level: 'Beginner',
      language: 'English',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development',
    },
    {
      title: 'freeCodeCamp Full Web Courses',
      provider: 'freeCodeCamp · YouTube',
      type: 'YouTube Channel',
      level: 'Beginner',
      language: 'English',
      url: 'https://www.youtube.com/@freecodecamp',
    },
  ],
  javascript: [
    {
      title: 'JavaScript Guide (MDN Official Docs)',
      provider: 'MDN Web Docs',
      type: 'Official Docs',
      level: 'All Levels',
      language: 'English',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
    },
    {
      title: 'JavaScript.info — The Modern JavaScript Tutorial',
      provider: 'javascript.info',
      type: 'Interactive Course',
      level: 'Beginner to Advanced',
      language: 'English',
      url: 'https://javascript.info/',
    },
  ],
  react: [
    {
      title: 'ReactJS Tutorial for Beginners (Playlist)',
      provider: 'Codevolution · YouTube',
      type: 'YouTube Playlist',
      level: 'Beginner',
      language: 'English',
      url: 'https://www.youtube.com/playlist?list=PLC3y8-rFHvwhAh1ypAkzZLDOqBW1dqRmE',
    },
    {
      title: 'React 19 Complete Tutorial (Playlist)',
      provider: 'Codevolution · YouTube',
      type: 'YouTube Playlist',
      level: 'Intermediate',
      language: 'English',
      url: 'https://www.youtube.com/playlist?list=PLC3y8-rFHvwiwIUmg8eG6lB3kNK_R17w1',
    },
    {
      title: 'React Official Interactive Learn Guide',
      provider: 'react.dev',
      type: 'Official Docs',
      level: 'All Levels',
      language: 'English',
      url: 'https://react.dev/learn',
    },
  ],
  node_express: [
    {
      title: 'Introduction to Node.js (Official Learn Guide)',
      provider: 'Node.js',
      type: 'Official Docs',
      level: 'Beginner',
      language: 'English',
      url: 'https://nodejs.org/en/learn/getting-started/introduction-to-nodejs',
    },
    {
      title: 'Express.js Getting Started & Routing Docs',
      provider: 'Express.js',
      type: 'Official Docs',
      level: 'Beginner',
      language: 'English',
      url: 'https://expressjs.com/en/starter/installing.html',
    },
    {
      title: 'Traversy Media Web & Backend Crash Courses',
      provider: 'Traversy Media · YouTube',
      type: 'YouTube Channel',
      level: 'Beginner to Intermediate',
      language: 'English',
      url: 'https://www.youtube.com/@TraversyMedia',
    },
  ],
  sql_databases: [
    {
      title: 'PostgreSQL Official Tutorial',
      provider: 'PostgreSQL',
      type: 'Official Docs',
      level: 'Beginner',
      language: 'English',
      url: 'https://www.postgresql.org/docs/current/tutorial.html',
    },
    {
      title: 'SQL & Relational Database Courses',
      provider: 'freeCodeCamp · YouTube',
      type: 'YouTube Channel',
      level: 'Beginner',
      language: 'English',
      url: 'https://www.youtube.com/@freecodecamp',
    },
  ],
  python_data: [
    {
      title: 'The Python Tutorial (Official Docs)',
      provider: 'Python.org',
      type: 'Official Docs',
      level: 'Beginner',
      language: 'English',
      url: 'https://docs.python.org/3/tutorial/',
    },
    {
      title: 'Getting Started with pandas (Official Docs)',
      provider: 'pandas',
      type: 'Official Docs',
      level: 'Intermediate',
      language: 'English',
      url: 'https://pandas.pydata.org/docs/getting_started/index.html',
    },
  ],
  dsa: [
    {
      title: 'Striver A2Z DSA Sheet & Learning Path',
      provider: 'takeUforward',
      type: 'Structured Course',
      level: 'Beginner to Advanced',
      language: 'English',
      url: 'https://takeuforward.org/',
    },
    {
      title: 'NeetCode Core DSA Roadmap',
      provider: 'NeetCode',
      type: 'Practice Platform',
      level: 'Intermediate',
      language: 'English',
      url: 'https://neetcode.io/',
    },
  ],
};

function makeSkill({
  id,
  name,
  phaseId,
  phaseTitle,
  order,
  prerequisites = [],
  whatFirst,
  whyNeeded,
  whatNext,
  explanation,
  topics,
  resourceGroup,
  practiceExercises,
  quiz,
  miniProject,
  revisionExercises,
  estimatedHours = 8,
  existingKnowledge = [],
}) {
  const knownLower = existingKnowledge.map((k) => k.toLowerCase());
  const alreadyFamiliar = knownLower.some(
    (k) => name.toLowerCase().includes(k) || k.includes(name.toLowerCase().split(' ')[0])
  );

  return {
    id,
    name,
    phaseId,
    phaseTitle,
    order,
    estimatedHours,
    prerequisites,
    whatFirst,
    whyNeeded,
    whatNext,
    explanation,
    status: 'not_started', // 'not_started' | 'learning' | 'demonstrated'
    alreadyFamiliar,
    topics: topics.map((t, idx) => ({
      id: `${id}-topic-${idx + 1}`,
      title: t.title,
      summary: t.summary,
      completed: false,
    })),
    resources: VERIFIED_RESOURCES[resourceGroup] || VERIFIED_RESOURCES.web_html_css,
    practiceExercises: practiceExercises.map((p, idx) => ({
      id: `${id}-prac-${idx + 1}`,
      title: p.title,
      prompt: p.prompt,
      hint: p.hint,
      completed: false,
    })),
    quiz: quiz.map((q, idx) => ({
      id: `${id}-q-${idx + 1}`,
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
    })),
    quizAttempts: [],
    bestQuizScore: null,
    needsRevision: false,
    miniProject,
    revisionExercises,
  };
}

export function buildAdaptiveRoleBlueprint(roleTitle, studentContext = {}) {
  const dailyHours = Math.max(0.5, Number(studentContext.dailyStudyHours) || 2);
  const existingKnowledge = Array.isArray(studentContext.existingKnowledge)
    ? studentContext.existingKnowledge
    : [];

  const titleLower = String(roleTitle || '').toLowerCase();

  let skillConfigs = [];

  if (titleLower.includes('java')) {
    skillConfigs = [
      {
        id: 'java-fundamentals',
        name: 'Core Java & Control Flow',
        phaseId: 'phase-1',
        phaseTitle: 'Phase 1 · Foundations',
        order: 1,
        estimatedHours: 10,
        prerequisites: ['Basic computer literacy'],
        whatFirst: 'Variables, primitive types, conditionals, loops, methods, and arrays.',
        whyNeeded: 'Every Java backend framework and interview coding round depends on fluent core Java syntax.',
        whatNext: 'Object-Oriented Programming (classes, inheritance, interfaces).',
        explanation:
          'Java is a strongly typed, compiled object-oriented language running on the JVM. Start by writing small console programs to master types, loops, and methods cleanly.',
        topics: [
          { title: 'JDK, JVM & First Java Program', summary: 'Understand bytecode compilation and main() entry point.' },
          { title: 'Data Types, Loops & Conditionals', summary: 'Control program flow cleanly with if/else, switch, for, and while.' },
          { title: 'Methods, Strings & Arrays', summary: 'Break logic into reusable methods and manipulate arrays/Strings.' },
        ],
        resourceGroup: 'java_core',
        practiceExercises: [
          {
            title: 'Console Grade Calculator',
            prompt: 'Write a Java method that accepts an integer score (0-100) and returns A/B/C/F with input validation.',
            hint: 'Use guard clauses at the top of your method for scores < 0 or > 100.',
          },
          {
            title: 'Array Frequency Counter',
            prompt: 'Given an integer array, print each unique element and how many times it appears.',
            hint: 'Start with nested loops, then note how HashMap improves this later.',
          },
        ],
        quiz: [
          {
            question: 'Which component executes compiled Java bytecode (.class files)?',
            options: ['JVM (Java Virtual Machine)', 'HTML Parser', 'CSS Engine', 'Git CLI'],
            correctIndex: 0,
            explanation: 'javac compiles .java source into bytecode, and the JVM executes that bytecode.',
          },
          {
            question: 'Which Java type holds true/false values?',
            options: ['int', 'boolean', 'char', 'double'],
            correctIndex: 1,
            explanation: 'boolean stores strictly true or false.',
          },
          {
            question: 'Why are Strings immutable in Java?',
            options: [
              'For thread safety, security, and String pool caching',
              'Because Java has no arrays',
              'To disable concatenation',
              'Because JVM only reads numbers',
            ],
            correctIndex: 0,
            explanation: 'Immutability makes String pooling safe and prevents unexpected mutation in keys/URLs.',
          },
        ],
        miniProject: {
          title: 'CLI Student Expense Tracker',
          goal: 'Build a menu-driven Java console app to add, list, and total expenses using arrays/ArrayList.',
        },
        revisionExercises: ['Trace 5 loop edge-case snippets without running an IDE', 'Rewrite a multi-if block using clean helper methods'],
      },
      {
        id: 'java-oop-collections',
        name: 'Java OOP & Collections Framework',
        phaseId: 'phase-2',
        phaseTitle: 'Phase 2 · Core Engineering',
        order: 2,
        estimatedHours: 12,
        prerequisites: ['Core Java & Control Flow'],
        whatFirst: 'Classes, constructors, encapsulation, inheritance, interfaces, and ArrayList/HashMap.',
        whyNeeded: 'Real Java applications model business entities with OOP and store/lookup data with Collections.',
        whatNext: 'SQL Databases & Spring Boot REST APIs.',
        explanation:
          'Object-Oriented Programming organizes code around models and contracts (interfaces), while Collections (List, Set, Map) handle dynamic data efficiently.',
        topics: [
          { title: 'Encapsulation, Constructors & Access Modifiers', summary: 'Protect state with private fields and clean getters/methods.' },
          { title: 'Interfaces & Polymorphism', summary: 'Write flexible code against abstractions rather than rigid classes.' },
          { title: 'List, Set & HashMap Internals', summary: 'Choose the right collection for O(1) lookup vs ordered data.' },
        ],
        resourceGroup: 'java_core',
        practiceExercises: [
          {
            title: 'Library Book Model with Interfaces',
            prompt: 'Design a Borrowable interface implemented by Book and EBook classes.',
            hint: 'Define borrow() and returnItem() methods on the interface.',
          },
        ],
        quiz: [
          {
            question: 'Which Java Collection prevents duplicate elements?',
            options: ['ArrayList', 'HashSet', 'LinkedList', 'Vector'],
            correctIndex: 1,
            explanation: 'Set implementations such as HashSet enforce uniqueness.',
          },
          {
            question: 'What is the average lookup time complexity of HashMap.get(key)?',
            options: ['O(1)', 'O(n^2)', 'O(n log n)', 'O(2^n)'],
            correctIndex: 0,
            explanation: 'HashMap uses hashing to achieve O(1) average-case lookup.',
          },
          {
            question: 'Which OOP principle hides internal state behind public methods?',
            options: ['Encapsulation', 'Compilation', 'Recursion', 'Serialization'],
            correctIndex: 0,
            explanation: 'Encapsulation bundles data and restricts direct external mutation.',
          },
        ],
        miniProject: {
          title: 'In-Memory Task Manager API Model',
          goal: 'Use HashMap<String, Task> and OOP classes to manage tasks by status.',
        },
        revisionExercises: ['Compare ArrayList vs LinkedList vs HashMap use cases'],
      },
      {
        id: 'java-spring-sql',
        name: 'Spring Boot REST APIs & SQL',
        phaseId: 'phase-3',
        phaseTitle: 'Phase 3 · Job-Ready Backend',
        order: 3,
        estimatedHours: 14,
        prerequisites: ['Java OOP & Collections Framework'],
        whatFirst: 'HTTP methods, REST controllers, relational tables/joins, and JPA repositories.',
        whyNeeded: 'Entry-level Java Developer roles expect you to build and test CRUD REST APIs connected to SQL.',
        whatNext: 'Build a full backend portfolio project and practice DSA + Spring Boot interview questions.',
        explanation:
          'Spring Boot removes boilerplate so you can expose JSON HTTP endpoints (`@RestController`), validate payloads, and persist records in PostgreSQL/MySQL.',
        topics: [
          { title: 'REST Principles & Status Codes', summary: 'Design clean GET/POST/PUT/DELETE endpoints with 200/201/400/404.' },
          { title: 'Relational SQL & Joins', summary: 'Model tables with primary keys, foreign keys, and SELECT JOINs.' },
          { title: 'Spring Boot Service & Repository Layers', summary: 'Separate HTTP routing from business logic and DB access.' },
        ],
        resourceGroup: 'java_spring',
        practiceExercises: [
          {
            title: 'Design a Student Course Enrollment Schema',
            prompt: 'Write SQL CREATE TABLE statements for students, courses, and enrollments with foreign keys.',
            hint: 'Use a junction table enrollments(student_id, course_id).',
          },
        ],
        quiz: [
          {
            question: 'Which HTTP status code is most appropriate after successfully creating a resource via POST?',
            options: ['201 Created', '404 Not Found', '500 Internal Server Error', '302 Found'],
            correctIndex: 0,
            explanation: '201 Created indicates a new resource was created on the server.',
          },
          {
            question: 'In Spring Boot, which layer should hold business validation rules?',
            options: ['Service layer', 'CSS stylesheet', 'SQL index', 'HTML form only'],
            correctIndex: 0,
            explanation: 'Keeping business logic in @Service keeps controllers thin and testable.',
          },
          {
            question: 'Which SQL clause filters grouped aggregate rows?',
            options: ['HAVING', 'ORDER BY', 'LIMIT', 'DISTINCT'],
            correctIndex: 0,
            explanation: 'WHERE filters individual rows; HAVING filters grouped rows after GROUP BY.',
          },
        ],
        miniProject: {
          title: 'Campus Event Registration REST API',
          goal: 'Expose Spring Boot CRUD endpoints backed by PostgreSQL with input validation.',
        },
        revisionExercises: ['Draw request lifecycle: Client -> Controller -> Service -> Repository -> DB'],
      },
    ];
  } else if (titleLower.includes('frontend')) {
    skillConfigs = [
      {
        id: 'fe-html-css',
        name: 'Semantic HTML5 & Responsive CSS3',
        phaseId: 'phase-1',
        phaseTitle: 'Phase 1 · Web Foundations',
        order: 1,
        estimatedHours: 8,
        prerequisites: ['None — beginner starting point'],
        whatFirst: 'Semantic tags (<header>, <main>, <section>), Flexbox, CSS Grid, and media queries.',
        whyNeeded: 'Clean layout and accessibility separate professional frontend engineers from template copy-pasters.',
        whatNext: 'Modern JavaScript (ES6+) and DOM events.',
        explanation:
          'HTML gives structure and accessibility; CSS controls layout, spacing, and responsive behavior across mobile, tablet, and desktop viewports.',
        topics: [
          { title: 'Semantic HTML & Accessibility Landmarks', summary: 'Use proper headings, labels, buttons, and form controls.' },
          { title: 'Flexbox & CSS Grid Layouts', summary: 'Build responsive multi-column cards and navbars cleanly.' },
          { title: 'Responsive Breakpoints & Design Tokens', summary: 'Use CSS custom properties for consistent theme colors and spacing.' },
        ],
        resourceGroup: 'web_html_css',
        practiceExercises: [
          {
            title: 'Responsive 3-Card Pricing Grid',
            prompt: 'Build a responsive grid that shows 3 columns on desktop and stacks cleanly to 1 column under 768px.',
            hint: 'Use grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)).',
          },
        ],
        quiz: [
          {
            question: 'Which HTML element should trigger an in-page action (not navigation)?',
            options: ['<button>', '<div>', '<span>', '<img>'],
            correctIndex: 0,
            explanation: '<button> provides built-in keyboard focus and Enter/Space activation.',
          },
          {
            question: 'Which CSS property makes a Flexbox container wrap items onto new lines?',
            options: ['flex-wrap: wrap', 'display: block', 'position: sticky', 'overflow: hidden'],
            correctIndex: 0,
            explanation: 'flex-wrap: wrap allows flex items to wrap gracefully on narrower screens.',
          },
          {
            question: 'Why use CSS custom properties (--accent-color)?',
            options: [
              'Centralized theming and easy runtime updates',
              'They replace JavaScript arrays',
              'They are required for HTML forms',
              'They encrypt network traffic',
            ],
            correctIndex: 0,
            explanation: 'CSS variables keep colors, spacing, and radii consistent across components.',
          },
        ],
        miniProject: {
          title: 'Accessible Personal Bio Card',
          goal: 'Create a responsive dark-mode profile card with keyboard-accessible links.',
        },
        revisionExercises: ['Convert a fixed-width div layout into responsive CSS Grid'],
      },
      {
        id: 'fe-javascript',
        name: 'Modern JavaScript (ES6+) & Async APIs',
        phaseId: 'phase-2',
        phaseTitle: 'Phase 2 · Core Programming',
        order: 2,
        estimatedHours: 12,
        prerequisites: ['Semantic HTML5 & Responsive CSS3'],
        whatFirst: 'let/const, arrow functions, array methods (map/filter/reduce), Promises, and async/await fetch.',
        whyNeeded: 'React and every modern web framework are pure JavaScript under the hood.',
        whatNext: 'React Components, State, Effects, and Routing.',
        explanation:
          'JavaScript powers interactivity, state transformations, and communication with backend APIs via fetch() and JSON.',
        topics: [
          { title: 'Scope, Closures & Array Methods', summary: 'Transform API arrays immutably with map, filter, and reduce.' },
          { title: 'Destructuring, Spread & Modules', summary: 'Write clean modular ES imports/exports.' },
          { title: 'Promises, Async/Await & Error Handling', summary: 'Fetch JSON safely with try/catch and loading states.' },
        ],
        resourceGroup: 'javascript',
        practiceExercises: [
          {
            title: 'Immutable Todo Filter Pipeline',
            prompt: 'Given an array of tasks {id, title, done}, return only incomplete titles without mutating the original array.',
            hint: 'Chain .filter(t => !t.done).map(t => t.title).',
          },
        ],
        quiz: [
          {
            question: 'Which array method returns a brand-new array of matching elements?',
            options: ['filter()', 'push()', 'splice()', 'forEach()'],
            correctIndex: 0,
            explanation: 'filter() creates a new array without mutating the original.',
          },
          {
            question: 'What does await pause inside an async function?',
            options: [
              'Execution of that async function until the Promise settles',
              'The entire browser tab',
              'CSS animations',
              'Server DNS resolution',
            ],
            correctIndex: 0,
            explanation: 'await suspends the async function without blocking the main thread.',
          },
          {
            question: 'What is the output of [...[1, 2], 3]?',
            options: ['[1, 2, 3]', '[[1, 2], 3]', '6', 'Error'],
            correctIndex: 0,
            explanation: 'The spread operator expands array items into a new array.',
          },
        ],
        miniProject: {
          title: 'GitHub Repo Finder (Fetch + Error States)',
          goal: 'Fetch public GitHub user repos with loading, empty, and error UI states.',
        },
        revisionExercises: ['Explain the difference between == and === with 3 examples'],
      },
      {
        id: 'fe-react',
        name: 'React Components, Hooks & Routing',
        phaseId: 'phase-3',
        phaseTitle: 'Phase 3 · Job-Ready Framework',
        order: 3,
        estimatedHours: 14,
        prerequisites: ['Modern JavaScript (ES6+) & Async APIs'],
        whatFirst: 'JSX, props, useState, useEffect, controlled forms, and React Router.',
        whyNeeded: 'React is the most requested frontend library across internships and junior roles.',
        whatNext: 'Build a multi-page frontend portfolio project and practice React interview questions.',
        explanation:
          'React lets you compose UI as reusable functions of state. Master unidirectional data flow, clean component separation, and side-effect cleanup.',
        topics: [
          { title: 'Reusable Components & Props', summary: 'Split large pages into clean, focused UI primitives.' },
          { title: 'State, Controlled Forms & Lifting State', summary: 'Manage user input and validation predictably.' },
          { title: 'useEffect, Data Fetching & React Router', summary: 'Sync external APIs cleanly and navigate multi-view apps.' },
        ],
        resourceGroup: 'react',
        practiceExercises: [
          {
            title: 'Controlled Search & Filter Hook',
            prompt: 'Build a React component with a search input and status filter that updates a list cleanly.',
            hint: 'Derive filtered items during render instead of duplicating them in state.',
          },
        ],
        quiz: [
          {
            question: 'Why must list items in React have a stable unique key prop?',
            options: [
              'So React reconciles added/removed/reordered items accurately',
              'To style items with CSS',
              'To encrypt props',
              'To bypass Vite bundling',
            ],
            correctIndex: 0,
            explanation: 'Keys help React match elements across renders without bugs or lost input focus.',
          },
          {
            question: 'When should you derive a value during render instead of storing it in useState?',
            options: [
              'Whenever it can be computed directly from existing state or props',
              'Never — always duplicate state',
              'Only for CSS classes',
              'Only inside index.html',
            ],
            correctIndex: 0,
            explanation: 'Derived values prevent out-of-sync state bugs.',
          },
          {
            question: 'What is the purpose of returning a cleanup function from useEffect?',
            options: [
              'To cancel timers, subscriptions, or abort requests on unmount/re-run',
              'To reset browser cookies',
              'To compile JSX',
              'To reload the page',
            ],
            correctIndex: 0,
            explanation: 'Cleanup prevents memory leaks and stale async updates.',
          },
        ],
        miniProject: {
          title: 'Multi-View Study Planner in React',
          goal: 'Build a React Router app with reusable cards, filter pills, and persistent backend sync.',
        },
        revisionExercises: ['Trace when useEffect runs with [], [dep], and no dependency array'],
      },
    ];
  } else if (titleLower.includes('data')) {
    skillConfigs = [
      {
        id: 'da-sql',
        name: 'SQL Querying & Relational Analysis',
        phaseId: 'phase-1',
        phaseTitle: 'Phase 1 · Data Foundations',
        order: 1,
        estimatedHours: 10,
        prerequisites: ['Spreadsheet familiarity'],
        whatFirst: 'SELECT, WHERE, GROUP BY, aggregations (COUNT/SUM/AVG), and INNER/LEFT JOINs.',
        whyNeeded: 'SQL is tested in virtually every Data Analyst screening and interview.',
        whatNext: 'Python & pandas for data cleaning and exploratory analysis.',
        explanation:
          'SQL lets you slice, aggregate, and join millions of rows inside relational databases before exporting or visualizing insights.',
        topics: [
          { title: 'Filtering, Sorting & Aggregations', summary: 'Summarize metrics with GROUP BY, COUNT, SUM, and HAVING.' },
          { title: 'INNER vs LEFT JOIN', summary: 'Combine normalized tables without accidentally dropping unmatched records.' },
          { title: 'Subqueries & Window Functions', summary: 'Rank rows and compute running totals with OVER().' },
        ],
        resourceGroup: 'sql_databases',
        practiceExercises: [
          {
            title: 'Monthly Active User Retention Query',
            prompt: 'Write a SQL query counting distinct active users per month sorted chronologically.',
            hint: 'Use DATE_TRUNC or strftime + COUNT(DISTINCT user_id).',
          },
        ],
        quiz: [
          {
            question: 'Which JOIN keeps all rows from the left table even when there is no match in the right table?',
            options: ['LEFT JOIN', 'INNER JOIN', 'CROSS JOIN', 'SELF DELETE'],
            correctIndex: 0,
            explanation: 'LEFT JOIN preserves all left-table rows with NULLs for unmatched right columns.',
          },
          {
            question: 'Which clause filters aggregated groups?',
            options: ['HAVING', 'WHERE', 'ORDER BY', 'SELECT'],
            correctIndex: 0,
            explanation: 'HAVING applies conditions after GROUP BY aggregation.',
          },
          {
            question: 'What does COUNT(DISTINCT user_id) compute?',
            options: [
              'Number of unique users',
              'Sum of user_ids',
              'Total rows including duplicates',
              'Average user_id',
            ],
            correctIndex: 0,
            explanation: 'DISTINCT removes duplicate user_ids before counting.',
          },
        ],
        miniProject: {
          title: 'E-Commerce Sales KPI SQL Report',
          goal: 'Write 8 business queries answering revenue, top categories, and repeat buyer rates.',
        },
        revisionExercises: ['Practice explaining LEFT JOIN vs INNER JOIN with a concrete table example'],
      },
      {
        id: 'da-python-pandas',
        name: 'Python, Pandas & Data Cleaning',
        phaseId: 'phase-2',
        phaseTitle: 'Phase 2 · Analysis Toolkit',
        order: 2,
        estimatedHours: 12,
        prerequisites: ['SQL Querying & Relational Analysis'],
        whatFirst: 'Python lists/dicts, DataFrames, handling missing values, groupby, and merging CSV datasets.',
        whyNeeded: 'Real-world datasets are messy; pandas turns raw CSVs into trustworthy analysis.',
        whatNext: 'Exploratory Data Analysis & Storytelling Dashboards.',
        explanation:
          'Pandas gives you tabular DataFrames in Python to clean nulls, fix types, detect outliers, and compute group statistics rapidly.',
        topics: [
          { title: 'Python Basics for Analysts', summary: 'Functions, loops, dictionaries, and list comprehensions.' },
          { title: 'DataFrames, Filtering & Missing Values', summary: 'Inspect shape/info, dropna/fillna, and clean string columns.' },
          { title: 'GroupBy, Merge & Summary Statistics', summary: 'Compute cohort comparisons and export clean datasets.' },
        ],
        resourceGroup: 'python_data',
        practiceExercises: [
          {
            title: 'Clean Messy Student Placement CSV',
            prompt: 'Outline pandas steps to standardize date strings, impute missing CGPA values, and compute median stipend by branch.',
            hint: 'Use pd.to_datetime(), fillna(median), and groupby("branch")["stipend"].median().',
          },
        ],
        quiz: [
          {
            question: 'Which pandas method gives quick count, mean, std, min, and quartiles for numeric columns?',
            options: ['df.describe()', 'df.head()', 'df.columns', 'df.drop()'],
            correctIndex: 0,
            explanation: 'describe() prints summary descriptive statistics.',
          },
          {
            question: 'Why inspect outliers before taking an arithmetic mean?',
            options: [
              'Extreme values heavily skew the mean compared to the median',
              'Outliers speed up CPU caches',
              'Median cannot work on integers',
              'Pandas deletes outliers automatically',
            ],
            correctIndex: 0,
            explanation: 'Median is robust to extreme skew; always inspect distributions.',
          },
          {
            question: 'Which pandas function combines two DataFrames on a shared key column?',
            options: ['pd.merge()', 'pd.plot()', 'pd.read_json()', 'pd.isna()'],
            correctIndex: 0,
            explanation: 'pd.merge() performs SQL-style joins on DataFrames.',
          },
        ],
        miniProject: {
          title: 'Campus Placement Trend Analysis Notebook',
          goal: 'Clean a dataset and summarize branch-wise offers, median packages, and skill demand.',
        },
        revisionExercises: ['Write 5 pandas idioms corresponding to SQL WHERE, GROUP BY, and JOIN'],
      },
    ];
  } else if (titleLower.includes('backend')) {
    skillConfigs = [
      {
        id: 'be-node-express',
        name: 'Node.js, Express & REST API Design',
        phaseId: 'phase-1',
        phaseTitle: 'Phase 1 · Server Foundations',
        order: 1,
        estimatedHours: 10,
        prerequisites: ['JavaScript fundamentals'],
        whatFirst: 'HTTP lifecycle, Express routing, middleware, validation, and status codes.',
        whyNeeded: 'Backend engineers build the reliable API contracts that power web and mobile apps.',
        whatNext: 'Databases, Authentication & Security.',
        explanation:
          'Node.js executes JavaScript on the server; Express structures routes, JSON parsing, authentication middleware, and error handlers cleanly.',
        topics: [
          { title: 'HTTP Requests, Headers & JSON APIs', summary: 'Understand methods, params, query strings, and bodies.' },
          { title: 'Express Middleware & Error Handling', summary: 'Chain auth checks and centralized 4xx/5xx error responses.' },
          { title: 'Environment Secrets & Server Hygiene', summary: 'Keep API keys out of client code using .env on the server.' },
        ],
        resourceGroup: 'node_express',
        practiceExercises: [
          {
            title: 'Rate-Limited Health & CRUD Route',
            prompt: 'Design an Express router for /api/notes with input validation returning 400 on empty title.',
            hint: 'Validate req.body before writing to storage and return explicit JSON errors.',
          },
        ],
        quiz: [
          {
            question: 'What does next() do inside Express middleware?',
            options: [
              'Passes control to the next middleware or route handler',
              'Terminates the Node process',
              'Deletes request headers',
              'Restarts Vite',
            ],
            correctIndex: 0,
            explanation: 'Calling next() continues the Express request pipeline.',
          },
          {
            question: 'Where should third-party secret API keys live?',
            options: ['Server environment variables (.env)', 'React src/ files', 'index.html', 'GitHub README'],
            correctIndex: 0,
            explanation: 'Frontend bundles are public; secrets must remain strictly server-side.',
          },
          {
            question: 'Which status code signals an unauthenticated request?',
            options: ['401 Unauthorized', '200 OK', '204 No Content', '418 Teapot'],
            correctIndex: 0,
            explanation: '401 indicates missing or invalid authentication credentials.',
          },
        ],
        miniProject: {
          title: 'Authenticated Notes REST Service',
          goal: 'Build Express routes with token middleware, validation, and clean error JSON.',
        },
        revisionExercises: ['Trace middleware execution order for auth + route + error handler'],
      },
      {
        id: 'be-databases-auth',
        name: 'Databases, Auth & Security Rules',
        phaseId: 'phase-2',
        phaseTitle: 'Phase 2 · Data & Security',
        order: 2,
        estimatedHours: 12,
        prerequisites: ['Node.js, Express & REST API Design'],
        whatFirst: 'Data modeling (SQL/Firestore), password hashing/JWT verification, and ownership rules.',
        whyNeeded: 'Real multi-user backends must guarantee user A can never read or overwrite user B data.',
        whatNext: 'System design basics, caching, and deployment.',
        explanation:
          'Combine proper schema modeling with strict server verification and database rules so multi-user data stays persistent and isolated.',
        topics: [
          { title: 'Relational vs Document Data Modeling', summary: 'Choose collections vs normalized tables thoughtfully.' },
          { title: 'Token Verification & Ownership Checks', summary: 'Verify Firebase ID tokens on Express before serving user data.' },
          { title: 'Indexing & Query Performance', summary: 'Avoid full collection scans on high-traffic endpoints.' },
        ],
        resourceGroup: 'sql_databases',
        practiceExercises: [
          {
            title: 'Multi-Tenant Ownership Rule Audit',
            prompt: 'Write a Firestore security rule ensuring only the document owner can read/write /users/{uid}/roles/{roleId}.',
            hint: 'Check request.auth != null && request.auth.uid == userId.',
          },
        ],
        quiz: [
          {
            question: 'Why verify auth tokens on the backend even when the frontend hides buttons?',
            options: [
              'Anyone can call API endpoints directly with curl/Postman',
              'Browsers ignore JavaScript',
              'CSS hides tokens',
              'Express requires it for HTML fonts',
            ],
            correctIndex: 0,
            explanation: 'Client UI checks are UX only; real security lives on the server and DB rules.',
          },
          {
            question: 'What does an index on a database column improve?',
            options: ['Read/filter query speed', 'CSS animations', 'Password length', 'Network DNS'],
            correctIndex: 0,
            explanation: 'Indexes let the DB locate matching records without scanning every row.',
          },
          {
            question: 'Why never store plaintext passwords?',
            options: [
              'A database leak would immediately compromise every user password',
              'Plaintext is slower than scrypt',
              'JSON cannot hold strings',
              'Browsers block HTTPS',
            ],
            correctIndex: 0,
            explanation: 'Salted hashing (or Firebase Auth) protects user credentials if storage is exposed.',
          },
        ],
        miniProject: {
          title: 'Multi-User Bookmark & Opportunity API',
          goal: 'Store user-owned bookmarks separately from shared public events with ownership checks.',
        },
        revisionExercises: ['Explain authentication (401) vs authorization (403)'],
      },
    ];
  } else if (titleLower.includes('full stack')) {
    skillConfigs = [
      {
        id: 'fs-frontend-react',
        name: 'HTML/CSS, JavaScript & React UI',
        phaseId: 'phase-1',
        phaseTitle: 'Phase 1 · Frontend Core',
        order: 1,
        estimatedHours: 12,
        prerequisites: ['Basic programming logic'],
        whatFirst: 'Responsive CSS layouts, ES6+ JavaScript, React components, state, and routing.',
        whyNeeded: 'Full stack developers own the complete user-facing experience from layout to API calls.',
        whatNext: 'Node.js, Express APIs & Database Persistence.',
        explanation:
          'Build clean, responsive React interfaces that communicate smoothly with REST APIs and display honest loading, error, and empty states.',
        topics: [
          { title: 'Responsive CSS & Accessible Forms', summary: 'Design clean mobile/desktop interfaces.' },
          { title: 'Modern JS & Async Fetch', summary: 'Handle JSON APIs and immutable array updates.' },
          { title: 'React Hooks & Router', summary: 'Structure multi-page SPAs cleanly.' },
        ],
        resourceGroup: 'react',
        practiceExercises: [
          {
            title: 'Interactive Filterable Dashboard Card',
            prompt: 'Build a React component fetching items with loading, empty, and retry error states.',
            hint: 'Track status as idle | loading | error | ready.',
          },
        ],
        quiz: [
          {
            question: 'Why lift shared state to a parent or Context?',
            options: [
              'So multiple sibling components stay synchronized from one source of truth',
              'To duplicate data across components',
              'To skip CSS media queries',
              'To avoid using JSON',
            ],
            correctIndex: 0,
            explanation: 'A single source of truth keeps dashboards and modules consistent.',
          },
          {
            question: 'What should a UI do when a backend API request fails?',
            options: [
              'Surface a clear error message and never fake success',
              'Show "Saved!" anyway',
              'Crash silently',
              'Log API keys to the page',
            ],
            correctIndex: 0,
            explanation: 'Honest error states build user trust and prevent silent data loss.',
          },
          {
            question: 'Which hook runs side effects like initial data fetching?',
            options: ['useEffect', 'useId', 'useRef only', 'useDebugValue'],
            correctIndex: 0,
            explanation: 'useEffect handles external synchronization cleanly.',
          },
        ],
        miniProject: {
          title: 'Interactive Learning Tracker UI',
          goal: 'Create a React dashboard with progress bars, modals, and live API sync.',
        },
        revisionExercises: ['Trace data flow from form submit -> fetch -> state update'],
      },
      {
        id: 'fs-backend-db',
        name: 'Node.js, Express & Cloud Databases',
        phaseId: 'phase-2',
        phaseTitle: 'Phase 2 · Backend & Auth',
        order: 2,
        estimatedHours: 12,
        prerequisites: ['HTML/CSS, JavaScript & React UI'],
        whatFirst: 'Express REST endpoints, Firebase Auth token verification, and Firestore persistence.',
        whyNeeded: 'Real full-stack products persist user data securely across sessions and devices.',
        whatNext: 'End-to-End Full-Stack Capstone & Deployment.',
        explanation:
          'Connect your React client to an Express server and Cloud Firestore so user actions persist securely with zero hardcoded data.',
        topics: [
          { title: 'Express Routing & Input Validation', summary: 'Validate inputs and return proper status codes.' },
          { title: 'Firebase Auth & Token Verification', summary: 'Authenticate users and verify ID tokens server-side.' },
          { title: 'Firestore Collections & Security Rules', summary: 'Isolate user data per UID securely.' },
        ],
        resourceGroup: 'node_express',
        practiceExercises: [
          {
            title: 'Secure Express + Firestore Endpoint',
            prompt: 'Design an Express route that reads req.user.uid from verified token and writes only to users/{uid}.',
            hint: 'Never trust a userId sent blindly in req.body.',
          },
        ],
        quiz: [
          {
            question: 'Where should req.user.uid come from on a protected backend route?',
            options: [
              'Verified auth token decoded on the server',
              'req.query.uid from URL',
              'localStorage string sent unverified',
              'Hardcoded test string',
            ],
            correctIndex: 0,
            explanation: 'Cryptographically verifying the Bearer token prevents spoofing.',
          },
          {
            question: 'What does CORS control in a web app?',
            options: [
              'Which origins may read responses from your backend API',
              'CSS grid column counts',
              'Password complexity',
              'React Router paths',
            ],
            correctIndex: 0,
            explanation: 'CORS enforces browser cross-origin access policies.',
          },
          {
            question: 'Why keep GEMINI_API_KEY only on the Express server?',
            options: [
              'Any VITE_ or frontend key is visible to anyone inspecting browser network/bundles',
              'React cannot make HTTP requests',
              'Express deletes JSON',
              'Browsers only allow GET',
            ],
            correctIndex: 0,
            explanation: 'Frontend code ships to the user browser; server env vars remain private.',
          },
        ],
        miniProject: {
          title: 'Authenticated Full-Stack Habit & Skill Log',
          goal: 'Ship login + protected Express API + Firestore persistence.',
        },
        revisionExercises: ['Draw full-stack architecture diagram from Browser -> Vite/Express -> Firestore & Gemini'],
      },
    ];
  } else {
    // Software Engineer & custom roles
    skillConfigs = [
      {
        id: 'swe-dsa',
        name: 'Data Structures & Problem Solving',
        phaseId: 'phase-1',
        phaseTitle: 'Phase 1 · CS Core',
        order: 1,
        estimatedHours: 14,
        prerequisites: ['Basic programming in Java, Python, C++, or JS'],
        whatFirst: 'Time/Space complexity (Big-O), Arrays, HashMaps, Two Pointers, Stacks, and Recursion.',
        whyNeeded: 'Technical interviews for Software Engineer internships test algorithmic problem solving first.',
        whatNext: 'Trees, Graphs, Clean Code & Production Engineering.',
        explanation:
          'Mastering core patterns (sliding window, hashing, BFS/DFS) lets you solve unseen interview problems systematically instead of memorizing solutions.',
        topics: [
          { title: 'Big-O Time & Space Complexity', summary: 'Analyze loops, recursion depth, and memory trade-offs.' },
          { title: 'Arrays, Hashing & Sliding Window', summary: 'Turn O(n^2) brute-force into O(n) solutions.' },
          { title: 'Trees, Graphs & BFS/DFS', summary: 'Traverse hierarchical and networked data cleanly.' },
        ],
        resourceGroup: 'dsa',
        practiceExercises: [
          {
            title: 'Two Sum in O(n)',
            prompt: 'Explain how a HashMap finds two indices summing to target in a single pass.',
            hint: 'Store value -> index as you iterate and check target - nums[i].',
          },
        ],
        quiz: [
          {
            question: 'What is the time complexity of Binary Search on a sorted array of size n?',
            options: ['O(log n)', 'O(n)', 'O(n^2)', 'O(1)'],
            correctIndex: 0,
            explanation: 'Each comparison halves the remaining search space.',
          },
          {
            question: 'Which data structure follows FIFO (First-In, First-Out) and powers BFS?',
            options: ['Queue', 'Stack', 'Min-Heap', 'Trie'],
            correctIndex: 0,
            explanation: 'Breadth-First Search explores level by level using a Queue.',
          },
          {
            question: 'Why state brute-force complexity before optimizing in an interview?',
            options: [
              'It proves problem understanding and motivates the optimal trade-off',
              'It skips coding',
              'It hides edge cases',
              'It avoids testing',
            ],
            correctIndex: 0,
            explanation: 'Structured communication is a core SWE interview signal.',
          },
        ],
        miniProject: {
          title: 'Algorithm Pattern Journal & Visualizer',
          goal: 'Implement and document 10 core patterns with complexity notes.',
        },
        revisionExercises: ['Dry-run BFS and Binary Search on small edge cases (empty, 1 element)'],
      },
      {
        id: 'swe-engineering',
        name: 'Git, Testing & Full-Stack System Basics',
        phaseId: 'phase-2',
        phaseTitle: 'Phase 2 · Production Engineering',
        order: 2,
        estimatedHours: 12,
        prerequisites: ['Data Structures & Problem Solving'],
        whatFirst: 'Git branching/PRs, modular architecture, API design, and automated testing.',
        whyNeeded: 'Passing interviews gets the offer; clean engineering practices make you succeed on real teams.',
        whatNext: 'Build a real deployed system and practice system design + behavioral rounds.',
        explanation:
          'Production software engineering combines version control, clear module boundaries, error handling, and verifiable tests.',
        topics: [
          { title: 'Git Workflows & Clean Commits', summary: 'Branch, diff, resolve conflicts, and review PRs.' },
          { title: 'Modular API & UI Architecture', summary: 'Separate services, state, and reusable components.' },
          { title: 'Testing & Security Fundamentals', summary: 'Verify edge cases and keep secrets out of client bundles.' },
        ],
        resourceGroup: 'node_express',
        practiceExercises: [
          {
            title: 'Write Edge-Case Test Checklist',
            prompt: 'List 5 edge cases to test for a user registration API endpoint.',
            hint: 'Empty fields, invalid email, short password, duplicate email, malformed JSON.',
          },
        ],
        quiz: [
          {
            question: 'Why keep functions small and single-purpose?',
            options: [
              'Easier to read, test, debug, and reuse without duplication',
              'JavaScript forbids functions over 10 lines',
              'It increases bundle size',
              'It disables Git',
            ],
            correctIndex: 0,
            explanation: 'Single-purpose helpers reduce bugs and simplify maintenance.',
          },
          {
            question: 'What should .gitignore always exclude?',
            options: [
              '.env, service account credentials, node_modules, and build artifacts',
              'package.json',
              'README.md',
              'src/App.jsx',
            ],
            correctIndex: 0,
            explanation: 'Secrets and generated dependencies must never be committed.',
          },
          {
            question: 'Why test error paths in addition to happy paths?',
            options: [
              'Real users hit network failures, invalid inputs, and unauthorized states',
              'Happy paths never execute',
              'Error paths run faster',
              'Databases require 404s',
            ],
            correctIndex: 0,
            explanation: 'Resilient apps handle failures gracefully and honestly.',
          },
        ],
        miniProject: {
          title: 'Tested REST + Web Client Starter',
          goal: 'Ship a clean repo with README, .env.example, modular backend, and verified tests.',
        },
        revisionExercises: ['Review your last project diff for duplicated logic or missing error checks'],
      },
    ];
  }

  const skills = skillConfigs.map((cfg) =>
    makeSkill({
      ...cfg,
      existingKnowledge,
    })
  );

  const totalHours = skills.reduce((sum, s) => sum + s.estimatedHours, 0);
  const estimatedDays = Math.ceil(totalHours / dailyHours);

  const phasesMap = new Map();
  skills.forEach((sk) => {
    if (!phasesMap.has(sk.phaseId)) {
      phasesMap.set(sk.phaseId, {
        id: sk.phaseId,
        title: sk.phaseTitle,
        estimatedWeeks: Math.max(1, Math.ceil((sk.estimatedHours / dailyHours) / 7)),
        skillIds: [],
      });
    }
    phasesMap.get(sk.phaseId).skillIds.push(sk.id);
  });

  return {
    generatedBy: 'CareerOS Adaptive Curriculum Engine',
    aiPowered: false,
    estimatedDays,
    dailyStudyHours: dailyHours,
    targetDate: studentContext.targetDate || '',
    phases: Array.from(phasesMap.values()),
    skills,
  };
}
