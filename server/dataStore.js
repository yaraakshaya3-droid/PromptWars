import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { initFirebaseAdmin } from './firebaseAdmin.js';
import { buildAdaptiveRoleBlueprint } from './roleBlueprints.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

/**
 * Curated real/community opportunities (clearly tagged; no fake live scraping).
 */
const INITIAL_OPPORTUNITIES = [
  {
    id: 'opp-curated-1',
    title: 'Google Solution Challenge / Campus Buildathon',
    type: 'Hackathon',
    organizer: 'Developer Student Communities (Curated)',
    deadline: '2027-02-15',
    mode: 'Online / Campus',
    reward: 'Mentorship & Portfolio Case Study',
    targetRoles: ['Full Stack Developer', 'Frontend Developer', 'Software Engineer', 'Backend Developer'],
    requiredDemonstratedSkills: 1,
    tags: ['Web', 'Cloud', 'AI'],
    isCurated: true,
  },
  {
    id: 'opp-curated-2',
    title: 'Oracle Java Foundations & Associate Prep Track',
    type: 'Certification',
    organizer: 'Oracle University (Official Path)',
    deadline: '2027-03-30',
    mode: 'Self-Paced',
    reward: 'Industry-Recognized Java Credential',
    targetRoles: ['Java Developer', 'Backend Developer', 'Software Engineer'],
    requiredDemonstratedSkills: 1,
    tags: ['Java', 'OOP', 'Backend'],
    isCurated: true,
  },
  {
    id: 'opp-curated-3',
    title: 'Data & SQL Analytics Case Sprint',
    type: 'Competition',
    organizer: 'Campus Analytics Guild (Curated)',
    deadline: '2027-01-25',
    mode: 'Online',
    reward: 'Portfolio Case Review + Certificate',
    targetRoles: ['Data Analyst'],
    requiredDemonstratedSkills: 1,
    tags: ['SQL', 'Python', 'Analytics'],
    isCurated: true,
  },
];

function readLocalDb() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const initial = { users: {}, opportunities: INITIAL_OPPORTUNITIES };
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
    return {
      users: parsed.users && typeof parsed.users === 'object' ? parsed.users : {},
      opportunities: Array.isArray(parsed.opportunities) && parsed.opportunities.length
        ? parsed.opportunities
        : INITIAL_OPPORTUNITIES,
    };
  } catch {
    return { users: {}, opportunities: INITIAL_OPPORTUNITIES };
  }
}

function writeLocalDb(db) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf8');
}

export function createEmptyUserRecord({ uid, name, email }) {
  return {
    uid,
    onboardingCompleted: false,
    createdAt: new Date().toISOString(),
    profile: {
      name: name || '',
      email: email || '',
      college: '',
      degree: '',
      branch: '',
      year: '',
      existingKnowledge: [],
      interests: [],
      desiredRoles: [],
      dailyStudyHours: 2,
      targetCareerGoal: '',
      targetDate: '',
      learningLanguage: 'English',
      learningPreference: 'Hands-on Projects + Video Playlists',
      githubUsername: '',
      linkedinUrl: '',
      portfolioUrl: '',
      bio: '',
    },
    identity: {
      headline: '',
      summary: '',
      customBullets: [],
      linkedinChecklist: [
        { id: 'li-1', label: 'Headline includes active target role and verified core skills', done: false },
        { id: 'li-2', label: 'About section clearly states degree, graduation year, and focus', done: false },
        { id: 'li-3', label: 'Featured section links at least 1 real completed project', done: false },
        { id: 'li-4', label: 'GitHub & Portfolio links added to Contact Info', done: false },
      ],
    },
  };
}

export function createEmptyRoleRecord({ roleId, title, studentProfile }) {
  const blueprint = buildAdaptiveRoleBlueprint(title, studentProfile);
  return {
    id: roleId,
    title,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    estimatedDays: blueprint.estimatedDays,
    dailyStudyHours: blueprint.dailyStudyHours,
    targetDate: studentProfile.targetDate || '',
    generatedBy: blueprint.generatedBy,
    aiPowered: blueprint.aiPowered,
    phases: blueprint.phases,
    skills: blueprint.skills,
    projects: [],
    applications: [],
    interviewPrep: [
      {
        id: 'ip-1',
        topic: `Core ${title} Conceptual Walkthrough`,
        done: false,
      },
      {
        id: 'ip-2',
        topic: 'Explain 1 Completed Project (Architecture & Trade-offs)',
        done: false,
      },
      {
        id: 'ip-3',
        topic: 'Timed Coding / Problem Solving Session',
        done: false,
      },
    ],
  };
}

/**
 * Computes real metrics & progressive unlock state strictly from stored DB records.
 */
