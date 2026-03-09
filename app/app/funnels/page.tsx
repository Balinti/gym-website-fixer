'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getFunnels, deleteFunnel, StoredFunnel } from '@/lib/localStore';
import { useToast } from '@/components/ToastProvider';
import { SkeletonFunnelCard } from '@/components/SkeletonLoader';
import { CATEGORY_LABELS } from '@/lib/templates';

export default function FunnelsPage() {
  const [funnels, setFunnels] = useState<StoredFunnel[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  useEffect(() => {
    const data = getFunnels();
    setFunnels(data);
    setLoading(false);
  }, []);

  function handleDelete(id: string, name: string) {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    deleteFunnel(id);
    setFunnels(prev => prev.filter(f => f.id !== id));
    addToast('Funnel deleted', 'info');
  }

  function copyShareLink(id: string) {
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || window.location.origin;
    navigator.clipboard.writeText(`${appUrl}/f/${id}`).then(() => {
      addToast('Share link copied!', 'success');
    }).catch(() => {
      addToast('Could not copy link', 'error');
    });
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-slate-100">My Funnels</h1>
          <p className="text-slate-400 mt-1">{funnels.length} funnel{funnels.length !== 1 ? 's' : ''} created</p>
        </div>
        <Link href="/app/funnels/new" className="gym-btn-primary text-sm px-5 py-2.5">
          + New Funnel
        </Link>
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 gap-4">
          {[0, 1, 2].map(i => <SkeletonFunnelCard key={i} />)}
        </div>
      ) : funnels.length === 0 ? (
        <div className="text-center py-20 gym-card">
          <div className="text-6xl mb-4">🏗️</div>
          <h2 className="text-xl font-bold text-slate-100 mb-2">No funnels yet</h2>
          <p className="text-slate-400 mb-6">Build your first lead capture funnel in under 5 minutes.</p>
          <Link href="/app/funnels/new" className="gym-btn-primary px-6 py-3">
            Choose a Template
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {funnels.map(funnel => (
            <FunnelCard
              key={funnel.id}
              funnel={funnel}
              onDelete={() => handleDelete(funnel.id, funnel.name)}
              onCopyLink={() => copyShareLink(funnel.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function FunnelCard({
  funnel,
  onDelete,
  onCopyLink,
}: {
  funnel: StoredFunnel;
  onDelete: () => void;
  onCopyLink: () => void;
}) {
  const leads = 0; // Would be loaded from storage in a real implementation

  return (
    <div className="gym-card p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3">
          <span className="text-2xl">{funnel.emoji || '🏋️'}</span>
          <div>
            <h3 className="font-bold text-slate-100 leading-snug">{funnel.name}</h3>
            <span className="text-xs text-slate-500 capitalize">
              {CATEGORY_LABELS[funnel.category as keyof typeof CATEGORY_LABELS] || funnel.category}
            </span>
          </div>
        </div>
        <span className={`gym-badge border text-xs ${funnel.isActive ? 'text-emerald-400 bg-emerald-900/30 border-emerald-800' : 'text-slate-500 bg-slate-800/30 border-slate-700'}`}>
          {funnel.isActive ? 'Active' : 'Draft'}
        </span>
      </div>

      <p className="text-sm text-slate-400 line-clamp-2 mb-4">{funnel.headline}</p>

      <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
        <span>👥 {leads} leads</span>
        <span>💬 {funnel.simulationCount || 0} sims run</span>
        <span>❓ {funnel.qualifyingQuestions?.length || 0} questions</span>
      </div>

      <div className="flex gap-2">
        <Link
          href={`/app/funnels/${funnel.id}`}
          className="gym-btn-secondary flex-1 text-center text-sm py-2"
        >
          Edit
        </Link>
        <button
          onClick={onCopyLink}
          className="gym-btn-ghost text-sm px-3 py-2"
          title="Copy share link"
        >
          🔗
        </button>
        <Link
          href={`/f/${funnel.id}`}
          target="_blank"
          className="gym-btn-ghost text-sm px-3 py-2"
          title="Preview funnel"
        >
          👁️
        </Link>
        <button
          onClick={onDelete}
          className="gym-btn-ghost text-sm px-3 py-2 text-red-400 hover:text-red-300"
          title="Delete funnel"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
