'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FUNNEL_TEMPLATES, FunnelCategory, CATEGORY_LABELS, CATEGORY_EMOJIS, FunnelTemplate } from '@/lib/templates';
import { saveFunnel } from '@/lib/localStore';
import { useToast } from '@/components/ToastProvider';

const CATEGORIES: Array<'all' | FunnelCategory> = ['all', 'crossfit', 'hiit', 'yoga', 'mma', 'pt', 'bootcamp', 'pilates', 'boxing', 'cycling', 'general'];

export default function NewFunnelPage() {
  const [activeCategory, setActiveCategory] = useState<'all' | FunnelCategory>('all');
  const [search, setSearch] = useState('');
  const [creating, setCreating] = useState<string | null>(null);
  const router = useRouter();
  const { addToast } = useToast();

  const filtered = FUNNEL_TEMPLATES.filter(t => {
    if (activeCategory !== 'all' && t.category !== activeCategory) return false;
    if (search && !t.name.toLowerCase().includes(search.toLowerCase()) && !t.category.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  function handleSelectTemplate(template: FunnelTemplate) {
    if (creating) return;
    setCreating(template.id);
    const id = `funnel-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    saveFunnel({
      id,
      name: template.name,
      templateId: template.id,
      category: template.category,
      headline: template.headline,
      subheadline: template.subheadline,
      bullets: [...template.bullets],
      qualifyingQuestions: template.qualifyingQuestions.map(q => ({ ...q })),
      afterHoursScript: template.afterHoursScript,
      urgencyMessage: template.urgencyMessage,
      bookingCTA: template.bookingCTA,
      bookingUrl: '',
      tone: template.tone,
      emoji: template.emoji,
      isActive: false,
      simulationCount: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
    addToast(`Funnel created from "${template.name}"`, 'success');
    router.push(`/app/funnels/${id}`);
  }

  function handleStartFromScratch() {
    const id = `funnel-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    saveFunnel({
      id,
      name: 'My New Funnel',
      templateId: 'scratch',
      category: 'general',
      headline: '',
      subheadline: '',
      bullets: [],
      qualifyingQuestions: [],
      afterHoursScript: '',
      urgencyMessage: '',
      bookingCTA: 'Book your free intro session',
      bookingUrl: '',
      tone: 'friendly',
      emoji: '💪',
      isActive: false,
      simulationCount: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
    addToast('Blank funnel created', 'info');
    router.push(`/app/funnels/${id}`);
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-100 mb-1">Choose a Template</h1>
        <p className="text-slate-400">50+ templates designed for every gym type. Customize everything after selecting.</p>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search templates..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="gym-input max-w-md"
        />
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border ${
              activeCategory === cat
                ? 'bg-gymPurple-600 text-white border-gymPurple-500'
                : 'border-gymBorder text-slate-400 hover:border-gymPurple-700 hover:text-slate-200'
            }`}
          >
            {cat === 'all' ? (
              'All Templates'
            ) : (
              `${CATEGORY_EMOJIS[cat]} ${CATEGORY_LABELS[cat]}`
            )}
          </button>
        ))}
      </div>

      {/* Start from scratch */}
      <button
        onClick={handleStartFromScratch}
        className="w-full mb-6 p-4 border border-dashed border-gymBorder rounded-xl text-slate-400 hover:border-gymPurple-600 hover:text-gymPurple-400 transition-all duration-200 text-sm font-medium flex items-center justify-center gap-2"
      >
        ✏️ Start from scratch (blank funnel)
      </button>

      {/* Templates grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(template => (
          <button
            key={template.id}
            onClick={() => handleSelectTemplate(template)}
            disabled={!!creating}
            className="text-left gym-card p-5 cursor-pointer hover:scale-[1.01] transition-all duration-200 disabled:opacity-50 disabled:cursor-wait"
          >
            <div className="flex items-start gap-3 mb-3">
              <span className="text-3xl flex-shrink-0">{template.emoji}</span>
              <div>
                <span className={`gym-badge text-xs border mb-1 inline-block ${
                  template.category === 'crossfit' ? 'text-orange-400 bg-orange-900/30 border-orange-800' :
                  template.category === 'hiit' ? 'text-yellow-400 bg-yellow-900/30 border-yellow-800' :
                  template.category === 'yoga' ? 'text-purple-400 bg-purple-900/30 border-purple-800' :
                  template.category === 'mma' ? 'text-red-400 bg-red-900/30 border-red-800' :
                  template.category === 'pt' ? 'text-blue-400 bg-blue-900/30 border-blue-800' :
                  template.category === 'boxing' ? 'text-rose-400 bg-rose-900/30 border-rose-800' :
                  'text-cyan-400 bg-cyan-900/30 border-cyan-800'
                }`}>
                  {CATEGORY_LABELS[template.category]}
                </span>
                <h3 className="font-bold text-slate-100 text-sm leading-snug">{template.name}</h3>
              </div>
            </div>
            <p className="text-xs text-slate-400 line-clamp-2 mb-3">{template.headline}</p>
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span>❓ {template.qualifyingQuestions.length} questions</span>
              <span className="capitalize">• {template.tone}</span>
            </div>
            {creating === template.id && (
              <div className="mt-3 text-xs text-gymPurple-400 font-medium">Creating...</div>
            )}
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-slate-400">
          <div className="text-5xl mb-3">🔍</div>
          <p>No templates match your search.</p>
        </div>
      )}
    </div>
  );
}