export function computeRoleProgress(role) {
  const skills = role.skills || [];
  const totalSkills = skills.length;
  const startedSkills = skills.filter((s) => s.status === 'learning' || s.status === 'demonstrated').length;
  const demonstratedSkills = skills.filter((s) => s.status === 'demonstrated').length;

  const allTopics = skills.flatMap((s) => s.topics || []);
  const lessonsCompleted = allTopics.filter((t) => t.completed).length;

  const allPractice = skills.flatMap((s) => s.practiceExercises || []);
  const practiceCompleted = allPractice.filter((p) => p.completed).length;

  const quizAttempts = skills.flatMap((s) => s.quizAttempts || []);
  const avgQuizScore = quizAttempts.length
    ? Math.round(quizAttempts.reduce((sum, a) => sum + a.score, 0) / quizAttempts.length)
    : null;

  const revisionTopics = skills.filter((s) => s.needsRevision).map((s) => ({
    skillId: s.id,
    skillName: s.name,
    bestQuizScore: s.bestQuizScore,
  }));

  const projectsCompleted = (role.projects || []).filter((p) => p.status === 'Completed').length;

  // Weighted readiness computed strictly from real demonstrated progress
  const skillFactor = totalSkills ? (demonstratedSkills / totalSkills) * 55 : 0;
  const lessonFactor = allTopics.length ? (lessonsCompleted / allTopics.length) * 25 : 0;
  const projectFactor = Math.min(20, projectsCompleted * 10);
  const readinessScore = Math.round(skillFactor + lessonFactor + projectFactor);

  return {
    totalSkills,
    startedSkills,
    demonstratedSkills,
    lessonsCompleted,
    totalLessons: allTopics.length,
    practiceCompleted,
    totalPractice: allPractice.length,
    quizAttemptCount: quizAttempts.length,
    avgQuizScore,
    projectsCount: (role.projects || []).length,
    projectsCompleted,
    applicationsCount: (role.applications || []).length,
    revisionTopics,
    readinessScore,
  };
}

export function computeProgressiveUnlocks(roles = [], identity = {}) {
  const totals = roles.reduce(
    (acc, r) => {
      const p = computeRoleProgress(r);
      acc.demonstratedSkills += p.demonstratedSkills;
      acc.projectsCompleted += p.projectsCompleted;
      acc.maxReadiness = Math.max(acc.maxReadiness, p.readinessScore);
      return acc;
    },
    { demonstratedSkills: 0, projectsCompleted: 0, maxReadiness: 0 }
  );

  const hasIdentityBasics = Boolean(
    (identity.headline || '').trim() ||
      (identity.summary || '').trim() ||
      (identity.customBullets || []).length > 0
  );

  return {
    foundation: { unlocked: true, reason: 'Unlocked after onboarding.' },
    skillsPortfolio: {
      unlocked: totals.demonstratedSkills >= 1,
      reason:
        totals.demonstratedSkills >= 1
          ? 'Unlocked by demonstrating your first skill.'
          : 'Complete a skill’s lessons and pass its topic quiz (>=70%) to unlock Skills Portfolio.',
    },
    buildShowcase: {
      unlocked: totals.demonstratedSkills >= 2,
      reason:
        totals.demonstratedSkills >= 2
          ? 'Unlocked with 2+ demonstrated skills.'
          : `Demonstrate ${2 - totals.demonstratedSkills} more skill(s) via quizzes to unlock tailored Build & Showcase project recommendations.`,
    },
    identityAndOpportunities: {
      unlocked: totals.demonstratedSkills >= 2 && totals.projectsCompleted >= 1,
      reason:
        totals.demonstratedSkills >= 2 && totals.projectsCompleted >= 1
          ? 'Unlocked with demonstrated skills and completed project proof.'
          : 'Demonstrate 2+ skills and complete 1 real project to unlock Professional Identity & matched Opportunities.',
    },
    internshipsAndJobs: {
      unlocked:
        totals.demonstratedSkills >= 2 &&
        totals.projectsCompleted >= 1 &&
        (hasIdentityBasics || totals.maxReadiness >= 50),
      reason:
        totals.demonstratedSkills >= 2 &&
        totals.projectsCompleted >= 1 &&
        (hasIdentityBasics || totals.maxReadiness >= 50)
          ? 'Unlocked — you have verified skills, a finished project, and readiness foundation.'
          : 'Complete at least 1 project, demonstrate 2+ skills, and save your Professional Identity summary to unlock Internships & Jobs.',
    },
    totals,
  };
}

export class UnifiedDataStore {
  constructor() {
    const { adminDb, isFirebaseAdminConfigured } = initFirebaseAdmin();
    this.firestore = isFirebaseAdminConfigured ? adminDb : null;
    this.backendType = this.firestore ? 'firestore' : 'local-express-fallback';
  }

  async getOrCreateUser(uid, defaults = {}) {
    if (this.firestore) {
      const ref = this.firestore.collection('users').doc(uid);
      const snap = await ref.get();
      if (snap.exists) {
        return snap.data();
      }
      const created = createEmptyUserRecord({ uid, ...defaults });
      await ref.set(created);
      return created;
    }

    const db = readLocalDb();
    if (!db.users[uid]) {
      db.users[uid] = {
        userDoc: createEmptyUserRecord({ uid, ...defaults }),
        roles: {},
        history: [],
        mentorChats: [],
      };
      writeLocalDb(db);
    }
    return db.users[uid].userDoc;
  }

