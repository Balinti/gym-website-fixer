'use client';

import { useState, useEffect } from 'react';
import { getSettings, saveSettings, clearAllData } from '@/lib/localStore';
import { getCurrentUser } from '@/lib/firebase/client';
import { useToast } from '@/components/ToastProvider';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

interface BusinessHours {
  [day: string]: { open: boolean; start: string; end: string };
}

const DEFAULT_HOURS: BusinessHours = {
  Mon: { open: true, start: '06:00', end: '21:00' },
  Tue: { open: true, start: '06:00', end: '21:00' },
  Wed: { open: true, start: '06:00', end: '21:00' },
  Thu: { open: true, start: '06:00', end: '21:00' },
  Fri: { open: true, start: '06:00', end: '20:00' },
  Sat: { open: true, start: '08:00', end: '14:00' },
  Sun: { open: false, start: '09:00', end: '13:00' },
};

export default function SettingsPage() {
  const [businessName, setBusinessName] = useState('');
  const [bookingUrl, setBookingUrl] = useState('');
  const [accentColor, setAccentColor] = useState('#8b5cf6');
  const [logoUrl, setLogoUrl] = useState('');
  const [hours, setHours] = useState<BusinessHours>(DEFAULT_HOURS);
  const [saving, setSaving] = useState(false);
  const { addToast } = useToast();
  const user = getCurrentUser();

  useEffect(() => {
    const settings = getSettings();
    if (settings.businessName) setBusinessName(settings.businessName as string);
    if (settings.bookingUrl) setBookingUrl(settings.bookingUrl as string);
    if (settings.accentColor) setAccentColor(settings.accentColor as string);
    if (settings.logoUrl) setLogoUrl(settings.logoUrl as string);
    if (settings.hours) setHours(settings.hours as BusinessHours);
  }, []);

  function handleSave() {
    setSaving(true);
    saveSettings({ businessName, bookingUrl, accentColor, logoUrl, hours });
    setTimeout(() => {
      setSaving(false);
      addToast('Settings saved!', 'success');
    }, 400);
  }

  function handleClearData() {
    if (!confirm('This will delete ALL your funnels, leads, and progress. This cannot be undone. Are you sure?')) return;
    clearAllData();
    addToast('All data cleared. Reloading...', 'info');
    setTimeout(() => window.location.reload(), 1500);
  }

  function toggleDay(day: string) {
    setHours(prev => ({
      ...prev,
      [day]: { ...prev[day], open: !prev[day].open },
    }));
  }

  function updateHour(day: string, field: 'start' | 'end', value: string) {
    setHours(prev => ({
      ...prev,
      [day]: { ...prev[day], [field]: value },
    }));
  }

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-100 mb-1">Settings</h1>
        <p className="text-slate-400 text-sm">Configure your gym details and default funnel settings.</p>
      </div>

      {/* Account */}
      {user && (
        <div className="gym-card p-5 mb-6">
          <h3 className="font-bold text-slate-100 mb-3">Account</h3>
          <div className="flex items-center gap-3">
            {user.photoURL ? (
              <img src={user.photoURL} alt="" className="w-10 h-10 rounded-full" />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gym-gradient flex items-center justify-center text-white font-bold">
                {user.displayName[0]}
              </div>
            )}
            <div>
              <p className="text-slate-100 font-medium">{user.displayName}</p>
              <p className="text-slate-400 text-sm">{user.email}</p>
            </div>
          </div>
        </div>
      )}

      {/* Business info */}
      <div className="gym-card p-5 mb-6">
        <h3 className="font-bold text-slate-100 mb-4">Business Info</h3>
        <div className="space-y-4">
          <div>
            <label className="gym-label">Business Name</label>
            <input
              value={businessName}
              onChange={e => setBusinessName(e.target.value)}
              className="gym-input"
              placeholder="e.g., Iron Forge CrossFit"
            />
          </div>
          <div>
            <label className="gym-label">Default Booking URL</label>
            <input
              value={bookingUrl}
              onChange={e => setBookingUrl(e.target.value)}
              className="gym-input"
              placeholder="https://your-booking-system.com"
              type="url"
            />
            <p className="text-xs text-slate-500 mt-1">Used as default for new funnels. Can be overridden per-funnel.</p>
          </div>
        </div>
      </div>

      {/* Business Hours */}
      <div className="gym-card p-5 mb-6">
        <h3 className="font-bold text-slate-100 mb-1">Business Hours</h3>
        <p className="text-xs text-slate-500 mb-4">Leads who contact outside these hours will receive your after-hours bot script.</p>
        <div className="space-y-3">
          {DAYS.map(day => (
            <div key={day} className="flex items-center gap-3">
              <button
                onClick={() => toggleDay(day)}
                className={`w-16 flex-shrink-0 text-center py-1 text-xs font-bold rounded-full border transition-all ${
                  hours[day]?.open
                    ? 'bg-gymPurple-600 border-gymPurple-500 text-white'
                    : 'border-gymBorder text-slate-500'
                }`}
              >
                {day}
              </button>
              {hours[day]?.open ? (
                <div className="flex items-center gap-2 flex-1">
                  <input
                    type="time"
                    value={hours[day].start}
                    onChange={e => updateHour(day, 'start', e.target.value)}
                    className="gym-input text-sm py-1.5 w-28"
                  />
                  <span className="text-slate-500 text-xs">to</span>
                  <input
                    type="time"
                    value={hours[day].end}
                    onChange={e => updateHour(day, 'end', e.target.value)}
                    className="gym-input text-sm py-1.5 w-28"
                  />
                </div>
              ) : (
                <span className="text-slate-500 text-sm">Closed</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Branding */}
      <div className="gym-card p-5 mb-6">
        <h3 className="font-bold text-slate-100 mb-4">Branding</h3>
        <div className="space-y-4">
          <div>
            <label className="gym-label">Accent Color</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={accentColor}
                onChange={e => setAccentColor(e.target.value)}
                className="w-12 h-10 rounded-lg cursor-pointer border border-gymBorder bg-transparent"
              />
              <input
                value={accentColor}
                onChange={e => setAccentColor(e.target.value)}
                className="gym-input flex-1 font-mono text-sm"
                placeholder="#8b5cf6"
              />
            </div>
          </div>
          <div>
            <label className="gym-label">Logo URL</label>
            <input
              value={logoUrl}
              onChange={e => setLogoUrl(e.target.value)}
              className="gym-input"
              placeholder="https://your-gym.com/logo.png"
              type="url"
            />
            <p className="text-xs text-slate-500 mt-1">Shown on your public funnel pages (Pro+ feature)</p>
          </div>
        </div>
      </div>

      {/* Save button */}
      <button onClick={handleSave} disabled={saving} className="gym-btn-primary w-full py-3 mb-6">
        {saving ? 'Saving...' : 'Save Settings'}
      </button>

      {/* Plan status */}
      <div className="gym-card p-5 mb-6">
        <h3 className="font-bold text-slate-100 mb-3">Current Plan</h3>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-slate-100">Free Plan</span>
            <p className="text-slate-400 text-sm mt-0.5">1 funnel, 50 leads/mo</p>
          </div>
          <a href="/pricing" className="gym-btn-primary text-sm px-4 py-2">Upgrade</a>
        </div>
      </div>

      {/* Danger zone */}
      <div className="gym-card p-5 border-red-900/50 bg-red-950/20">
        <h3 className="font-bold text-red-400 mb-3">⚠️ Danger Zone</h3>
        <p className="text-slate-400 text-sm mb-4">Permanently delete all your funnels, leads, and progress from this browser. This cannot be undone.</p>
        <button
          onClick={handleClearData}
          className="border border-red-700 text-red-400 hover:bg-red-900/30 font-semibold px-4 py-2 rounded-lg transition-colors text-sm"
        >
          Clear All Data
        </button>
      </div>
    </div>
  );
}
