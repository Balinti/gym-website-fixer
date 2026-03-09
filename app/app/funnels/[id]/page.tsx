'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getFunnelById, saveFunnel, StoredFunnel } from '@/lib/localStore';
import { useToast } from '@/components/ToastProvider';
import QRCodeDisplay from '@/components/QRCodeDisplay';

const TABS = ['Setup', 'Questions', 'Flow', 'Score', 'Share'] as const;
type Tab = typeof TABS[number];

const SCORE_ITEMS = [
  { key: 'headline', label: 'Compelling transformation headline', weight: 15 },
  { key: 'bullets', label: '3+ benefit bullets', weight: 10 },
  { key: 'questions', label: '2+ qualifying questions', weight: 10 },
  { key: 'script', label: 'After-hours script customized', weight: 10 },
  { key: 'bookingUrl', label: 'Booking URL connected', weight: 20 },
  { key: 'hours', label: 'Business hours configured', weight: 10 },
  { key: 'urgency', label: 'Urgency message set', weight: 5 },
  { key: 'tone', label: 'Tone selected', weight: 5 },
  { key: 'simulated', label: 'At least 1 simulation run', weight: 10 },
  { key: 'active', label: 'Funnel published/active', weight: 5 },
] as const;

function calculateScore(funnel: StoredFunnel): { score: number; items: Record<string, boolean> } {
  const items: Record<string, boolean> = {
    headline: !!funnel.headline && funnel.headline.length > 20,
    bullets: (funnel.bullets || []).length >= 3,
    questions: (funnel.qualifyingQuestions || []).length >= 2,
    script: !!funnel.afterHoursScript && funnel.afterHoursScript.length > 20,
    bookingUrl: !!funnel.bookingUrl && funnel.bookingUrl.startsWith('http'),
    hours: false, // Would check settings
    urgency: !!funnel.urgencyMessage && funnel.urgencyMessage.length > 5,
    tone: !!funnel.tone,
    simulated: (funnel.simulationCount || 0) > 0,
    active: !!funnel.isActive,
  };

  const score = SCORE_ITEMS.reduce((total, item) => {
    return total + (items[item.key] ? item.weight : 0);
  }, 0);

  return { score, items };
}

