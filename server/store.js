import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

const SEED_OPPORTUNITIES = [
  {
    id: 'op-sample-1',
    title: 'National Campus AI Hackathon 2026',
    type: 'Hackathon',
    organizer: 'DevSphere Collegiate (Sample)',
    deadline: '2026-12-18',
    mode: 'Hybrid · Bengaluru',
    reward: '₹1,50,000 Prize Pool + Fast-Track Interviews',
    tags: ['AI Apps', 'Full-Stack', 'Team of 2–4'],
    postedBy: 'CareerOS Sample Catalog',
    isSample: true,
  },
  {
    id: 'op-sample-2',
    title: 'Winter Code Sprint — Graph & DP Challenge',
    type: 'Coding Competition',
    organizer: 'AlgoArena India (Sample)',
    deadline: '2026-12-12',
    mode: 'Online',
    reward: 'Top 50 Certificates + Swag',
    tags: ['DSA', '2 Hours', 'Rated'],
    postedBy: 'CareerOS Sample Catalog',
    isSample: true,
  },
  {
    id: 'op-sample-3',
    title: 'Production Node.js & Cloud Security Workshop',
    type: 'Workshop',
    organizer: 'CloudNative Student Chapter (Sample)',
    deadline: '2026-12-09',
    mode: 'Online Live',
    reward: 'Hands-on Lab Badge',
    tags: ['Backend', 'Auth', 'Free'],
    postedBy: 'CareerOS Sample Catalog',
    isSample: true,
  },
];

