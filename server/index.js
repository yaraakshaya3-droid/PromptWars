import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { hashPassword, verifyPassword, signToken, verifyToken } from './auth.js';
import { initFirebaseAdmin } from './firebaseAdmin.js';
import {
  UnifiedDataStore,
  createEmptyRoleRecord,
  computeRoleProgress,
  computeProgressiveUnlocks,
} from './dataStore.js';
import { buildAdaptiveRoleBlueprint } from './roleBlueprints.js';
import {
  isGeminiConfigured,
  runMentorConversation,
  requestRoadmapModification,
} from './geminiService.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 4000;

const app = express();
app.use(cors());
app.use(express.json({ limit: '2mb' }));

const { adminAuth, isFirebaseAdminConfigured } = initFirebaseAdmin();
const store = new UnifiedDataStore();

// Local fallback credentials store (used ONLY when Firebase Admin is not configured in .env)
const LOCAL_AUTH_FILE = path.join(__dirname, 'data', 'local-auth.json');
function readLocalAuth() {
  const dir = path.dirname(LOCAL_AUTH_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(LOCAL_AUTH_FILE)) {
    fs.writeFileSync(LOCAL_AUTH_FILE, JSON.stringify({ accounts: {} }, null, 2), 'utf8');
    return { accounts: {} };
  }
  try {
    return JSON.parse(fs.readFileSync(LOCAL_AUTH_FILE, 'utf8'));
  } catch {
    return { accounts: {} };
  }
}
function writeLocalAuth(data) {
  const dir = path.dirname(LOCAL_AUTH_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(LOCAL_AUTH_FILE, JSON.stringify(data, null, 2), 'utf8');
}

async function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  if (isFirebaseAdminConfigured && adminAuth) {
    try {
      const decoded = await adminAuth.verifyIdToken(token);
      req.uid = decoded.uid;
      req.email = decoded.email || '';
      req.name = decoded.name || '';
      return next();
    } catch {
      return res.status(401).json({ error: 'Invalid or expired Firebase ID token.' });
    }
  }

  // Local Express fallback token verification
  const decoded = verifyToken(token);
  if (!decoded || !decoded.uid) {
    return res.status(401).json({ error: 'Invalid or expired session token.' });
  }
  req.uid = decoded.uid;
  req.email = decoded.email || '';
  req.name = decoded.name || '';
  next();
}

function enrichBundle({ userDoc, roles, history, mentorChats }) {
  const enrichedRoles = (roles || []).map((r) => ({
    ...r,
    progress: computeRoleProgress(r),
  }));
  const unlocks = computeProgressiveUnlocks(enrichedRoles, userDoc.identity);
  return {
    user: userDoc,
    roles: enrichedRoles,
    history,
    mentorChats,
    unlocks,
    meta: {
      storageBackend: store.backendType,
      firebaseAdminConfigured: isFirebaseAdminConfigured,
      geminiConfigured: isGeminiConfigured(),
    },
  };
}