  async getUserBundle(uid, defaults = {}) {
    await this.getOrCreateUser(uid, defaults);

    if (this.firestore) {
      const userRef = this.firestore.collection('users').doc(uid);
      const [userSnap, rolesSnap, historySnap, chatsSnap] = await Promise.all([
        userRef.get(),
        userRef.collection('roles').orderBy('createdAt', 'asc').get(),
        userRef.collection('history').orderBy('timestamp', 'desc').limit(100).get(),
        userRef.collection('mentorChats').orderBy('timestamp', 'asc').limit(60).get(),
      ]);

      const userDoc = userSnap.data();
      const roles = rolesSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
      const history = historySnap.docs.map((d) => ({ id: d.id, ...d.data() }));
      const mentorChats = chatsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

      return { userDoc, roles, history, mentorChats };
    }

    const db = readLocalDb();
    const record = db.users[uid];
    return {
      userDoc: record.userDoc,
      roles: Object.values(record.roles || {}),
      history: [...(record.history || [])].sort((a, b) => (b.timestamp > a.timestamp ? 1 : -1)),
      mentorChats: record.mentorChats || [],
    };
  }

  async updateUserDoc(uid, partial) {
    if (this.firestore) {
      await this.firestore.collection('users').doc(uid).set(partial, { merge: true });
      const updated = await this.firestore.collection('users').doc(uid).get();
      return updated.data();
    }

    const db = readLocalDb();
    db.users[uid].userDoc = {
      ...db.users[uid].userDoc,
      ...partial,
      profile: partial.profile
        ? { ...db.users[uid].userDoc.profile, ...partial.profile }
        : db.users[uid].userDoc.profile,
      identity: partial.identity
        ? { ...db.users[uid].userDoc.identity, ...partial.identity }
        : db.users[uid].userDoc.identity,
    };
    writeLocalDb(db);
    return db.users[uid].userDoc;
  }

  async saveRole(uid, role) {
    const withTimestamp = { ...role, updatedAt: new Date().toISOString() };
    if (this.firestore) {
      await this.firestore
        .collection('users')
        .doc(uid)
        .collection('roles')
        .doc(role.id)
        .set(withTimestamp);
      return withTimestamp;
    }

    const db = readLocalDb();
    db.users[uid].roles[role.id] = withTimestamp;
    writeLocalDb(db);
    return withTimestamp;
  }

  async getRole(uid, roleId) {
    if (this.firestore) {
      const snap = await this.firestore
        .collection('users')
        .doc(uid)
        .collection('roles')
        .doc(roleId)
        .get();
      return snap.exists ? { id: snap.id, ...snap.data() } : null;
    }

    const db = readLocalDb();
    return db.users[uid]?.roles?.[roleId] || null;
  }

  async deleteRole(uid, roleId) {
    if (this.firestore) {
      await this.firestore
        .collection('users')
        .doc(uid)
        .collection('roles')
        .doc(roleId)
        .delete();
      return;
    }

    const db = readLocalDb();
    if (db.users[uid]?.roles) {
      delete db.users[uid].roles[roleId];
      writeLocalDb(db);
    }
  }

  async appendHistory(uid, event) {
    const entry = {
      id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      roleId: event.roleId || 'global',
      roleTitle: event.roleTitle || 'General',
      type: event.type || 'general',
      title: event.title,
      details: event.details || '',
    };

    if (this.firestore) {
      await this.firestore
        .collection('users')
        .doc(uid)
        .collection('history')
        .doc(entry.id)
        .set(entry);
      return entry;
    }

    const db = readLocalDb();
    db.users[uid].history.unshift(entry);
    db.users[uid].history = db.users[uid].history.slice(0, 200);
    writeLocalDb(db);
    return entry;
  }

  async appendMentorMessages(uid, messages) {
    if (this.firestore) {
      const col = this.firestore.collection('users').doc(uid).collection('mentorChats');
      const batch = this.firestore.batch();
      messages.forEach((msg) => {
        batch.set(col.doc(msg.id), msg);
      });
      await batch.commit();
      return;
    }

    const db = readLocalDb();
    db.users[uid].mentorChats.push(...messages);
    writeLocalDb(db);
  }

  async clearMentorChats(uid) {
    if (this.firestore) {
      const col = this.firestore.collection('users').doc(uid).collection('mentorChats');
      const snap = await col.get();
      const batch = this.firestore.batch();
      snap.docs.forEach((d) => batch.delete(d.ref));
      await batch.commit();
      return;
    }

    const db = readLocalDb();
    db.users[uid].mentorChats = [];
    writeLocalDb(db);
  }

  async getOpportunities() {
    if (this.firestore) {
      const snap = await this.firestore.collection('opportunities').get();
      if (!snap.empty) {
        return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      }
      return INITIAL_OPPORTUNITIES;
    }

    const db = readLocalDb();
    return db.opportunities;
  }

  async createOpportunity(opp) {
    if (this.firestore) {
      const ref = this.firestore.collection('opportunities').doc(opp.id);
      await ref.set(opp);
      return opp;
    }

    const db = readLocalDb();
    db.opportunities.unshift(opp);
    writeLocalDb(db);
    return opp;
  }
}
