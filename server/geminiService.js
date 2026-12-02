/**
 * Secure backend Gemini API wrapper.
 * Reads GEMINI_API_KEY strictly from server environment variables.
 * Never invents AI success if the key is missing or the API fails.
 */

const GEMINI_ENDPOINT =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

export function isGeminiConfigured() {
  const key = process.env.GEMINI_API_KEY || '';
  return Boolean(key && !key.includes('your_gemini_api_key'));
}

async function callGeminiText({ systemInstruction, contents, responseMimeType }) {
  if (!isGeminiConfigured()) {
    return {
      ok: false,
      configured: false,
      error:
        'GEMINI_API_KEY is not configured in .env on the Express server. Add your key to enable live AI mentoring.',
    };
  }

  const key = process.env.GEMINI_API_KEY;
  const body = {
    system_instruction: systemInstruction
      ? { parts: [{ text: systemInstruction }] }
      : undefined,
    contents,
    generationConfig: {
      temperature: 0.5,
      ...(responseMimeType ? { responseMimeType } : {}),
    },
  };

  try {
    const res = await fetch(`${GEMINI_ENDPOINT}?key=${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        ok: false,
        configured: true,
        error: json?.error?.message || `Gemini API returned HTTP ${res.status}`,
      };
    }

    const text =
      json?.candidates?.[0]?.content?.parts
        ?.map((p) => p.text || '')
        .join('')
        .trim() || '';

    if (!text) {
      return {
        ok: false,
        configured: true,
        error: 'Gemini returned an empty response.',
      };
    }

    return { ok: true, configured: true, text };
  } catch (err) {
    return {
      ok: false,
      configured: true,
      error: err.message || 'Network error calling Gemini API.',
    };
  }
}

export async function runMentorConversation({
  profile,
  roles,
  activeRole,
  recentHistory,
  chatHistory,
  userMessage,
}) {
  const roleSummary = activeRole
    ? {
        title: activeRole.title,
        skills: (activeRole.skills || []).map((s) => ({
          id: s.id,
          name: s.name,
          status: s.status,
          bestQuizScore: s.bestQuizScore,
          needsRevision: s.needsRevision,
          topicsDone: (s.topics || []).filter((t) => t.completed).length,
          topicsTotal: (s.topics || []).length,
        })),
        projectsCount: (activeRole.projects || []).length,
        applicationsCount: (activeRole.applications || []).length,
      }
    : null;

  const systemInstruction = `You are the CareerOS AI Career Mentor connected to all 8 CareerOS blocks (Discover, Roadmap, Learn & Upskill, Build & Showcase, Opportunities, Professional Identity, Internships & Jobs, AI Career Agent).

Student Context (REAL DATABASE STATE — NEVER invent completed skills or fake scores):
- Name: ${profile.name || 'Student'}
- Education: ${profile.degree || ''} ${profile.branch || ''} (${profile.year || ''}), ${profile.college || ''}
- Existing Knowledge: ${(profile.existingKnowledge || []).join(', ') || 'Starting from scratch'}
- Interests: ${(profile.interests || []).join(', ') || 'Not specified'}
- Study Hours/Day: ${profile.dailyStudyHours || 2}
- Learning Language: ${profile.learningLanguage || 'English'}
- Target Goal: ${profile.targetGoal || 'Not specified'}
- Selected Roles: ${(roles || []).map((r) => `${r.title} (${r.readinessScore || 0}% ready)`).join(', ') || 'None'}
- Active Role Detail: ${JSON.stringify(roleSummary)}
- Recent Activity: ${JSON.stringify((recentHistory || []).slice(0, 6))}

Rules:
1. Teach concepts in simple, encouraging, step-by-step language tailored to the student's level.
2. Reference ONLY real skills, scores, projects, and topics from the context above. Never pretend a skill is demonstrated if its status is not "demonstrated".
3. Never invent YouTube playlist URLs. Recommend official documentation or topics inside their CareerOS Skill Learning page.
4. Always end with a clear, concrete "Recommended Next Action" inside CareerOS.`;

  const contents = [
    ...(chatHistory || []).slice(-10).map((m) => ({
      role: m.sender === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }],
    })),
    { role: 'user', parts: [{ text: userMessage }] },
  ];

  const result = await callGeminiText({ systemInstruction, contents });
  if (!result.ok) {
    return result;
  }

  return {
    ok: true,
    configured: true,
    provider: 'Gemini 2.5 Flash (Secure Backend)',
    reply: result.text,
  };
}

export async function requestRoadmapModification({ profile, role, instruction }) {
  const compactSkills = (role.skills || []).map((s) => ({
    id: s.id,
    name: s.name,
    phaseTitle: s.phaseTitle,
    status: s.status,
    bestQuizScore: s.bestQuizScore,
    estimatedHours: s.estimatedHours,
    whatFirst: s.whatFirst,
    whyNeeded: s.whyNeeded,
    whatNext: s.whatNext,
  }));

  const systemInstruction = `You are a curriculum architect for CareerOS.
Given the student's profile, current role roadmap, and modification request, return STRICT JSON ONLY (no markdown fences) with this exact shape:
{
  "explanation": "1-2 sentence summary of what changed and why",
  "updates": [
    { "skillId": "existing-id", "estimatedHours": 8, "needsRevision": true, "whatNext": "updated guidance" }
  ],
  "newSkill": null OR {
    "name": "Skill Name",
    "phaseTitle": "Phase 2 · Core Engineering",
    "estimatedHours": 8,
    "prerequisites": ["..."],
    "whatFirst": "...",
    "whyNeeded": "...",
    "whatNext": "...",
    "explanation": "...",
    "topics": [{ "title": "...", "summary": "..." }]
  }
}`;

  const prompt = `Student: ${profile.name}, dailyStudyHours=${profile.dailyStudyHours}, existingKnowledge=${(profile.existingKnowledge || []).join(', ')}.
Role: ${role.title}
Current Skills: ${JSON.stringify(compactSkills)}
Student Request: ${instruction}`;

  const result = await callGeminiText({
    systemInstruction,
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    responseMimeType: 'application/json',
  });

  if (!result.ok) return result;

  try {
    const parsed = JSON.parse(result.text);
    return { ok: true, configured: true, modification: parsed };
  } catch {
    return {
      ok: false,
      configured: true,
      error: 'Gemini returned invalid JSON for roadmap modification.',
    };
  }
}