function buildFallbackMentorReply({ profile, roles, activeRole, userMessage }) {
  const role = activeRole || roles[0];
  const progress = role ? computeRoleProgress(role) : null;
  const nextSkill = role?.skills?.find((s) => s.status !== 'demonstrated');
  const lower = userMessage.toLowerCase();

  if (!role) {
    return `Gemini API is not configured on the Express server yet (add GEMINI_API_KEY in .env for live AI mentoring).\n\nFrom your current workspace: you haven't added a target career role yet. Go to **My Career Roles** or **Discover** to add your first role.\n\nRecommended Next Action: Add a career role in My Career Roles.`;
  }

  if (lower.includes('next') || lower.includes('what should') || lower.includes('learn')) {
    return `[Server Status: GEMINI_API_KEY not configured — Rule-Based Guidance]\n\nFor **${role.title}** (Readiness: ${progress.readinessScore}%):\n• Demonstrated skills: ${progress.demonstratedSkills}/${progress.totalSkills}\n• Lessons completed: ${progress.lessonsCompleted}/${progress.totalLessons}\n\n${
      nextSkill
        ? `Recommended Next Action: Open **${nextSkill.name}** inside **${role.title}**, complete its step-by-step lessons, and pass the topic quiz (>=70%) to demonstrate the skill.`
        : `You have demonstrated all skills in ${role.title}! Head to Build & Showcase to complete a portfolio project.`
    }`;
  }

  if (lower.includes('quiz') || lower.includes('weak') || lower.includes('revision')) {
    const rev = progress.revisionTopics;
    return `[Server Status: GEMINI_API_KEY not configured — Rule-Based Guidance]\n\n${
      rev.length
        ? `Topics currently flagged for revision in **${role.title}**: ${rev.map((r) => `${r.skillName} (best: ${r.bestQuizScore ?? 0}%)`).join(', ')}. Review their documentation and retake the quiz.`
        : `No weak topics flagged yet in **${role.title}**. Open any skill learning page and take its topic quiz to test your understanding.`
    }\n\nRecommended Next Action: Open a skill page and attempt its Practice & Quiz tab.`;
  }

  return `[Server Status: GEMINI_API_KEY not configured — Rule-Based Guidance]\n\nHello ${profile.name || 'Student'}! Once you add \`GEMINI_API_KEY\` in \`.env\`, this mentor will provide full conversational teaching, custom quizzes, and interview coaching.\n\nRight now your **${role.title}** readiness is **${progress.readinessScore}%** (${progress.demonstratedSkills}/${progress.totalSkills} skills demonstrated, ${progress.projectsCompleted} projects completed).\n\nRecommended Next Action: ${
    nextSkill ? `Start or continue "${nextSkill.name}" in ${role.title}.` : 'Work on a project in Build & Showcase.'
  }`;
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    storageBackend: store.backendType,
    firebaseAdminConfigured: isFirebaseAdminConfigured,
    geminiConfigured: isGeminiConfigured(),
  });
});