export default function FunnelEditorPage() {
  const params = useParams();
  const router = useRouter();
  const { addToast } = useToast();
  const funnelId = params.id as string;

  const [funnel, setFunnel] = useState<StoredFunnel | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('Setup');
  const [saving, setSaving] = useState(false);
  const [newQuestion, setNewQuestion] = useState('');
  const [newBullet, setNewBullet] = useState('');

  const appUrl = typeof window !== 'undefined' ? window.location.origin : '';
  const shareUrl = `${appUrl}/f/${funnelId}`;

  useEffect(() => {
    const data = getFunnelById(funnelId);
    if (!data) {
      router.push('/app/funnels');
      return;
    }
    setFunnel(data);
  }, [funnelId, router]);

  function update(changes: Partial<StoredFunnel>) {
    if (!funnel) return;
    setFunnel(prev => prev ? { ...prev, ...changes } : prev);
  }

  async function handleSave() {
    if (!funnel) return;
    setSaving(true);
    try {
      saveFunnel(funnel);
      addToast('Funnel saved!', 'success');
    } finally {
      setSaving(false);
    }
  }

  function addBullet() {
    if (!newBullet.trim() || !funnel) return;
    update({ bullets: [...(funnel.bullets || []), newBullet.trim()] });
    setNewBullet('');
  }

  function removeBullet(idx: number) {
    if (!funnel) return;
    update({ bullets: funnel.bullets.filter((_, i) => i !== idx) });
  }

  function addQuestion() {
    if (!newQuestion.trim() || !funnel) return;
    const q = {
      id: `q${Date.now()}`,
      text: newQuestion.trim(),
      type: 'text' as const,
    };
    update({ qualifyingQuestions: [...(funnel.qualifyingQuestions || []), q] });
    setNewQuestion('');
  }

  function removeQuestion(idx: number) {
    if (!funnel) return;
    update({ qualifyingQuestions: funnel.qualifyingQuestions.filter((_, i) => i !== idx) });
  }

  function copyShareLink() {
    navigator.clipboard.writeText(shareUrl).then(() => {
      addToast('Link copied!', 'success');
    }).catch(() => {
      addToast('Could not copy link', 'error');
    });
  }

  if (!funnel) {
    return (
      <div className="p-6 flex items-center justify-center min-h-48">
        <div className="text-slate-400">Loading funnel...</div>
      </div>
    );
  }

  const { score, items } = calculateScore(funnel);
  const scoreColor = score >= 75 ? 'text-emerald-400' : score >= 50 ? 'text-yellow-400' : 'text-red-400';
  const barColor = score >= 75 ? 'bg-emerald-500' : score >= 50 ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Link href="/app/funnels" className="text-slate-400 hover:text-slate-100 transition-colors text-lg">
            ←
          </Link>
          <span className="text-2xl">{funnel.emoji}</span>
          <div>
            <input
              value={funnel.name}
              onChange={e => update({ name: e.target.value })}
              className="font-bold text-xl text-slate-100 bg-transparent border-b border-transparent focus:border-gymPurple-600 outline-none pb-0.5"
            />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 cursor-pointer">
            <span className="text-sm text-slate-400">{funnel.isActive ? 'Active' : 'Draft'}</span>
            <div
              onClick={() => update({ isActive: !funnel.isActive })}
              className={`relative w-10 h-5 rounded-full transition-colors ${funnel.isActive ? 'bg-gymPurple-600' : 'bg-gymBorder'}`}
            >
              <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${funnel.isActive ? 'translate-x-5' : 'translate-x-0.5'}`} />
            </div>
          </label>
          <button
            onClick={handleSave}
            disabled={saving}
            className="gym-btn-primary text-sm px-5 py-2"
          >
            {saving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-gymCard rounded-xl p-1 border border-gymBorder">
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
              activeTab === tab
                ? 'bg-gymPurple-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Setup Tab */}
      {activeTab === 'Setup' && (
        <div className="space-y-5">
          <div>
            <label className="gym-label">Offer Name *</label>
            <input value={funnel.name} onChange={e => update({ name: e.target.value })} className="gym-input" placeholder="e.g., 30-Day Transformation Challenge" />
          </div>
          <div>
            <label className="gym-label">Headline *</label>
            <input value={funnel.headline} onChange={e => update({ headline: e.target.value })} className="gym-input" placeholder="e.g., Transform Your Body in 30 Days..." />
          </div>
          <div>
            <label className="gym-label">Subheadline</label>
            <input value={funnel.subheadline} onChange={e => update({ subheadline: e.target.value })} className="gym-input" placeholder="Supporting description..." />
          </div>
          <div>
            <label className="gym-label">Benefit Bullets</label>
            <div className="space-y-2 mb-2">
              {(funnel.bullets || []).map((b, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-gymPurple-400">✓</span>
                  <input
                    value={b}
                    onChange={e => {
                      const newBullets = [...funnel.bullets];
                      newBullets[i] = e.target.value;
                      update({ bullets: newBullets });
                    }}
                    className="gym-input flex-1 text-sm py-2"
                  />
                  <button onClick={() => removeBullet(i)} className="text-red-400 hover:text-red-300 text-lg px-2">×</button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={newBullet}
                onChange={e => setNewBullet(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addBullet()}
                className="gym-input flex-1 text-sm py-2"
                placeholder="Add a benefit bullet..."
              />
              <button onClick={addBullet} className="gym-btn-secondary text-sm px-4 py-2">Add</button>
            </div>
          </div>
          <div>
            <label className="gym-label">Booking URL *</label>
            <input value={funnel.bookingUrl} onChange={e => update({ bookingUrl: e.target.value })} className="gym-input" placeholder="https://your-booking-link.com" type="url" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="gym-label">After-Hours Script</label>
              <textarea value={funnel.afterHoursScript} onChange={e => update({ afterHoursScript: e.target.value })} className="gym-input" rows={3} placeholder="First message your bot sends..." />
            </div>
            <div>
              <label className="gym-label">Urgency Message</label>
              <input value={funnel.urgencyMessage} onChange={e => update({ urgencyMessage: e.target.value })} className="gym-input" placeholder="e.g., Only 3 spots left this week!" />
            </div>
          </div>
          <div>
            <label className="gym-label">Tone</label>
            <div className="flex flex-wrap gap-2">
              {(['friendly', 'energetic', 'professional', 'bold'] as const).map(t => (
                <button
                  key={t}
                  onClick={() => update({ tone: t })}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${funnel.tone === t ? 'bg-gymPurple-600 border-gymPurple-500 text-white' : 'border-gymBorder text-slate-400 hover:border-gymPurple-700'}`}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Questions Tab */}
      {activeTab === 'Questions' && (
        <div className="space-y-4">
          <p className="text-slate-400 text-sm">Qualifying questions help the bot determine if a lead is a good fit. Aim for 2-4 specific questions.</p>
          <div className="space-y-3">
            {(funnel.qualifyingQuestions || []).map((q, i) => (
              <div key={q.id} className="gym-card p-4">
                <div className="flex items-start justify-between mb-2">
                  <span className="text-xs font-bold text-gymPurple-400">Q{i + 1}</span>
                  <button onClick={() => removeQuestion(i)} className="text-red-400 hover:text-red-300 text-sm">Remove</button>
                </div>
                <input
                  value={q.text}
                  onChange={e => {
                    const qs = [...funnel.qualifyingQuestions];
                    qs[i] = { ...qs[i], text: e.target.value };
                    update({ qualifyingQuestions: qs });
                  }}
                  className="gym-input text-sm mb-2"
                  placeholder="Question text..."
                />
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-500">Type:</span>
                  {(['text', 'choice'] as const).map(t => (
                    <button
                      key={t}
                      onClick={() => {
                        const qs = [...funnel.qualifyingQuestions];
                        qs[i] = { ...qs[i], type: t };
                        update({ qualifyingQuestions: qs });
                      }}
                      className={`text-xs px-3 py-1 rounded-full border ${q.type === t ? 'bg-gymPurple-600 border-gymPurple-500 text-white' : 'border-gymBorder text-slate-500'}`}
                    >
                      {t === 'text' ? 'Free text' : 'Multiple choice'}
                    </button>
                  ))}
                </div>
                {q.type === 'choice' && (
                  <div className="mt-2">
                    <p className="text-xs text-slate-500 mb-1">Options (one per line):</p>
                    <textarea
                      value={(q.options || []).join('\n')}
                      onChange={e => {
                        const qs = [...funnel.qualifyingQuestions];
                        qs[i] = { ...qs[i], options: e.target.value.split('\n').filter(o => o.trim()) };
                        update({ qualifyingQuestions: qs });
                      }}
                      className="gym-input text-xs"
                      rows={3}
                      placeholder="Option 1&#10;Option 2&#10;Option 3"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={newQuestion}
              onChange={e => setNewQuestion(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addQuestion()}
              className="gym-input flex-1"
              placeholder="Add a qualifying question..."
            />
            <button onClick={addQuestion} className="gym-btn-primary text-sm px-5">Add</button>
          </div>
        </div>
      )}

      {/* Flow Tab */}
      {activeTab === 'Flow' && (
        <div className="space-y-3">
          <p className="text-slate-400 text-sm mb-4">Visual conversation flow for your funnel.</p>
          {[
            { state: 'greeting', label: '👋 Greeting', desc: funnel.afterHoursScript || 'Bot sends opening message', color: 'border-purple-700' },
            { state: 'name', label: '📝 Collect Name', desc: 'Bot asks for the lead\'s name', color: 'border-blue-700' },
            { state: 'goal', label: '🎯 Collect Goal', desc: 'Bot asks for their fitness goal', color: 'border-cyan-700' },
            ...funnel.qualifyingQuestions.map((q, i) => ({
              state: `q${i + 1}`,
              label: `❓ Q${i + 1}: ${q.text.substring(0, 30)}...`,
              desc: q.type === 'choice' ? `Multiple choice (${q.options?.length || 0} options)` : 'Open text response',
              color: 'border-teal-700',
            })),
            { state: 'qualify', label: '⚡ Qualify Lead', desc: 'Bot evaluates if lead is a good fit', color: 'border-yellow-700' },
            { state: 'offer', label: '📅 Booking Offer', desc: `${funnel.bookingCTA || 'Offer intro session'} → ${funnel.bookingUrl || 'booking URL'}`, color: 'border-green-700' },
          ].map((step, i) => (
            <div key={step.state} className="flex items-stretch gap-3">
              <div className="flex flex-col items-center gap-0.5">
                <div className="w-8 h-8 rounded-full bg-gymCard border-2 border-gymPurple-600 flex items-center justify-center text-xs font-bold text-gymPurple-400 flex-shrink-0">
                  {i + 1}
                </div>
                {i < funnel.qualifyingQuestions.length + 4 && (
                  <div className="w-px flex-1 bg-gymBorder" />
                )}
              </div>
              <div className={`gym-card p-4 flex-1 mb-2 border-l-4 ${step.color}`}>
                <div className="font-semibold text-sm text-slate-100">{step.label}</div>
                <div className="text-xs text-slate-400 mt-0.5">{step.desc}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Score Tab */}
      {activeTab === 'Score' && (
        <div>
          <div className="text-center mb-8">
            <div className={`text-6xl font-black mb-2 ${scoreColor}`}>{score}%</div>
            <div className="text-slate-400 text-sm mb-4">Funnel Readiness Score</div>
            <div className="w-full bg-gymCard rounded-full h-3 border border-gymBorder overflow-hidden">
              <div
                className={`h-full rounded-full progress-fill ${barColor}`}
                style={{ width: `${score}%` }}
              />
            </div>
            <p className="text-xs text-slate-500 mt-2">
              {score >= 75 ? '✅ Great funnel! Ready to share.' : score >= 50 ? '⚠️ Good start — fix the items below for best results.' : '❌ Needs work — complete the checklist below.'}
            </p>
          </div>

          <div className="space-y-3">
            {SCORE_ITEMS.map(item => {
              const done = items[item.key];
              return (
                <div key={item.key} className="flex items-center gap-3 p-3 rounded-lg bg-gymCard border border-gymBorder">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-sm ${done ? 'bg-emerald-900/50 text-emerald-400' : 'bg-red-900/30 text-red-400'}`}>
                    {done ? '✓' : '✗'}
                  </div>
                  <span className={`flex-1 text-sm ${done ? 'text-slate-300' : 'text-slate-400'}`}>{item.label}</span>
                  <span className={`text-xs font-bold ${done ? 'text-emerald-500' : 'text-slate-600'}`}>+{item.weight}pts</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Share Tab */}
      {activeTab === 'Share' && (
        <div className="space-y-6">
          <div className="gym-card p-5">
            <h3 className="font-bold text-slate-100 mb-3">Share Link</h3>
            <div className="flex gap-2">
              <input
                readOnly
                value={shareUrl}
                className="gym-input flex-1 text-sm"
              />
              <button onClick={copyShareLink} className="gym-btn-primary text-sm px-4">
                Copy
              </button>
            </div>
            <div className="flex gap-3 mt-3">
              <Link href={`/f/${funnelId}`} target="_blank" className="gym-btn-ghost text-sm">
                👁️ Preview Funnel
              </Link>
              <Link href="/app/simulate" className="gym-btn-ghost text-sm">
                💬 Test Conversation
              </Link>
            </div>
          </div>

          <div className="gym-card p-5">
            <h3 className="font-bold text-slate-100 mb-1">QR Code</h3>
            <p className="text-xs text-slate-500 mb-4">Print this and place it at your front desk, on flyers, or on your window.</p>
            <QRCodeDisplay value={shareUrl} size={180} />
          </div>

          {!funnel.isActive && (
            <div className="gym-card p-4 border-yellow-800 bg-yellow-900/10">
              <p className="text-yellow-400 text-sm font-medium">⚠️ Your funnel is still in Draft mode</p>
              <p className="text-yellow-600 text-xs mt-1">Toggle it to Active (top right) so visitors can see the live experience.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