export const TRACK_TEMPLATES = {
  'Full-Stack AI Engineer': {
    id: 'track-fullstack-ai',
    title: 'Full-Stack AI Engineer',
    demand: 'Very High',
    avgInternshipStipend: '₹35k – ₹75k / mo',
    summary: 'Combine modern React/Node interfaces with LLM orchestration, vector search, and scalable APIs.',
    coreSkills: ['React.js', 'Node.js & Express', 'REST APIs', 'Prompt Engineering', 'Database Design'],
    skills: [
      { name: 'JavaScript (ES6+)', category: 'Core', base: 30, target: 90 },
      { name: 'React.js & Hooks', category: 'Frontend', base: 25, target: 88 },
      { name: 'Node.js & Express', category: 'Backend', base: 20, target: 85 },
      { name: 'Data Structures & Algos', category: 'CS Core', base: 25, target: 85 },
      { name: 'LLM & API Integration', category: 'AI Engineering', base: 15, target: 80 },
    ],
    milestones: [
      {
        phase: 'Phase 1 · Core Web',
        title: 'Build Interactive React UI Foundations',
        description: 'Master component state, routing, and responsive CSS layout from scratch.',
        dueLabel: 'Week 1–2',
        skillTag: 'React.js & Hooks',
        tasks: [
          'Build a multi-page React app with React Router',
          'Handle form validation and clean state updates',
        ],
      },
      {
        phase: 'Phase 2 · Backend APIs',
        title: 'Build Authenticated Node.js + Express REST APIs',
        description: 'Connect your frontend to persistent storage with secure auth flows.',
        dueLabel: 'Week 3–5',
        skillTag: 'Node.js & Express',
        tasks: [
          'Create REST endpoints for CRUD resources',
          'Implement password hashing and token verification',
        ],
      },
      {
        phase: 'Phase 3 · Applied AI & Placement',
        title: 'Ship Capstone Project & Prepare for Interviews',
        description: 'Integrate an AI workflow safely via server proxy and polish your ATS resume.',
        dueLabel: 'Week 6–8',
        skillTag: 'LLM & API Integration',
        tasks: [
          'Deploy full-stack capstone with a clear GitHub README',
          'Complete 25 core DSA pattern problems & 2 mock interviews',
        ],
      },
    ],
    resources: [
      {
        title: 'FullStackOpen — Modern Web Development',
        provider: 'University of Helsinki',
        category: 'Full-Stack',
        duration: 'Self-paced',
        recommendedFor: 'Node.js & Express',
        url: 'https://fullstackopen.com',
      },
      {
        title: 'NeetCode 150 — Core Coding Patterns',
        provider: 'NeetCode',
        category: 'DSA & Interviews',
        duration: 'Self-paced',
        recommendedFor: 'Data Structures & Algos',
        url: 'https://neetcode.io',
      },
    ],
  },
  'Frontend Product Engineer': {
    id: 'track-frontend-product',
    title: 'Frontend Product Engineer',
    demand: 'High',
    avgInternshipStipend: '₹30k – ₹60k / mo',
    summary: 'Craft responsive SaaS dashboards, accessible design systems, and fluid user experiences.',
    coreSkills: ['HTML5 & CSS3', 'JavaScript', 'React.js', 'State Management', 'Web Performance'],
    skills: [
      { name: 'HTML5 & Modern CSS', category: 'Frontend', base: 35, target: 92 },
      { name: 'JavaScript (ES6+)', category: 'Core', base: 30, target: 90 },
      { name: 'React.js & Component Design', category: 'Frontend', base: 20, target: 90 },
      { name: 'REST API Consumption', category: 'Integration', base: 20, target: 82 },
      { name: 'Data Structures & Algos', category: 'CS Core', base: 20, target: 80 },
    ],
    milestones: [
      {
        phase: 'Phase 1 · Design Systems',
        title: 'Master Responsive CSS Grids & Accessibility',
        description: 'Create clean mobile-first interfaces with reusable UI primitives.',
        dueLabel: 'Week 1–2',
        skillTag: 'HTML5 & Modern CSS',
        tasks: [
          'Build a responsive dashboard layout without CSS frameworks',
          'Ensure keyboard navigation and contrast accessibility',
        ],
      },
      {
        phase: 'Phase 2 · React Architecture',
        title: 'Build Complex Multi-View State Flows',
        description: 'Design context providers, API error states, and optimistic UI updates.',
        dueLabel: 'Week 3–5',
        skillTag: 'React.js & Component Design',
        tasks: [
          'Connect frontend forms to a live Express API',
          'Add loading, empty, and error states across every view',
        ],
      },
    ],
    resources: [
      {
        title: 'React Official Interactive Documentation',
        provider: 'react.dev',
        category: 'Frontend',
        duration: '12 hrs',
        recommendedFor: 'React.js & Component Design',
        url: 'https://react.dev/learn',
      },
    ],
  },
  'Backend & Cloud Engineer': {
    id: 'track-backend-cloud',
    title: 'Backend & Cloud Engineer',
    demand: 'High',
    avgInternshipStipend: '₹30k – ₹65k / mo',
    summary: 'Architect resilient APIs, authentication pipelines, databases, and scalable deployments.',
    coreSkills: ['Node.js', 'SQL & NoSQL', 'Auth & Security', 'System Design', 'Docker & CI/CD'],
    skills: [
      { name: 'Node.js & Express', category: 'Backend', base: 25, target: 90 },
      { name: 'Database Modeling (SQL/NoSQL)', category: 'Backend', base: 20, target: 86 },
      { name: 'Auth & Security Basics', category: 'Security', base: 20, target: 85 },
      { name: 'Data Structures & Algos', category: 'CS Core', base: 30, target: 88 },
      { name: 'System Design Basics', category: 'Architecture', base: 15, target: 80 },
    ],
    milestones: [
      {
        phase: 'Phase 1 · APIs & Auth',
        title: 'Design Secure REST APIs & Data Models',
        description: 'Build production-grade input validation, hashing, and role checks.',
        dueLabel: 'Week 1–3',
        skillTag: 'Node.js & Express',
        tasks: [
          'Build an Express API with token auth and persistent storage',
          'Write clean error handling middleware and health checks',
        ],
      },
      {
        phase: 'Phase 2 · Scale & Systems',
        title: 'Learn Caching, Queues & Deployment',
        description: 'Understand latency bottlenecks, indexing, and containerization.',
        dueLabel: 'Week 4–6',
        skillTag: 'System Design Basics',
        tasks: [
          'Document architecture diagrams for 2 backend projects',
          'Practice 3 system design case studies',
        ],
      },
    ],
    resources: [
      {
        title: 'System Design Primer',
        provider: 'GitHub Open Source',
        category: 'Architecture',
        duration: '10 hrs',
        recommendedFor: 'System Design Basics',
        url: 'https://github.com/donnemartin/system-design-primer',
      },
    ],
  },
  'Data & AI / ML Engineer': {
    id: 'track-data-ai',
    title: 'Data & AI / ML Engineer',
    demand: 'Very High',
    avgInternshipStipend: '₹35k – ₹70k / mo',
    summary: 'Build applied ML pipelines, evaluation harnesses, and intelligent data products.',
    coreSkills: ['Python', 'Statistics & Linear Algebra', 'ML Foundations', 'LLM APIs', 'SQL'],
    skills: [
      { name: 'Python & Data Libraries', category: 'Core', base: 30, target: 90 },
      { name: 'SQL & Data Wrangling', category: 'Data', base: 25, target: 85 },
      { name: 'Machine Learning Foundations', category: 'AI Engineering', base: 20, target: 85 },
      { name: 'LLM & Prompt Evaluation', category: 'AI Engineering', base: 15, target: 82 },
      { name: 'Data Structures & Algos', category: 'CS Core', base: 25, target: 84 },
    ],
    milestones: [
      {
        phase: 'Phase 1 · Data Foundations',
        title: 'Master Python Data Analysis & SQL',
        description: 'Clean datasets, run exploratory analysis, and visualize metrics.',
        dueLabel: 'Week 1–3',
        skillTag: 'Python & Data Libraries',
        tasks: [
          'Complete 1 end-to-end exploratory data analysis notebook',
          'Solve 20 SQL aggregation & join exercises',
        ],
      },
      {
        phase: 'Phase 2 · Applied AI',
        title: 'Train, Evaluate & Serve an ML/AI App',
        description: 'Wrap a real model or LLM workflow behind a clean web interface.',
        dueLabel: 'Week 4–7',
        skillTag: 'Machine Learning Foundations',
        tasks: [
          'Train and benchmark a baseline classifier or regressor',
          'Ship a web demo explaining model metrics and edge cases',
        ],
      },
    ],
    resources: [
      {
        title: 'Google Machine Learning Crash Course',
        provider: 'Google Developers',
        category: 'AI Engineering',
        duration: '15 hrs',
        recommendedFor: 'Machine Learning Foundations',
        url: 'https://developers.google.com/machine-learning/crash-course',
      },
    ],
  },
};

