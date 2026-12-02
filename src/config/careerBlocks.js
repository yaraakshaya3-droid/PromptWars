/**
 * Official 8 CareerOS Building Blocks, Progressive Unlock Stages,
 * and Supported Multi-Role Catalog metadata.
 */

export const CAREER_BLOCKS = [
  { id: 'discover', number: 1, name: 'Discover', route: '/discover' },
  { id: 'roadmap', number: 2, name: 'Roadmap', route: '/roadmap' },
  { id: 'learn', number: 3, name: 'Learn & Upskill', route: '/learn' },
  { id: 'build', number: 4, name: 'Build & Showcase', route: '/build' },
  { id: 'opportunities', number: 5, name: 'Opportunities', route: '/opportunities' },
  { id: 'identity', number: 6, name: 'Professional Identity', route: '/identity' },
  { id: 'internships', number: 7, name: 'Internships & Jobs', route: '/internships' },
  { id: 'agent', number: 8, name: 'AI Career Agent', route: '/agent' },
];

export const ROLE_CATALOG = [
  {
    id: 'java-developer',
    title: 'Java Developer',
    category: 'Backend & Enterprise',
    summary: 'Core Java, OOP, Collections, Spring Boot REST APIs, SQL databases, and testing.',
  },
  {
    id: 'frontend-developer',
    title: 'Frontend Developer',
    category: 'Web UI & Product',
    summary: 'Semantic HTML5, modern CSS3, JavaScript ES6+, React, state management, and web accessibility.',
  },
  {
    id: 'full-stack-developer',
    title: 'Full Stack Developer',
    category: 'End-to-End Web',
    summary: 'React frontend, Node.js & Express APIs, auth/security, databases, and cloud deployment.',
  },
  {
    id: 'backend-developer',
    title: 'Backend Developer',
    category: 'APIs & Systems',
    summary: 'Server architecture, REST/GraphQL APIs, relational/NoSQL databases, caching, and security.',
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    category: 'Data & Insights',
    summary: 'SQL querying, spreadsheets, Python (pandas), data cleaning, statistics, and visualization.',
  },
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    category: 'CS Core & Product',
    summary: 'Data Structures & Algorithms, OOP/system design, Git workflows, testing, and production coding.',
  },
];

export const PROGRESSIVE_STAGES = [
  {
    id: 'foundation',
    label: 'Stage 1 · Core Learning Foundation',
    requirementText: 'Available immediately upon onboarding.',
  },
  {
    id: 'skills_portfolio',
    label: 'Stage 2 · Skills Portfolio & Advanced Assessments',
    requirementText: 'Demonstrate at least 1 skill by completing its lessons and passing its quiz.',
  },
  {
    id: 'projects',
    label: 'Stage 3 · Build & Showcase Projects',
    requirementText: 'Demonstrate at least 2 skills to unlock personalized project recommendations.',
  },
  {
    id: 'identity_opportunities',
    label: 'Stage 4 · Professional Identity & Matched Opportunities',
    requirementText: 'Complete at least 1 project and demonstrate 2+ skills to build verified resume credentials.',
  },
  {
    id: 'applications',
    label: 'Stage 5 · Interview Prep & Job Applications',
    requirementText: 'Complete Professional Identity basics and reach 50%+ core role readiness.',
  },
];
