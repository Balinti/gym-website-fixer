'use client';

import { useState, useEffect } from 'react';
import { getLeads, saveLead, StoredLead, getFunnels, StoredFunnel } from '@/lib/localStore';
import { useToast } from '@/components/ToastProvider';

type LeadStatus = StoredLead['status'];
const COLUMNS: { status: LeadStatus; label: string; color: string }[] = [
  { status: 'new', label: 'New', color: 'border-blue-700 bg-blue-900/10' },
  { status: 'qualified', label: 'Qualified', color: 'border-yellow-700 bg-yellow-900/10' },
  { status: 'booked', label: 'Booked', color: 'border-purple-700 bg-purple-900/10' },
  { status: 'showed', label: 'Showed', color: 'border-emerald-700 bg-emerald-900/10' },
];

export default function LeadsPage() {
  const [leads, setLeads] = useState<StoredLead[]>([]);
  const [funnels, setFunnels] = useState<StoredFunnel[]>([]);
  const [selectedFunnel, setSelectedFunnel] = useState<string>('all');
  const [selectedLead, setSelectedLead] = useState<StoredLead | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    setLeads(getLeads());
    setFunnels(getFunnels());
  }, []);

  const filteredLeads = selectedFunnel === 'all'
    ? leads
    : leads.filter(l => l.funnelId === selectedFunnel);

  function getLeadsByStatus(status: LeadStatus) {
    return filteredLeads.filter(l => l.status === status);
  }

  function moveLeadTo(lead: StoredLead, status: LeadStatus) {
    const updated = { ...lead, status, updatedAt: Date.now() };
    saveLead(updated);
    setLeads(prev => prev.map(l => l.id === lead.id ? updated : l));
    if (selectedLead?.id === lead.id) setSelectedLead(updated);
    addToast(`Lead moved to ${status}`, 'success');
  }

  function openDrawer(lead: StoredLead) {
    setSelectedLead(lead);
    setDrawerOpen(true);
  }

  const totalLeads = filteredLeads.length;
  const qualifiedCount = filteredLeads.filter(l => l.qualified).length;
  const bookedCount = filteredLeads.filter(l => l.status === 'booked' || l.status === 'showed').length;

  return (
    <div className="p-4 sm:p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-black text-slate-100">Lead Pipeline</h1>
          <div className="flex items-center gap-3">
            <select
              value={selectedFunnel}
              onChange={e => setSelectedFunnel(e.target.value)}
              className="gym-input text-sm py-2 w-auto"
            >
              <option value="all">All Funnels</option>
              {funnels.map(f => (
                <option key={f.id} value={f.id}>{f.name}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex gap-6 text-sm text-slate-400">
          <span>📥 {totalLeads} total</span>
          <span>⚡ {qualifiedCount} qualified ({totalLeads > 0 ? Math.round(qualifiedCount / totalLeads * 100) : 0}%)</span>
          <span>📅 {bookedCount} booked</span>
        </div>
      </div>

      {totalLeads === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">👥</div>
          <h2 className="text-xl font-bold text-slate-100 mb-2">No leads yet</h2>
          <p className="text-slate-400 mb-4">Share your funnel link to start capturing leads, or run a simulation to generate test data.</p>
          <a href="/app/simulate" className="gym-btn-primary px-6 py-3">Run a Simulation</a>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COLUMNS.map(col => {
            const colLeads = getLeadsByStatus(col.status);
            return (
              <div key={col.status} className={`rounded-xl border p-3 ${col.color}`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-sm text-slate-100">{col.label}</h3>
                  <span className="gym-badge bg-gymCard text-slate-400 border border-gymBorder text-xs">
                    {colLeads.length}
                  </span>
                </div>
                <div className="kanban-col space-y-2">
                  {colLeads.map(lead => (
                    <LeadCard
                      key={lead.id}
                      lead={lead}
                      onClick={() => openDrawer(lead)}
                    />
                  ))}
                  {colLeads.length === 0 && (
                    <div className="text-center py-8 text-slate-600 text-xs">Empty</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Drawer */}
      {drawerOpen && selectedLead && (
        <>
          <div className="fixed inset-0 bg-black/60 z-40" onClick={() => setDrawerOpen(false)} />
          <div className="fixed right-0 top-0 h-full w-full sm:w-96 bg-gymCard border-l border-gymBorder z-50 overflow-y-auto p-6 animate-slide-in-right">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold text-lg text-slate-100">{selectedLead.name}</h2>
              <button onClick={() => setDrawerOpen(false)} className="text-slate-400 hover:text-slate-100 text-2xl">×</button>
            </div>

            <div className="space-y-4">
              <div className="gym-card p-4">
                <p className="text-xs text-slate-500 mb-1">Fitness Goal</p>
                <p className="text-slate-200 text-sm">{selectedLead.goal || 'Not specified'}</p>
              </div>

              <div className="gym-card p-4">
                <p className="text-xs text-slate-500 mb-1">Status</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {COLUMNS.map(col => (
                    <button
                      key={col.status}
                      onClick={() => moveLeadTo(selectedLead, col.status)}
                      className={`text-xs px-3 py-1 rounded-full border transition-all ${
                        selectedLead.status === col.status
                          ? 'bg-gymPurple-600 border-gymPurple-500 text-white'
                          : 'border-gymBorder text-slate-400 hover:border-gymPurple-700'
                      }`}
                    >
                      {col.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="gym-card p-4">
                <p className="text-xs text-slate-500 mb-2">Qualifying Answers</p>
                {Object.entries(selectedLead.answers || {}).length > 0 ? (
                  <ul className="space-y-2">
                    {Object.entries(selectedLead.answers || {}).map(([k, v]) => (
                      <li key={k} className="text-sm">
                        <span className="text-slate-500 text-xs">{k}:</span>
                        <span className="text-slate-200 ml-1">{v}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-slate-500 text-sm">No answers recorded</p>
                )}
              </div>

              <div className="gym-card p-4">
                <p className="text-xs text-slate-500 mb-1">Lead Info</p>
                <div className="space-y-1 text-sm">
                  <p className="text-slate-400">Qualified: <span className={selectedLead.qualified ? 'text-emerald-400' : 'text-red-400'}>{selectedLead.qualified ? 'Yes' : 'No'}</span></p>
                  <p className="text-slate-400">Source: <span className="text-slate-200">{selectedLead.source || 'Direct'}</span></p>
                  <p className="text-slate-400">Created: <span className="text-slate-200">{new Date(selectedLead.createdAt).toLocaleDateString()}</span></p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function LeadCard({ lead, onClick }: { lead: StoredLead; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left gym-card p-3 text-sm"
    >
      <div className="flex items-start justify-between mb-1">
        <span className="font-semibold text-slate-100 truncate">{lead.name}</span>
        {lead.qualified && <span className="text-xs text-emerald-400 flex-shrink-0 ml-2">✓ QD</span>}
      </div>
      <p className="text-xs text-slate-400 line-clamp-1">{lead.goal}</p>
      <p className="text-xs text-slate-600 mt-1">{new Date(lead.createdAt).toLocaleDateString()}</p>
    </button>
  );
}