export function createBlankWorkspace({ name, email, college, degree, graduationYear }) {
  return {
    onboardingCompleted: false,
    profile: {
      name: name || '',
      email: email || '',
      college: college || '',
      degree: degree || '',
      graduationYear: graduationYear || '2027',
      semester: '',
      location: '',
      careerGoal: '',
      targetCompanies: '',
      bio: '',
      interests: [],
      githubUsername: '',
      linkedinUrl: '',
      portfolioUrl: '',
      weeklyStudyHours: 10,
    },
    assessment: {
      completed: false,
      experienceLevel: 'Beginner (Starting from Scratch)',
      answers: {
        preferredWorkStyle: 'Building end-to-end user-facing products',
        favoriteDomain: 'Web Applications + Intelligent Workflows',
        comfortWithMath: 'Moderate — prefer applied engineering over pure theory',
        teamRole: 'Full-stack builder',
      },
      selectedTrackId: '',
    },
    careerTracks: Object.values(TRACK_TEMPLATES).map((t, idx) => ({
      id: t.id,
      title: t.title,
      matchScore: 85 - idx * 5,
      demand: t.demand,
      avgInternshipStipend: t.avgInternshipStipend,
      summary: t.summary,
      coreSkills: t.coreSkills,
    })),
    skills: [],
    roadmapMilestones: [],
    learningResources: [],
    projects: [],
    projectIdeas: [
      {
        id: 'idea-starter-1',
        title: 'Personal Portfolio & Project Tracker',
        difficulty: 'Beginner',
        stack: ['React', 'CSS3', 'REST API'],
        reason: 'Great first build to showcase your learning journey from day one.',
      },
      {
        id: 'idea-starter-2',
        title: 'Campus Study Group & Notes Exchange',
        difficulty: 'Intermediate',
        stack: ['React', 'Node.js', 'Express'],
        reason: 'Demonstrates full-stack CRUD, authentication, and real student utility.',
      },
    ],
    opportunityStatuses: {},
    identity: {
      resumeHeadline: '',
      summary: '',
      education: [degree, college, graduationYear ? `Class of ${graduationYear}` : '']
        .filter(Boolean)
        .join(' · '),
      experienceBullets: [],
      linkedinChecklist: [
        { id: 'li-1', label: 'Headline includes target role + core tech stack', done: false },
        { id: 'li-2', label: 'Featured section links at least 1 deployed project demo', done: false },
        { id: 'li-3', label: 'About summary states graduation year & internship availability', done: false },
        { id: 'li-4', label: 'Experience/project bullets include measurable outcomes', done: false },
        { id: 'li-5', label: 'Custom LinkedIn URL & GitHub link in contact info', done: false },
      ],
    },
    internships: [],
    interviewPrep: [
      { id: 'ip-1', topic: 'Core Language & Data Structures Fundamentals', confidence: 'Needs Focus', done: false },
      { id: 'ip-2', topic: 'Walkthrough of 1–2 Personal Projects', confidence: 'Needs Focus', done: false },
      { id: 'ip-3', topic: 'STAR Behavioral Stories (Teamwork & Learning)', confidence: 'Needs Focus', done: false },
    ],
    agentMessages: [
      {
        id: 'msg-welcome',
        sender: 'agent',
        timestamp: 'CareerOS Agent (Demo Mode)',
        isDemo: true,
        text: `Welcome ${name || 'to CareerOS'}! You are starting with a clean workspace. Complete your Discovery setup or add your first skill, milestone, and project—then ask me for next-step guidance anytime.`,
      },
    ],
    recentActivities: [
      {
        id: `act-${Date.now()}`,
        text: 'Created fresh CareerOS student account from scratch',
        time: 'Just now',
        module: 'Onboarding',
      },
    ],
  };
}

