const STORAGE_KEY = 'gymfixer_anon_workspace';

export interface StoredFunnel {
  id: string;
  name: string;
  templateId: string;
  category: string;
  headline: string;
  subheadline: string;
  bullets: string[];
  qualifyingQuestions: Array<{
    id: string;
    text: string;
    type: 'text' | 'choice';
    options?: string[];
  }>;
  afterHoursScript: string;
  urgencyMessage: string;
  bookingCTA: string;
  bookingUrl: string;
  tone: string;
  emoji: string;
  isActive: boolean;
  simulationCount: number;
  createdAt: number;
  updatedAt: number;
}

export interface StoredLead {
  id: string;
  funnelId: string;
  name: string;
  phone?: string;
  goal: string;
  status: 'new' | 'qualified' | 'booked' | 'showed';
  qualified: boolean;
  answers: Record<string, string>;
  conversationId?: string;
  source: string;
  createdAt: number;
  updatedAt: number;
}

export interface StoredConversation {
  id: string;
  leadId: string;
  funnelId: string;
  messages: Array<{
    id: string;
    role: 'bot' | 'user';
    text: string;
    timestamp: number;
  }>;
  finalState: string;
  qualified: boolean;
  createdAt: number;
}

export interface ChallengeProgress {
  completedTasks: string[];
  completedDays: number[];
  totalPoints: number;
  startedAt: number;
  lastActivityAt: number;
}

interface AnonWorkspace {
  funnels: StoredFunnel[];
  leads: StoredLead[];
  conversations: StoredConversation[];
  challengeProgress: ChallengeProgress;
  engagementCount: number;
  settings: Record<string, unknown>;
  createdAt: number;
  updatedAt: number;
}

function defaultWorkspace(): AnonWorkspace {
  return {
    funnels: [],
    leads: [],
    conversations: [],
    challengeProgress: {
      completedTasks: [],
      completedDays: [],
      totalPoints: 0,
      startedAt: Date.now(),
      lastActivityAt: Date.now(),
    },
    engagementCount: 0,
    settings: {},
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
}

export function getAnonWorkspace(): AnonWorkspace {
  if (typeof window === 'undefined') return defaultWorkspace();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultWorkspace();
    return JSON.parse(raw) as AnonWorkspace;
  } catch {
    return defaultWorkspace();
  }
}

export function setAnonWorkspace(data: Partial<AnonWorkspace>): void {
  if (typeof window === 'undefined') return;
  try {
    const current = getAnonWorkspace();
    const updated = { ...current, ...data, updatedAt: Date.now() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('setAnonWorkspace error:', err);
  }
}

export function getFunnels(): StoredFunnel[] {
  return getAnonWorkspace().funnels;
}

export function getFunnelById(id: string): StoredFunnel | null {
  const funnels = getFunnels();
  return funnels.find(f => f.id === id) ?? null;
}

export function saveFunnel(funnel: StoredFunnel): void {
  const ws = getAnonWorkspace();
  const idx = ws.funnels.findIndex(f => f.id === funnel.id);
  const updated = { ...funnel, updatedAt: Date.now() };
  if (idx >= 0) {
    ws.funnels[idx] = updated;
  } else {
    ws.funnels.unshift(updated);
  }
  setAnonWorkspace({ funnels: ws.funnels });
}

export function deleteFunnel(id: string): void {
  const ws = getAnonWorkspace();
  setAnonWorkspace({ funnels: ws.funnels.filter(f => f.id !== id) });
}

export function getLeads(): StoredLead[] {
  return getAnonWorkspace().leads;
}

export function getLeadsByFunnel(funnelId: string): StoredLead[] {
  return getLeads().filter(l => l.funnelId === funnelId);
}

export function saveLead(lead: StoredLead): void {
  const ws = getAnonWorkspace();
  const idx = ws.leads.findIndex(l => l.id === lead.id);
  const updated = { ...lead, updatedAt: Date.now() };
  if (idx >= 0) {
    ws.leads[idx] = updated;
  } else {
    ws.leads.unshift(updated);
  }
  setAnonWorkspace({ leads: ws.leads });
}

export function getConversations(): StoredConversation[] {
  return getAnonWorkspace().conversations;
}

export function saveConversation(conv: StoredConversation): void {
  const ws = getAnonWorkspace();
  const idx = ws.conversations.findIndex(c => c.id === conv.id);
  if (idx >= 0) {
    ws.conversations[idx] = conv;
  } else {
    ws.conversations.unshift(conv);
  }
  setAnonWorkspace({ conversations: ws.conversations });
}

export function getChallengeProgress(): ChallengeProgress {
  return getAnonWorkspace().challengeProgress;
}

export function saveChallengeProgress(data: Partial<ChallengeProgress>): void {
  const ws = getAnonWorkspace();
  setAnonWorkspace({
    challengeProgress: { ...ws.challengeProgress, ...data, lastActivityAt: Date.now() }
  });
}

export function getEngagementCount(): number {
  return getAnonWorkspace().engagementCount;
}

export function incrementEngagement(): void {
  const ws = getAnonWorkspace();
  setAnonWorkspace({ engagementCount: ws.engagementCount + 1 });
}

export function getSettings(): Record<string, unknown> {
  return getAnonWorkspace().settings;
}

export function saveSettings(settings: Record<string, unknown>): void {
  const ws = getAnonWorkspace();
  setAnonWorkspace({ settings: { ...ws.settings, ...settings } });
}

export function clearAllData(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}
