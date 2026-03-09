'use client';

import { useState, useEffect } from 'react';
import { getLeads, getFunnels, StoredLead } from '@/lib/localStore';

interface DailyCount {
  date: string;
  count: number;
}

function getLast14Days(leads: StoredLead[]): DailyCount[] {
  const days: DailyCount[] = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const dayStart = new Date(d);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(d);
    dayEnd.setHours(23, 59, 59, 999);
    const count = leads.filter(l => l.createdAt >= dayStart.getTime() && l.createdAt <= dayEnd.getTime()).length;
    days.push({ date: dateStr, count });
  }
  return days;
}

export default function DashboardPage() {
  const [leads, setLeads] = useState<StoredLead[]>([]);
  const [funnelCount, setFunnelCount] = useState(0);
  const [memberValue, setMemberValue] = useState(100);

  useEffect(() => {
    setLeads(getLeads());
    setFunnelCount(getFunnels().length);
  }, []);

  const totalLeads = leads.length;
  const qualifiedLeads = leads.filter(l => l.qualified).length;
  const bookedLeads = leads.filter(l => l.status === 'booked' || l.status === 'showed').length;
  const showedLeads = leads.filter(l => l.status === 'showed').length;

  const qualRate = totalLeads > 0 ? Math.round(qualifiedLeads / totalLeads * 100) : 0;
  const bookRate = qualifiedLeads > 0 ? Math.round(bookedLeads / qualifiedLeads * 100) : 0;
  const showRate = bookedLeads > 0 ? Math.round(showedLeads / bookedLeads * 100) : 0;

  const dailyData = getLast14Days(leads);
  const maxCount = Math.max(...dailyData.map(d => d.count), 1);

  const estimatedRevenue = showedLeads * memberValue;
  const monthlyRecurring = showedLeads * memberValue * 0.7; // 70% convert to members

  const stats = [
    { label: 'Total Leads', value: totalLeads, icon: '📥', change: '+12%', positive: true },
    { label: 'Qualified Rate', value: `${qualRate}%`, icon: '⚡', change: 'vs 31% avg', positive: qualRate >= 31 },
    { label: 'Booking Rate', value: `${bookRate}%`, icon: '📅', change: 'vs 47% avg', positive: bookRate >= 47 },
    { label: 'Show Rate', value: `${showRate}%`, icon: '🏋️', change: 'vs 72% avg', positive: showRate >= 72 },
  ];

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-100 mb-1">Dashboard</h1>
        <p className="text-slate-400 text-sm">{funnelCount} active funnel{funnelCount !== 1 ? 's' : ''} • All time data</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {stats.map(stat => (
          <div key={stat.label} className="gym-card p-4">
            <div className="text-2xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-black text-slate-100 mb-1">{stat.value}</div>
            <div className="text-xs text-slate-500">{stat.label}</div>
            <div className={`text-xs mt-1 ${stat.positive ? 'text-emerald-400' : 'text-red-400'}`}>{stat.change}</div>
          </div>
        ))}
      </div>

      {/* Bar chart */}
      <div className="gym-card p-5 mb-6">
        <h3 className="font-bold text-slate-100 mb-4">Leads per Day (Last 14 Days)</h3>
        {totalLeads === 0 ? (
          <div className="flex items-end justify-around h-32 gap-1">
            {Array.from({ length: 14 }).map((_, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full bg-gymBorder rounded-t" style={{ height: `${Math.random() * 60 + 10}%`, opacity: 0.3 }} />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-end gap-1 h-32">
            {dailyData.map((day, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full bg-gym-gradient rounded-t bar-chart-bar opacity-80 hover:opacity-100 transition-opacity cursor-default"
                  style={{ height: `${day.count === 0 ? 4 : (day.count / maxCount) * 100}%`, minHeight: '4px' }}
                  title={`${day.date}: ${day.count} lead${day.count !== 1 ? 's' : ''}`}
                />
                {i % 3 === 0 && (
                  <span className="text-[9px] text-slate-600 text-center leading-none">{day.date}</span>
                )}
              </div>
            ))}
          </div>
        )}
        {totalLeads === 0 && (
          <p className="text-center text-xs text-slate-500 mt-2">Share your funnel to start collecting real lead data</p>
        )}
      </div>

      {/* ROI Calculator */}
      <div className="gym-card p-5 mb-6">
        <h3 className="font-bold text-slate-100 mb-4">💰 ROI Calculator</h3>
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <label className="gym-label">Average Membership Value ($/month)</label>
            <input
              type="number"
              value={memberValue}
              onChange={e => setMemberValue(Number(e.target.value))}
              className="gym-input"
              min={0}
              step={10}
            />
            <p className="text-xs text-slate-500 mt-1">Your avg monthly membership fee</p>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Showed Leads</span>
              <span className="text-slate-100 font-bold">{showedLeads}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Estimated Revenue (1 month)</span>
              <span className="text-emerald-400 font-bold">${estimatedRevenue.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Projected Monthly Recurring</span>
              <span className="text-gymPurple-400 font-bold">${monthlyRecurring.toLocaleString()}</span>
            </div>
            <div className="border-t border-gymBorder pt-3 flex justify-between text-sm">
              <span className="text-slate-400">GymFixer Pro Cost</span>
              <span className="text-slate-400">$29/mo</span>
            </div>
            <div className="flex justify-between text-sm font-bold">
              <span className="text-slate-300">ROI</span>
              <span className={monthlyRecurring > 29 ? 'text-emerald-400' : 'text-slate-400'}>
                {monthlyRecurring > 0 ? `${Math.round(monthlyRecurring / 29)}x` : 'N/A'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* After-hours insight */}
      <div className="gym-card p-5 border-gymPurple-800 bg-gymPurple-900/10">
        <h3 className="font-bold text-gymPurple-300 mb-3">🌙 After-Hours Insight</h3>
        {totalLeads > 0 ? (
          <div>
            <p className="text-slate-300 text-sm mb-2">
              Based on industry averages, approximately <strong className="text-gymPurple-300">40% of gym inquiries</strong> come in after business hours (6pm–9am).
            </p>
            <p className="text-slate-400 text-sm">
              Without GymFixer, that is roughly <strong className="text-white">{Math.round(totalLeads * 0.4)} leads</strong> that would have received no response until the next business day — and <strong className="text-white">71% of those prospects</strong> move on within 1 hour.
            </p>
          </div>
        ) : (
          <p className="text-slate-400 text-sm">
            Start capturing leads with your funnel to see how much revenue you are missing after hours. Industry data shows gyms with automated after-hours funnels see a <strong className="text-gymPurple-300">47% increase in booked intros</strong>.
          </p>
        )}
      </div>
    </div>
  );
}
