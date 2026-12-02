export interface SurveySubmission {
  submissionId: string;
  createdAt: string;
  answers: number[];
  score: number;
  totalQuestions: number;
  ageGroup?: string;
  comment?: string;
}

const NTFY_TOPIC = 'vf-expo-ec-2026-dario-8k4m9x2p';
const NTFY_BASE = `https://ntfy.sh/${NTFY_TOPIC}`;
const LOCAL_CACHE_KEY = 'vf_expo_panel_cache_v1';

export function generateSubmissionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `sub_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export async function submitSurveyResponse(submission: SurveySubmission): Promise<boolean> {
  try {
    const res = await fetch(NTFY_BASE, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=UTF-8',
      },
      body: JSON.stringify(submission),
    });
    return res.ok;
  } catch {
    return false;
  }
}

function parseNtfyMessage(rawLine: string): SurveySubmission | null {
  try {
    const envelope = JSON.parse(rawLine);
    if (envelope?.event !== 'message' || typeof envelope.message !== 'string') {
      return null;
    }
    const payload = JSON.parse(envelope.message) as Partial<SurveySubmission>;
    if (
      !payload ||
      typeof payload.submissionId !== 'string' ||
      !Array.isArray(payload.answers) ||
      typeof payload.score !== 'number'
    ) {
      return null;
    }
    return {
      submissionId: payload.submissionId,
      createdAt:
        typeof payload.createdAt === 'string'
          ? payload.createdAt
          : new Date((envelope.time ?? Date.now() / 1000) * 1000).toISOString(),
      answers: payload.answers,
      score: payload.score,
      totalQuestions: typeof payload.totalQuestions === 'number' ? payload.totalQuestions : payload.answers.length,
      ageGroup: typeof payload.ageGroup === 'string' ? payload.ageGroup : undefined,
      comment: typeof payload.comment === 'string' ? payload.comment : undefined,
    };
  } catch {
    return null;
  }
}

export function loadLocalBackup(): SurveySubmission[] {
  try {
    const raw = localStorage.getItem(LOCAL_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLocalBackup(items: SurveySubmission[]): void {
  try {
    localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export function mergeSubmissions(
  existing: SurveySubmission[],
  incoming: SurveySubmission[]
): SurveySubmission[] {
  const map = new Map<string, SurveySubmission>();
  for (const item of existing) {
    map.set(item.submissionId, item);
  }
  for (const item of incoming) {
    const prev = map.get(item.submissionId);
    // Prefer entry with comment/ageGroup if an update arrived for the same submissionId
    if (!prev || (!prev.comment && item.comment) || (!prev.ageGroup && item.ageGroup)) {
      map.set(item.submissionId, { ...prev, ...item });
    }
  }
  return Array.from(map.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function fetchSurveyResponses(): Promise<SurveySubmission[]> {
  const cached = loadLocalBackup();
  try {
    const res = await fetch(`${NTFY_BASE}/json?poll=1&since=all`, {
      cache: 'no-store',
    });
    if (!res.ok) return cached;
    const text = await res.text();
    const lines = text
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const parsed: SurveySubmission[] = [];
    for (const line of lines) {
      const sub = parseNtfyMessage(line);
      if (sub) parsed.push(sub);
    }
    const merged = mergeSubmissions(cached, parsed);
    saveLocalBackup(merged);
    return merged;
  } catch {
    return cached;
  }
}

export function subscribeSurveyResponses(
  onSubmission: (submission: SurveySubmission) => void,
  onStatusChange?: (connected: boolean) => void
): () => void {
  if (typeof EventSource === 'undefined') {
    onStatusChange?.(false);
    return () => {};
  }

  const es = new EventSource(`${NTFY_BASE}/sse?since=all`);

  es.onopen = () => {
    onStatusChange?.(true);
  };

  es.onerror = () => {
    onStatusChange?.(false);
  };

  es.onmessage = (event) => {
    const sub = parseNtfyMessage(event.data);
    if (sub) {
      onSubmission(sub);
    }
  };

  return () => {
    es.close();
  };
}
