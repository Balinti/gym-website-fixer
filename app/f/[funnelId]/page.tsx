'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import { getFunnelById, saveLead, saveConversation, StoredFunnel } from '@/lib/localStore';
import { getTemplateById, FUNNEL_TEMPLATES } from '@/lib/templates';
import {
  ConversationMessage,
  ConversationContext,
  generateBotResponse,
  getInitialContext,
  createBotMessage,
  createUserMessage,
  qualifyLead,
} from '@/lib/conversationEngine';

type LeadStep = 'capture' | 'chat' | 'booked' | 'nurture';

export default function PublicFunnelPage() {
  const params = useParams();
  const funnelId = params.funnelId as string;
  const [funnel, setFunnel] = useState<StoredFunnel | null>(null);
  const [notFound, setNotFound] = useState(false);

  const [step, setStep] = useState<LeadStep>('capture');
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadGoal, setLeadGoal] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const [context, setContext] = useState<ConversationContext>(getInitialContext());
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const data = getFunnelById(funnelId);
    if (!data) {
      setNotFound(true);
    } else {
      setFunnel(data);
    }
  }, [funnelId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  function getTemplate(f: StoredFunnel) {
    return getTemplateById(f.templateId) || FUNNEL_TEMPLATES[0];
  }

  async function handleCapture(e: React.FormEvent) {
    e.preventDefault();
    if (!leadName.trim() || !leadGoal.trim() || !funnel) return;

    setSubmitting(true);
    const template = getTemplate(funnel);

    // Create initial context with lead info
    const initCtx: ConversationContext = {
      state: 'collecting_goal',
      questionIndex: 0,
      leadName: leadName.trim(),
      leadGoal: leadGoal.trim(),
      answers: {},
      qualified: false,
    };
    setContext(initCtx);

    setStep('chat');
    setSubmitting(false);

    // Start conversation from goal state
    setTimeout(async () => {
      setTyping(true);
      await delay(600);
      setTyping(false);

      const resp = generateBotResponse(initCtx, leadGoal, template);
      const botMsg = createBotMessage(resp.message);
      setMessages([botMsg]);
      setContext({ ...initCtx, state: resp.nextState, questionIndex: resp.nextQuestionIndex });

      setTimeout(() => inputRef.current?.focus(), 100);
    }, 300);
  }

  async function sendMessage() {
    if (!input.trim() || typing || !funnel) return;

    const userText = input.trim();
    setInput('');

    const template = getTemplate(funnel);
    const userMsg = createUserMessage(userText);
    setMessages(prev => [...prev, userMsg]);

    let updatedCtx = { ...context };
    if (context.state === 'asking_questions') {
      const q = template.qualifyingQuestions[context.questionIndex];
      if (q) {
        updatedCtx.answers = { ...updatedCtx.answers, [q.id]: userText };
      }
    }

    setTyping(true);
    await delay(700 + Math.random() * 600);

    const resp = generateBotResponse(updatedCtx, userText, template);
    setTyping(false);

    const botMsg = createBotMessage(resp.message);
    setMessages(prev => [...prev, botMsg]);

    updatedCtx = {
      ...updatedCtx,
      state: resp.nextState,
      questionIndex: resp.nextQuestionIndex,
    };

    // Handle qualifying state
    if (resp.nextState === 'qualifying') {
      setTyping(true);
      await delay(1200);
      const qualResp = generateBotResponse(updatedCtx, '', template);
      setTyping(false);
      const qualMsg = createBotMessage(qualResp.message);
      setMessages(prev => [...prev, qualMsg]);
      const isQualified = qualifyLead(updatedCtx.answers, template);
      updatedCtx = {
        ...updatedCtx,
        state: qualResp.nextState,
        qualified: isQualified,
        questionIndex: qualResp.nextQuestionIndex,
      };
    }

    setContext(updatedCtx);

    // Save lead when conversation ends
    if (resp.nextState === 'booking_offer' || resp.nextState === 'not_qualified' || resp.nextState === 'booking_confirmed') {
      const leadId = `lead-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const convId = `conv-${Date.now()}`;

      saveLead({
        id: leadId,
        funnelId,
        name: context.leadName || leadName,
        phone: leadPhone || undefined,
        goal: context.leadGoal || leadGoal,
        status: updatedCtx.qualified ? 'qualified' : 'new',
        qualified: updatedCtx.qualified,
        answers: updatedCtx.answers,
        conversationId: convId,
        source: 'funnel',
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });

      saveConversation({
        id: convId,
        leadId,
        funnelId,
        messages: [...messages, userMsg, botMsg],
        finalState: resp.nextState,
        qualified: updatedCtx.qualified,
        createdAt: Date.now(),
      });
    }

    if (resp.nextState === 'booking_confirmed') {
      setStep('booked');
    } else if (resp.nextState === 'not_qualified') {
      setStep('nurture');
    }
  }

  if (notFound) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center max-w-sm">
          <div className="text-5xl mb-4">🔍</div>
          <h1 className="text-xl font-bold text-slate-100 mb-2">Funnel Not Found</h1>
          <p className="text-slate-400 mb-4">This funnel may have been deleted or the link is incorrect.</p>
          <a href="/" className="gym-btn-primary px-6 py-2.5 text-sm">Go to GymFixer</a>
        </div>
      </div>
    );
  }

  if (!funnel) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-slate-400">Loading...</div>
      </div>
    );
  }

  const isDemoMode = funnel.templateId !== 'scratch';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 py-10" style={{ background: '#0f0f1a' }}>
      {/* Demo mode banner */}
      {isDemoMode && (
        <div className="w-full max-w-md mb-4 p-2 text-center text-xs text-slate-400 border border-gymBorder rounded-lg bg-gymCard">
          Demo Mode — this funnel is from local storage
        </div>
      )}

      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="text-4xl mb-2">{funnel.emoji || '🏋️'}</div>
          {step === 'capture' && (
            <>
              <h1 className="text-2xl font-black text-slate-100 mb-2 text-balance">{funnel.headline}</h1>
              {funnel.subheadline && <p className="text-slate-400 text-sm">{funnel.subheadline}</p>}
            </>
          )}
          {step === 'chat' && (
            <h2 className="text-lg font-bold text-slate-100">Hey {context.leadName || leadName}! 👋</h2>
          )}
          {step === 'booked' && (
            <h2 className="text-xl font-bold text-emerald-400">You are booked! 🎉</h2>
          )}
          {step === 'nurture' && (
            <h2 className="text-lg font-bold text-slate-100">We will be in touch!</h2>
          )}
        </div>

        {/* Lead Capture Form */}
        {step === 'capture' && (
          <div className="gym-card p-5 sm:p-6">
            {/* Benefits */}
            {(funnel.bullets || []).length > 0 && (
              <ul className="space-y-2 mb-5">
                {funnel.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="text-gymPurple-400 flex-shrink-0 mt-0.5">✓</span>
                    {b}
                  </li>
                ))}
              </ul>
            )}

            {funnel.urgencyMessage && (
              <div className="mb-4 p-3 bg-gymPurple-900/30 border border-gymPurple-800 rounded-lg text-center">
                <p className="text-gymPurple-300 text-sm font-medium">⏰ {funnel.urgencyMessage}</p>
              </div>
            )}

            <form onSubmit={handleCapture} className="space-y-3">
              <div>
                <label className="gym-label">Your Name *</label>
                <input
                  value={leadName}
                  onChange={e => setLeadName(e.target.value)}
                  className="gym-input"
                  placeholder="First name"
                  required
                />
              </div>
              <div>
                <label className="gym-label">Phone (optional)</label>
                <input
                  value={leadPhone}
                  onChange={e => setLeadPhone(e.target.value)}
                  className="gym-input"
                  placeholder="+1 (555) 000-0000"
                  type="tel"
                />
              </div>
              <div>
                <label className="gym-label">What is your main fitness goal? *</label>
                <input
                  value={leadGoal}
                  onChange={e => setLeadGoal(e.target.value)}
                  className="gym-input"
                  placeholder="e.g., lose 20 lbs, build muscle, get stronger..."
                  required
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="gym-btn-primary w-full py-3 text-base"
              >
                {submitting ? 'Starting...' : funnel.bookingCTA || 'Get Started — It\'s Free'}
              </button>
              <p className="text-xs text-center text-slate-500">No spam. Unsubscribe anytime.</p>
            </form>
          </div>
        )}

        {/* Chat interface */}
        {step === 'chat' && (
          <div className="gym-card overflow-hidden">
            {/* Messages */}
            <div className="p-4 space-y-3 overflow-y-auto" style={{ maxHeight: '380px', minHeight: '200px' }}>
              {messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} chat-bubble`}>
                  {msg.role === 'bot' && (
                    <div className="w-7 h-7 rounded-full bg-gym-gradient flex items-center justify-center text-white text-xs font-bold mr-2 flex-shrink-0 mt-auto">
                      {funnel.emoji || 'G'}
                    </div>
                  )}
                  <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-gymPurple-600 text-white rounded-br-sm'
                      : 'bg-gymCard border border-gymBorder text-slate-100 rounded-bl-sm'
                  }`}>
                    {msg.text}
                    {/* Booking button in bot messages */}
                    {msg.role === 'bot' && context.state === 'booking_offer' && funnel.bookingUrl && (
                      <div className="mt-3">
                        <a
                          href={funnel.bookingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="gym-btn-primary block text-center text-sm py-2.5"
                        >
                          📅 {funnel.bookingCTA || 'Book Now'}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start chat-bubble">
                  <div className="w-7 h-7 rounded-full bg-gym-gradient flex items-center justify-center text-white text-xs font-bold mr-2">
                    {funnel.emoji || 'G'}
                  </div>
                  <div className="bg-gymCard border border-gymBorder rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1">
                    <div className="typing-dot w-2 h-2 rounded-full bg-slate-400" />
                    <div className="typing-dot w-2 h-2 rounded-full bg-slate-400" />
                    <div className="typing-dot w-2 h-2 rounded-full bg-slate-400" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            {context.state !== 'booking_confirmed' && context.state !== 'follow_up' && (
              <div className="p-3 border-t border-gymBorder bg-gymCard/50">
                <div className="flex gap-2">
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void sendMessage(); } }}
                    placeholder="Type your message..."
                    className="gym-input flex-1 text-sm py-2"
                    disabled={typing}
                  />
                  <button
                    onClick={() => void sendMessage()}
                    disabled={!input.trim() || typing}
                    className="gym-btn-primary text-sm px-4"
                  >
                    →
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Booked confirmation */}
        {step === 'booked' && (
          <div className="gym-card p-6 text-center">
            <div className="text-5xl mb-4">🎉</div>
            <h2 className="text-xl font-bold text-slate-100 mb-2">You are all set!</h2>
            <p className="text-slate-400 mb-5">We cannot wait to see you. Check your phone for confirmation details.</p>
            {funnel.bookingUrl && (
              <a
                href={funnel.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gym-btn-primary block text-center py-3 mb-3"
              >
                📅 {funnel.bookingCTA || 'View Your Booking'}
              </a>
            )}
            <p className="text-xs text-slate-500">Powered by GymFixer</p>
          </div>
        )}

        {/* Nurture / Not qualified */}
        {step === 'nurture' && (
          <div className="gym-card p-6 text-center">
            <div className="text-5xl mb-4">📞</div>
            <h2 className="text-xl font-bold text-slate-100 mb-2">We will be in touch!</h2>
            <p className="text-slate-400 mb-4">Our team will reach out during business hours with the best program recommendation for you.</p>
            <p className="text-xs text-slate-500">Powered by GymFixer</p>
          </div>
        )}
      </div>
    </div>
  );
}

function delay(ms: number) {
  return new Promise(r => setTimeout(r, ms));
}