export function applyOnboardingPlan(workspace, payload) {
  const {
    mode = 'guided',
    careerGoal,
    interests = [],
    experienceLevel = 'Beginner',
    weeklyStudyHours = 10,
    semester = '',
    location = '',
  } = payload;

  const nextProfile = {
    ...workspace.profile,
    careerGoal: careerGoal || workspace.profile.careerGoal,
    interests,
    weeklyStudyHours: Number(weeklyStudyHours) || 10,
    semester,
    location,
  };

  if (mode === 'blank') {
    return {
      ...workspace,
      onboardingCompleted: true,
      profile: nextProfile,
      assessment: {
        ...workspace.assessment,
        completed: true,
        experienceLevel,
      },
      recentActivities: [
        {
          id: `act-${Date.now()}`,
          text: 'Started clean blank workspace from scratch',
          time: 'Just now',
          module: 'Onboarding',
        },
        ...workspace.recentActivities,
      ].slice(0, 12),
    };
  }

  const template =
    TRACK_TEMPLATES[careerGoal] || TRACK_TEMPLATES['Full-Stack AI Engineer'];
  const levelOffset =
    experienceLevel === 'Advanced' ? 30 : experienceLevel === 'Intermediate' ? 15 : 0;

  const skills = template.skills.map((s, idx) => ({
    id: `sk-${Date.now()}-${idx}`,
    name: s.name,
    category: s.category,
    current: Math.min(s.target - 5, s.base + levelOffset),
    target: s.target,
  }));

  const roadmapMilestones = template.milestones.map((m, idx) => ({
    id: `ms-${Date.now()}-${idx}`,
    phase: m.phase,
    title: m.title,
    description: m.description,
    status: idx === 0 ? 'in_progress' : 'upcoming',
    dueLabel: m.dueLabel,
    skillTag: m.skillTag,
    tasks: m.tasks.map((label, tIdx) => ({
      id: `t-${Date.now()}-${idx}-${tIdx}`,
      label,
      done: false,
    })),
  }));

  const learningResources = template.resources.map((r, idx) => ({
    id: `lr-${Date.now()}-${idx}`,
    ...r,
    progress: 0,
    status: 'saved',
  }));

  return {
    ...workspace,
    onboardingCompleted: true,
    profile: nextProfile,
    assessment: {
      ...workspace.assessment,
      completed: true,
      experienceLevel,
      selectedTrackId: template.id,
    },
    skills,
    roadmapMilestones,
    learningResources,
    identity: {
      ...workspace.identity,
      resumeHeadline: nextProfile.degree
        ? `${nextProfile.degree} Student | Aspiring ${template.title}`
        : `Aspiring ${template.title}`,
    },
    recentActivities: [
      {
        id: `act-${Date.now()}`,
        text: `Initialized starter roadmap for ${template.title}`,
        time: 'Just now',
        module: 'Onboarding',
      },
      ...workspace.recentActivities,
    ].slice(0, 12),
  };
}

export function readDb() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const initial = {
      students: [],
      opportunities: SEED_OPPORTUNITIES,
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      students: Array.isArray(parsed.students) ? parsed.students : [],
      opportunities:
        Array.isArray(parsed.opportunities) && parsed.opportunities.length
          ? parsed.opportunities
          : SEED_OPPORTUNITIES,
    };
  } catch {
    return { students: [], opportunities: SEED_OPPORTUNITIES };
  }
}

export function writeDb(db) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf8');
}