// Local fallback Auth routes (used only when Firebase Client/Admin isn't configured in .env)
app.post('/api/auth/register', async (req, res) => {
  if (isFirebaseAdminConfigured) {
    return res.status(400).json({ error: 'Use Firebase Authentication client SDK when Firebase is configured.' });
  }
  const { name, email, password } = req.body || {};
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanName = String(name || '').trim();

  if (!cleanName || !cleanEmail || !password || String(password).length < 6) {
    return res.status(400).json({ error: 'Name, valid email, and password (min 6 chars) are required.' });
  }

  const authDb = readLocalAuth();
  if (authDb.accounts[cleanEmail]) {
    return res.status(409).json({ error: 'An account with this email already exists. Please sign in.' });
  }

  const uid = `stu-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  authDb.accounts[cleanEmail] = {
    uid,
    name: cleanName,
    email: cleanEmail,
    passwordHash: hashPassword(String(password)),
  };
  writeLocalAuth(authDb);

  const bundle = await store.getUserBundle(uid, { name: cleanName, email: cleanEmail });
  const token = signToken({ uid, email: cleanEmail, name: cleanName });
  res.status(201).json({ token, ...enrichBundle(bundle) });
});

app.post('/api/auth/login', async (req, res) => {
  if (isFirebaseAdminConfigured) {
    return res.status(400).json({ error: 'Use Firebase Authentication client SDK when Firebase is configured.' });
  }
  const { email, password } = req.body || {};
  const cleanEmail = String(email || '').trim().toLowerCase();
  const authDb = readLocalAuth();
  const account = authDb.accounts[cleanEmail];
  if (!account || !verifyPassword(String(password || ''), account.passwordHash)) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  const bundle = await store.getUserBundle(account.uid, { name: account.name, email: account.email });
  const token = signToken({ uid: account.uid, email: account.email, name: account.name });
  res.json({ token, ...enrichBundle(bundle) });
});

app.get('/api/workspace', requireAuth, async (req, res) => {
  try {
    const bundle = await store.getUserBundle(req.uid, { name: req.name, email: req.email });
    res.json(enrichBundle(bundle));
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to load workspace from database.' });
  }
});

app.post('/api/onboarding', requireAuth, async (req, res) => {
  try {
    const {
      name,
      college,
      degree,
      branch,
      year,
      existingKnowledge = [],
      interests = [],
      desiredRoles = [],
      dailyStudyHours = 2,
      targetCareerGoal = '',
      targetDate = '',
      learningLanguage = 'English',
      learningPreference = 'Hands-on Projects + Video Playlists',
    } = req.body || {};

    if (!String(name || '').trim() || !Array.isArray(desiredRoles) || desiredRoles.length === 0) {
      return res.status(400).json({ error: 'Please provide your name and select at least one desired job role.' });
    }

    await store.getOrCreateUser(req.uid, { name, email: req.email });

    const cleanProfile = {
      name: String(name).trim(),
      email: req.email || '',
      college: String(college || '').trim(),
      degree: String(degree || '').trim(),
      branch: String(branch || '').trim(),
      year: String(year || '').trim(),
      existingKnowledge: Array.isArray(existingKnowledge) ? existingKnowledge : [],
      interests: Array.isArray(interests) ? interests : [],
      desiredRoles,
      dailyStudyHours: Math.max(0.5, Number(dailyStudyHours) || 2),
      targetCareerGoal: String(targetCareerGoal || '').trim(),
      targetDate: String(targetDate || '').trim(),
      learningLanguage: String(learningLanguage || 'English'),
      learningPreference: String(learningPreference || 'Hands-on Projects + Video Playlists'),
    };

    await store.updateUserDoc(req.uid, {
      onboardingCompleted: true,
      profile: cleanProfile,
    });

    // Create a dedicated isolated dashboard + roadmap for each chosen role
    for (const roleTitle of desiredRoles) {
      const slug = roleTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const roleId = `role-${slug}`;
      const existing = await store.getRole(req.uid, roleId);
      if (!existing) {
        const roleDoc = createEmptyRoleRecord({
          roleId,
          title: roleTitle,
          studentProfile: cleanProfile,
        });
        await store.saveRole(req.uid, roleDoc);
        await store.appendHistory(req.uid, {
          roleId,
          roleTitle,
          type: 'roadmap',
          title: `Initialized ${roleTitle} learning roadmap`,
          details: `${roleDoc.skills.length} skills planned at ${cleanProfile.dailyStudyHours} hrs/day.`,
        });
      }
    }

    await store.appendHistory(req.uid, {
      type: 'onboarding',
      title: 'Completed CareerOS Discovery Onboarding',
      details: `Selected ${desiredRoles.length} role(s): ${desiredRoles.join(', ')}.`,
    });

    const bundle = await store.getUserBundle(req.uid);
    res.json(enrichBundle(bundle));
  } catch (err) {
    res.status(500).json({ error: err.message || 'Onboarding failed.' });
  }
});

app.put('/api/profile', requireAuth, async (req, res) => {
  try {
    const updated = await store.updateUserDoc(req.uid, {
      profile: req.body?.profile || {},
    });
    await store.appendHistory(req.uid, {
      type: 'profile',
      title: 'Updated student profile & preferences',
    });
    res.json({ user: updated });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to update profile.' });
  }
});

app.put('/api/identity', requireAuth, async (req, res) => {
  try {
    const updated = await store.updateUserDoc(req.uid, {
      identity: req.body?.identity || {},
    });
    await store.appendHistory(req.uid, {
      type: 'identity',
      title: 'Updated Professional Identity & Resume details',
    });
    const bundle = await store.getUserBundle(req.uid);
    res.json({ user: updated, unlocks: computeProgressiveUnlocks(bundle.roles, updated.identity) });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to update identity.' });
  }
});

app.post('/api/roles', requireAuth, async (req, res) => {
  try {
    const title = String(req.body?.title || '').trim();
    if (!title) return res.status(400).json({ error: 'Role title is required.' });

    const bundle = await store.getUserBundle(req.uid);
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const roleId = `role-${slug}`;
    if (bundle.roles.some((r) => r.id === roleId)) {
      return res.status(409).json({ error: `You already track ${title}.` });
    }

    const roleDoc = createEmptyRoleRecord({
      roleId,
      title,
      studentProfile: bundle.userDoc.profile,
    });
    await store.saveRole(req.uid, roleDoc);

    const nextDesired = Array.from(new Set([...(bundle.userDoc.profile.desiredRoles || []), title]));
    await store.updateUserDoc(req.uid, { profile: { desiredRoles: nextDesired } });
    await store.appendHistory(req.uid, {
      roleId,
      roleTitle: title,
      type: 'roadmap',
      title: `Added career role: ${title}`,
      details: `${roleDoc.skills.length} skills initialized.`,
    });

    const nextBundle = await store.getUserBundle(req.uid);
    res.status(201).json(enrichBundle(nextBundle));
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to add role.' });
  }
});

app.delete('/api/roles/:roleId', requireAuth, async (req, res) => {
  try {
    const role = await store.getRole(req.uid, req.params.roleId);
    if (!role) return res.status(404).json({ error: 'Role not found.' });
    await store.deleteRole(req.uid, req.params.roleId);
    await store.appendHistory(req.uid, {
      type: 'roadmap',
      title: `Removed role: ${role.title}`,
    });
    const nextBundle = await store.getUserBundle(req.uid);
    res.json(enrichBundle(nextBundle));
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to delete role.' });
  }
});

app.post('/api/roles/:roleId/roadmap/regenerate', requireAuth, async (req, res) => {
  try {
    const bundle = await store.getUserBundle(req.uid);
    const role = await store.getRole(req.uid, req.params.roleId);
    if (!role) return res.status(404).json({ error: 'Role not found.' });

    const blueprint = buildAdaptiveRoleBlueprint(role.title, {
      ...bundle.userDoc.profile,
      dailyStudyHours: req.body?.dailyStudyHours || bundle.userDoc.profile.dailyStudyHours,
      targetDate: req.body?.targetDate || role.targetDate,
    });

    const updatedRole = {
      ...role,
      estimatedDays: blueprint.estimatedDays,
      dailyStudyHours: blueprint.dailyStudyHours,
      targetDate: blueprint.targetDate,
      phases: blueprint.phases,
      skills: blueprint.skills,
    };
    await store.saveRole(req.uid, updatedRole);
    await store.appendHistory(req.uid, {
      roleId: role.id,
      roleTitle: role.title,
      type: 'roadmap',
      title: `Regenerated ${role.title} roadmap`,
    });

    const nextBundle = await store.getUserBundle(req.uid);
    res.json(enrichBundle(nextBundle));
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to regenerate roadmap.' });
  }
});

app.put('/api/roles/:roleId/roadmap', requireAuth, async (req, res) => {
  try {
    const role = await store.getRole(req.uid, req.params.roleId);
    if (!role) return res.status(404).json({ error: 'Role not found.' });
    const { skills, phases, targetDate } = req.body || {};

    const updatedRole = {
      ...role,
      skills: Array.isArray(skills) ? skills : role.skills,
      phases: Array.isArray(phases) ? phases : role.phases,
      targetDate: targetDate !== undefined ? targetDate : role.targetDate,
    };
    await store.saveRole(req.uid, updatedRole);
    await store.appendHistory(req.uid, {
      roleId: role.id,
      roleTitle: role.title,
      type: 'roadmap',
      title: `Edited roadmap for ${role.title}`,
    });

    const nextBundle = await store.getUserBundle(req.uid);
    res.json(enrichBundle(nextBundle));
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to update roadmap.' });
  }
});

app.post('/api/roles/:roleId/roadmap/ai-modify', requireAuth, async (req, res) => {
  try {
    const instruction = String(req.body?.instruction || '').trim();
    if (!instruction) return res.status(400).json({ error: 'Modification instruction is required.' });

    const bundle = await store.getUserBundle(req.uid);
    const role = await store.getRole(req.uid, req.params.roleId);
    if (!role) return res.status(404).json({ error: 'Role not found.' });

    const aiRes = await requestRoadmapModification({
      profile: bundle.userDoc.profile,
      role,
      instruction,
    });

    if (!aiRes.ok) {
      return res.status(aiRes.configured ? 502 : 503).json({
        error: aiRes.error,
        geminiConfigured: aiRes.configured,
      });
    }

    const mod = aiRes.modification;
    let nextSkills = [...(role.skills || [])];
    if (Array.isArray(mod.updates)) {
      nextSkills = nextSkills.map((sk) => {
        const patch = mod.updates.find((u) => u.skillId === sk.id);
        return patch ? { ...sk, ...patch } : sk;
      });
    }
    if (mod.newSkill && mod.newSkill.name) {
      const newId = `skill-${Date.now()}`;
      nextSkills.push({
        id: newId,
        name: mod.newSkill.name,
        phaseId: 'phase-ai',
        phaseTitle: mod.newSkill.phaseTitle || 'AI Adapted Module',
        order: nextSkills.length + 1,
        estimatedHours: Number(mod.newSkill.estimatedHours) || 8,
        prerequisites: mod.newSkill.prerequisites || [],
        whatFirst: mod.newSkill.whatFirst || '',
        whyNeeded: mod.newSkill.whyNeeded || '',
        whatNext: mod.newSkill.whatNext || '',
        explanation: mod.newSkill.explanation || '',
        status: 'not_started',
        topics: (mod.newSkill.topics || []).map((t, i) => ({
          id: `${newId}-t-${i + 1}`,
          title: t.title,
          summary: t.summary || '',
          completed: false,
        })),
        resources: [],
        practiceExercises: [],
        quiz: [],
        quizAttempts: [],
        bestQuizScore: null,
        needsRevision: false,
      });
    }

    await store.saveRole(req.uid, { ...role, skills: nextSkills });
    await store.appendHistory(req.uid, {
      roleId: role.id,
      roleTitle: role.title,
      type: 'roadmap',
      title: `AI modified ${role.title} roadmap`,
      details: mod.explanation || instruction,
    });

    const nextBundle = await store.getUserBundle(req.uid);
    res.json({ explanation: mod.explanation, ...enrichBundle(nextBundle) });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to modify roadmap.' });
  }
});

// Skill Lesson & Practice & Quiz
app.post('/api/roles/:roleId/skills/:skillId/lesson', requireAuth, async (req, res) => {
  try {
    const role = await store.getRole(req.uid, req.params.roleId);
    if (!role) return res.status(404).json({ error: 'Role not found.' });
    const { topicId } = req.body || {};

    let toggledTitle = '';
    let completedState = false;
    const nextSkills = (role.skills || []).map((sk) => {
      if (sk.id !== req.params.skillId) return sk;
      const nextTopics = (sk.topics || []).map((t) => {
        if (t.id !== topicId) return t;
        toggledTitle = t.title;
        completedState = !t.completed;
        return { ...t, completed: completedState };
      });
      const anyDone = nextTopics.some((t) => t.completed);
      const nextStatus = sk.status === 'demonstrated' ? 'demonstrated' : anyDone ? 'learning' : 'not_started';
      return { ...sk, topics: nextTopics, status: nextStatus };
    });

    if (!toggledTitle) return res.status(404).json({ error: 'Topic lesson not found.' });

    await store.saveRole(req.uid, { ...role, skills: nextSkills });
    await store.appendHistory(req.uid, {
      roleId: role.id,
      roleTitle: role.title,
      type: 'lesson',
      title: `${completedState ? 'Completed' : 'Reopened'} lesson: ${toggledTitle}`,
    });

    const nextBundle = await store.getUserBundle(req.uid);
    res.json(enrichBundle(nextBundle));
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to update lesson.' });
  }
});

app.post('/api/roles/:roleId/skills/:skillId/practice', requireAuth, async (req, res) => {
  try {
    const role = await store.getRole(req.uid, req.params.roleId);
    if (!role) return res.status(404).json({ error: 'Role not found.' });
    const { exerciseId } = req.body || {};

    let toggledTitle = '';
    let completedState = false;
    const nextSkills = (role.skills || []).map((sk) => {
      if (sk.id !== req.params.skillId) return sk;
      const nextPrac = (sk.practiceExercises || []).map((p) => {
        if (p.id !== exerciseId) return p;
        toggledTitle = p.title;
        completedState = !p.completed;
        return { ...p, completed: completedState };
      });
      const nextStatus = sk.status === 'not_started' && completedState ? 'learning' : sk.status;
      return { ...sk, practiceExercises: nextPrac, status: nextStatus };
    });

    if (!toggledTitle) return res.status(404).json({ error: 'Exercise not found.' });

    await store.saveRole(req.uid, { ...role, skills: nextSkills });
    await store.appendHistory(req.uid, {
      roleId: role.id,
      roleTitle: role.title,
      type: 'practice',
      title: `${completedState ? 'Completed' : 'Reopened'} practice: ${toggledTitle}`,
    });

    const nextBundle = await store.getUserBundle(req.uid);
    res.json(enrichBundle(nextBundle));
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to update practice.' });
  }
});

app.post('/api/roles/:roleId/skills/:skillId/quiz', requireAuth, async (req, res) => {
  try {
    const role = await store.getRole(req.uid, req.params.roleId);
    if (!role) return res.status(404).json({ error: 'Role not found.' });

    const skill = (role.skills || []).find((s) => s.id === req.params.skillId);
    if (!skill) return res.status(404).json({ error: 'Skill not found.' });
    if (!skill.quiz || skill.quiz.length === 0) {
      return res.status(400).json({ error: 'No quiz questions available for this skill.' });
    }

    const answers = req.body?.answers || {};
    let correctCount = 0;
    const questionResults = skill.quiz.map((q) => {
      const chosen = Number(answers[q.id]);
      const isCorrect = chosen === q.correctIndex;
      if (isCorrect) correctCount += 1;
      return {
        questionId: q.id,
        question: q.question,
        chosenIndex: chosen,
        correctIndex: q.correctIndex,
        isCorrect,
        explanation: q.explanation,
      };
    });

    const score = Math.round((correctCount / skill.quiz.length) * 100);
    const passed = score >= 70;
    const attempt = {
      id: `qa-${Date.now()}`,
      timestamp: new Date().toISOString(),
      score,
      correctCount,
      totalQuestions: skill.quiz.length,
      passed,
    };

    const nextSkills = role.skills.map((sk) => {
      if (sk.id !== skill.id) return sk;
      const best = Math.max(sk.bestQuizScore ?? 0, score);
      return {
        ...sk,
        quizAttempts: [attempt, ...(sk.quizAttempts || [])].slice(0, 15),
        bestQuizScore: best,
        needsRevision: !passed && best < 70,
        status: passed || sk.status === 'demonstrated' ? 'demonstrated' : 'learning',
      };
    });

    await store.saveRole(req.uid, { ...role, skills: nextSkills });
    await store.appendHistory(req.uid, {
      roleId: role.id,
      roleTitle: role.title,
      type: 'quiz',
      title: `${passed ? 'Passed' : 'Attempted'} ${skill.name} quiz (${score}%)`,
      details: passed
        ? `Skill "${skill.name}" marked as Demonstrated.`
        : `Scored ${score}% (<70% pass threshold). Flagged for revision.`,
    });

    const nextBundle = await store.getUserBundle(req.uid);
    res.json({ attempt, questionResults, ...enrichBundle(nextBundle) });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to grade quiz.' });
  }
});

// Projects per Role
app.post('/api/roles/:roleId/projects', requireAuth, async (req, res) => {
  try {
    const role = await store.getRole(req.uid, req.params.roleId);
    if (!role) return res.status(404).json({ error: 'Role not found.' });
    const { title, summary, skillsUsed = [], status = 'In Progress', repoUrl = '', demoUrl = '' } = req.body || {};
    if (!String(title || '').trim()) return res.status(400).json({ error: 'Project title is required.' });

    const newProject = {
      id: `proj-${Date.now()}`,
      title: String(title).trim(),
      summary: String(summary || '').trim(),
      skillsUsed: Array.isArray(skillsUsed) ? skillsUsed : [],
      status,
      repoUrl: String(repoUrl || '').trim(),
      demoUrl: String(demoUrl || '').trim(),
      createdAt: new Date().toISOString(),
    };

    await store.saveRole(req.uid, {
      ...role,
      projects: [newProject, ...(role.projects || [])],
    });
    await store.appendHistory(req.uid, {
      roleId: role.id,
      roleTitle: role.title,
      type: 'project',
      title: `Created project: ${newProject.title}`,
      details: `Status: ${status}`,
    });

    const nextBundle = await store.getUserBundle(req.uid);
    res.status(201).json(enrichBundle(nextBundle));
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to create project.' });
  }
});

app.patch('/api/roles/:roleId/projects/:projectId', requireAuth, async (req, res) => {
  try {
    const role = await store.getRole(req.uid, req.params.roleId);
    if (!role) return res.status(404).json({ error: 'Role not found.' });
    let targetTitle = '';
    const nextProjects = (role.projects || []).map((p) => {
      if (p.id !== req.params.projectId) return p;
      targetTitle = p.title;
      return { ...p, ...req.body };
    });
    if (!targetTitle) return res.status(404).json({ error: 'Project not found.' });

    await store.saveRole(req.uid, { ...role, projects: nextProjects });
    await store.appendHistory(req.uid, {
      roleId: role.id,
      roleTitle: role.title,
      type: 'project',
      title: `Updated project "${targetTitle}"`,
      details: req.body?.status ? `Status: ${req.body.status}` : '',
    });

    const nextBundle = await store.getUserBundle(req.uid);
    res.json(enrichBundle(nextBundle));
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to update project.' });
  }
});

// Applications & Interview Prep per Role
app.post('/api/roles/:roleId/applications', requireAuth, async (req, res) => {
  try {
    const role = await store.getRole(req.uid, req.params.roleId);
    if (!role) return res.status(404).json({ error: 'Role not found.' });
    const { company, position, location = 'Remote', status = 'Saved', notes = '' } = req.body || {};
    if (!String(company || '').trim() || !String(position || '').trim()) {
      return res.status(400).json({ error: 'Company and position are required.' });
    }

    const appItem = {
      id: `app-${Date.now()}`,
      company: String(company).trim(),
      position: String(position).trim(),
      location,
      status,
      notes,
      updatedAt: new Date().toISOString(),
    };

    await store.saveRole(req.uid, {
      ...role,
      applications: [appItem, ...(role.applications || [])],
    });
    await store.appendHistory(req.uid, {
      roleId: role.id,
      roleTitle: role.title,
      type: 'application',
      title: `Added application: ${appItem.position} at ${appItem.company}`,
      details: `Stage: ${appItem.status}`,
    });

    const nextBundle = await store.getUserBundle(req.uid);
    res.status(201).json(enrichBundle(nextBundle));
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to save application.' });
  }
});

app.patch('/api/roles/:roleId/applications/:appId', requireAuth, async (req, res) => {
  try {
    const role = await store.getRole(req.uid, req.params.roleId);
    if (!role) return res.status(404).json({ error: 'Role not found.' });
    let label = '';
    const nextApps = (role.applications || []).map((a) => {
      if (a.id !== req.params.appId) return a;
      label = `${a.position} at ${a.company}`;
      return { ...a, ...req.body, updatedAt: new Date().toISOString() };
    });
    if (!label) return res.status(404).json({ error: 'Application not found.' });

    await store.saveRole(req.uid, { ...role, applications: nextApps });
    await store.appendHistory(req.uid, {
      roleId: role.id,
      roleTitle: role.title,
      type: 'application',
      title: `Updated application: ${label}`,
      details: req.body?.status ? `Stage: ${req.body.status}` : '',
    });

    const nextBundle = await store.getUserBundle(req.uid);
    res.json(enrichBundle(nextBundle));
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to update application.' });
  }
});

app.put('/api/roles/:roleId/interview', requireAuth, async (req, res) => {
  try {
    const role = await store.getRole(req.uid, req.params.roleId);
    if (!role) return res.status(404).json({ error: 'Role not found.' });
    await store.saveRole(req.uid, {
      ...role,
      interviewPrep: Array.isArray(req.body?.interviewPrep) ? req.body.interviewPrep : role.interviewPrep,
    });
    const nextBundle = await store.getUserBundle(req.uid);
    res.json(enrichBundle(nextBundle));
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to update interview prep.' });
  }
});

// Opportunities
app.get('/api/opportunities', async (_req, res) => {
  try {
    const opportunities = await store.getOpportunities();
    res.json({ opportunities });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to load opportunities.' });
  }
});

app.post('/api/opportunities', requireAuth, async (req, res) => {
  try {
    const { title, type = 'Hackathon', organizer = '', deadline = '', mode = 'Online', reward = '', targetRoles = [] } = req.body || {};
    if (!String(title || '').trim()) return res.status(400).json({ error: 'Title is required.' });
    const bundle = await store.getUserBundle(req.uid);
    const opp = {
      id: `opp-${Date.now()}`,
      title: String(title).trim(),
      type,
      organizer: organizer || bundle.userDoc.profile.college || 'Student Community',
      deadline,
      mode,
      reward,
      targetRoles: Array.isArray(targetRoles) ? targetRoles : [],
      authorUid: req.uid,
      postedBy: bundle.userDoc.profile.name || 'Student',
      isCurated: false,
      createdAt: new Date().toISOString(),
    };
    await store.createOpportunity(opp);
    await store.appendHistory(req.uid, {
      type: 'opportunity',
      title: `Posted community opportunity: ${opp.title}`,
    });
    res.status(201).json({ opportunity: opp });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to publish opportunity.' });
  }
});

// AI Career Mentor
app.post('/api/ai/mentor', requireAuth, async (req, res) => {
  try {
    const message = String(req.body?.message || '').trim();
    const roleId = req.body?.roleId || '';
    if (!message) return res.status(400).json({ error: 'Message is required.' });

    const bundle = await store.getUserBundle(req.uid);
    const activeRole = bundle.roles.find((r) => r.id === roleId) || bundle.roles[0] || null;

    const userMsg = {
      id: `chat-u-${Date.now()}`,
      sender: 'user',
      roleId: activeRole?.id || 'global',
      timestamp: new Date().toISOString(),
      text: message,
    };

    let mentorMsg;
    let aiMeta = { aiPowered: false, provider: 'Rule-Based Fallback (GEMINI_API_KEY not set)' };

    if (isGeminiConfigured()) {
      const geminiRes = await runMentorConversation({
        profile: bundle.userDoc.profile,
        roles: bundle.roles,
        activeRole,
        recentHistory: bundle.history,
        chatHistory: bundle.mentorChats,
        userMessage: message,
      });

      if (!geminiRes.ok) {
        return res.status(502).json({
          error: `Gemini API call failed: ${geminiRes.error}`,
        });
      }

      aiMeta = { aiPowered: true, provider: geminiRes.provider };
      mentorMsg = {
        id: `chat-a-${Date.now() + 1}`,
        sender: 'mentor',
        roleId: activeRole?.id || 'global',
        timestamp: new Date().toISOString(),
        provider: geminiRes.provider,
        aiPowered: true,
        text: geminiRes.reply,
      };
    } else {
      mentorMsg = {
        id: `chat-a-${Date.now() + 1}`,
        sender: 'mentor',
        roleId: activeRole?.id || 'global',
        timestamp: new Date().toISOString(),
        provider: aiMeta.provider,
        aiPowered: false,
        text: buildFallbackMentorReply({
          profile: bundle.userDoc.profile,
          roles: bundle.roles,
          activeRole,
          userMessage: message,
        }),
      };
    }

    await store.appendMentorMessages(req.uid, [userMsg, mentorMsg]);
    const nextBundle = await store.getUserBundle(req.uid);
    res.json({ ...aiMeta, ...enrichBundle(nextBundle) });
  } catch (err) {
    res.status(500).json({ error: err.message || 'AI mentor request failed.' });
  }
});

app.delete('/api/ai/mentor/chats', requireAuth, async (req, res) => {
  try {
    await store.clearMentorChats(req.uid);
    const nextBundle = await store.getUserBundle(req.uid);
    res.json(enrichBundle(nextBundle));
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to clear chat history.' });
  }
});

const distPath = path.resolve(__dirname, '..', 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`CareerOS Express backend running at http://localhost:${PORT} [${store.backendType}]`);
});
