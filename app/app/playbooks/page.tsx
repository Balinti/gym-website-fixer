'use client';

import { useState } from 'react';
import { PLAYBOOKS, PlaybookCategory, CATEGORY_LABELS, CATEGORY_COLORS } from '@/lib/playbooks';
import { useToast } from '@/components/ToastProvider';

const ALL_CATEGORIES: Array<'all' | PlaybookCategory> = ['all', 'objection', 'noshow', 'urgency', 'followup', 'qualification', 'booking'];

export default function PlaybooksPage() {
  const [activeCategory, setActiveCategory] = useState<'all' | PlaybookCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { addToast } = useToast();

  const filtered = activeCategory === 'all'
    ? PLAYBOOKS
    : PLAYBOOKS.filter(p => p.category === activeCategory);

  function copyScript(script: string, title: string) {
    navigator.clipboard.writeText(script).then(() => {
      addToast(`"${title}" copied to clipboard!`, 'success');
    }).catch(() => {
      addToast('Could not copy — please select the text manually', 'error');
    });
  }

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-100 mb-1">Sales Playbooks</h1>
        <p className="text-slate-400 text-sm">20 proven scripts for every stage of your sales process. Copy and customize.</p>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {ALL_CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all border ${
              activeCategory === cat
                ? 'bg-gymPurple-600 text-white border-gymPurple-500'
                : 'border-gymBorder text-slate-400 hover:border-gymPurple-700 hover:text-slate-200'
            }`}
          >
            {cat === 'all' ? 'All Playbooks' : CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map(playbook => {
          const isExpanded = expandedId === playbook.id;
          return (
            <div
              key={playbook.id}
              className="gym-card overflow-hidden"
            >
              {/* Header */}
              <button
                onClick={() => setExpandedId(isExpanded ? null : playbook.id)}
                className="w-full p-4 sm:p-5 flex items-start justify-between text-left gap-3"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className={`gym-badge border text-xs ${CATEGORY_COLORS[playbook.category]}`}>
                      {CATEGORY_LABELS[playbook.category]}
                    </span>
                    <span className="text-xs text-emerald-400 font-semibold">{playbook.estimatedLift}</span>
                  </div>
                  <h3 className="font-bold text-slate-100 text-sm sm:text-base">{playbook.title}</h3>
                </div>
                <span className={`text-slate-400 transition-transform flex-shrink-0 ${isExpanded ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </button>

              {/* Expanded content */}
              {isExpanded && (
                <div className="px-4 sm:px-5 pb-5 border-t border-gymBorder pt-4 space-y-4 animate-fade-in">
                  {/* Script */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Script</h4>
                      <button
                        onClick={() => copyScript(playbook.script, playbook.title)}
                        className="gym-btn-ghost text-xs px-3 py-1"
                      >
                        📋 Copy Script
                      </button>
                    </div>
                    <div className="bg-gymBg rounded-lg p-4 border border-gymBorder">
                      <pre className="text-sm text-slate-300 whitespace-pre-wrap font-mono leading-relaxed">
                        {playbook.script}
                      </pre>
                    </div>
                  </div>

                  {/* Tips */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Coach Tips</h4>
                    <ul className="space-y-2">
                      {playbook.tips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                          <span className="text-gymPurple-400 flex-shrink-0 mt-0.5">💡</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={() => copyScript(playbook.script, playbook.title)}
                      className="gym-btn-primary text-sm px-5 py-2"
                    >
                      Apply to My Funnel
                    </button>
                    <button
                      onClick={() => setExpandedId(null)}
                      className="gym-btn-ghost text-sm"
                    >
                      Collapse
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
