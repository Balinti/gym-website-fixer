'use client';

import { useState, useEffect, useRef } from 'react';
import { getFunnels, saveFunnel, StoredFunnel } from '@/lib/localStore';
import { getTemplateById, FUNNEL_TEMPLATES } from '@/lib/templates';
import {
  ConversationMessage,
  ConversationContext,
  generateBotResponse,
  getInitialContext,
  createBotMessage,
  createUserMessage,
  SIMULATED_PERSONAS,
} from '@/lib/conversationEngine';
import { useToast } from '@/components/ToastProvider';

type SimState = 'idle' | 'running' | 'complete';

export default function SimulatePage() {
  const [funnels, setFunnels] = useState<StoredFunnel[]>([]);
  const [selectedFunnelId, setSelectedFunnelId] = useState<string>('');
  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const [context, setContext] = useState<ConversationContext>(getInitialContext());
  const [input, setInput] = useState('');
  const [simState, setSimState] = useState<SimState>('idle');
  const [typing, setTyping] = useState(false);
  const [persona, setPersona] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { addToast } = useToast();

  useEffect(() => {
    const stored = getFunnels();
    setFunnels(stored);
    if (stored.length > 0) setSelectedFunnelId(stored[0].id);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  function getActiveFunnel(): StoredFunnel | null {
    if (selectedFunnelId) {
      return funnels.find(f => f.id === selectedFunnelId) ?? null;
    }
    return null;
  }

  function getFunnelTemplate(funnel: StoredFunnel) {
    return getTemplateById(funnel.templateId) || FUNNEL_TEMPLATES[0];
  }

  async function startConversation() {
    const funnel = getActiveFunnel();
    if (!funnel) {
      addToast('Please select or create a funnel first', 'warning');
      return;
    }

    const template = getFunnelTemplate(funnel);
    const initCtx = getInitialContext();
    setContext(initCtx);
    setMessages([]);
    setSimState('running');

    // Send greeting after short delay
    setTyping(true);
    await delay(800);
    setTyping(false);

    const greetingResp = generateBotResponse(initCtx, '', template);
    const greetingMsg = createBotMessage(greetingResp.message);
    setMessages([greetingMsg]);
    setContext({
      ...initCtx,
      state: greetingResp.nextState,
      questionIndex: greetingResp.nextQuestionIndex,
    });
  }

  async function sendMessage() {
    if (!input.trim() || simState !== 'running' || typing) return;

    const userInput = input.trim();
    setInput('');

    const funnel = getActiveFunnel();
    if (!funnel) return;
    const template = getFunnelTemplate(funnel);

    const userMsg = createUserMessage(userInput);
    setMessages(prev => [...prev, userMsg]);

    // Update context with name/goal
    let updatedCtx = { ...context };
    if (context.state === 'collecting_name') {
      updatedCtx.leadName = userInput.split(' ')[0];
    } else if (context.state === 'collecting_goal') {
      updatedCtx.leadGoal = userInput;
    } else if (context.state === 'asking_questions') {
      const q = template.qualifyingQuestions[context.questionIndex];
      if (q) {
        updatedCtx.answers = { ...updatedCtx.answers, [q.id]: userInput };
      }
    }

    setTyping(true);
    await delay(600 + Math.random() * 800);

    const response = generateBotResponse(updatedCtx, userInput, template);
    setTyping(false);

    const botMsg = createBotMessage(response.message);
    setMessages(prev => [...prev, botMsg]);

    updatedCtx = {
      ...updatedCtx,
      state: response.nextState,
      questionIndex: response.nextQuestionIndex,
    };
    setContext(updatedCtx);

    // If qualifying state, auto-continue
    if (response.nextState === 'qualifying') {
      setTyping(true);
      await delay(1200);
      const qualifyResponse = generateBotResponse(updatedCtx, '', template);
      setTyping(false);
      const qualMsg = createBotMessage(qualifyResponse.message);
      setMessages(prev => [...prev, qualMsg]);
      updatedCtx = {
        ...updatedCtx,
        state: qualifyResponse.nextState,
        qualified: qualifyResponse.nextState === 'booking_offer',
        questionIndex: qualifyResponse.nextQuestionIndex,
      };
      setContext(updatedCtx);
    }

    if (response.nextState === 'booking_confirmed' || response.nextState === 'follow_up' || response.nextState === 'not_qualified') {
      setSimState('complete');
      // Increment simulation count
      if (funnel) {
        saveFunnel({ ...funnel, simulationCount: (funnel.simulationCount || 0) + 1 });
      }
    }
  }

  function fillPersona() {
    const p = SIMULATED_PERSONAS[persona % SIMULATED_PERSONAS.length];
    setInput(context.state === 'collecting_name' ? p.name : context.state === 'collecting_goal' ? p.goal : input);
  }

  function resetSim() {
    setMessages([]);
    setContext(getInitialContext());
    setSimState('idle');
    setInput('');
    setTyping(false);
  }

  const activeFunnel = getActiveFunnel();

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-slate-100 mb-1">Lead Simulator</h1>
        <p className="text-slate-400 text-sm">Test your funnel conversation before going live.</p>
      </div>

      {/* Funnel selector */}
      <div className="gym-card p-4 mb-4">
        <div className="flex flex-wrap gap-3 items-end">
          <div className="flex-1 min-w-[200px]">
            <label className="gym-label">Select Funnel</label>
            {funnels.length > 0 ? (
              <select
                value={selectedFunnelId}
                onChange={e => { setSelectedFunnelId(e.target.value); resetSim(); }}
                className="gym-input"
              >
                {funnels.map(f => (
                  <option key={f.id} value={f.id}>{f.emoji} {f.name}</option>
                ))}
              </select>
            ) : (
              <p className="text-slate-500 text-sm py-2">No funnels yet — <a href="/app/funnels/new" className="text-gymPurple-400 hover:underline">create one first</a></p>
            )}
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="gym-label">Lead Persona</label>
            <select
              value={persona}
              onChange={e => setPersona(Number(e.target.value))}
              className="gym-input"
            >
              {SIMULATED_PERSONAS.map((p, i) => (
                <option key={i} value={i}>{p.name}</option>
              ))}
            </select>
          </div>
          {simState === 'idle' ? (
            <button
              onClick={startConversation}
              disabled={!activeFunnel}
              className="gym-btn-primary text-sm px-5 py-2.5"
            >
              ▶ Start Simulation
            </button>
          ) : (
            <button onClick={resetSim} className="gym-btn-secondary text-sm px-5 py-2.5">
              ↺ Reset
            </button>
          )}
        </div>
      </div>

      {/* Status bar */}
      {simState !== 'idle' && (
        <div className="flex items-center gap-4 text-xs text-slate-500 mb-3 px-1">
          <span>State: <span className="text-gymPurple-400 font-medium">{context.state}</span></span>
          {context.leadName && <span>Name: <span className="text-slate-300">{context.leadName}</span></span>}
          {simState === 'complete' && (
            <span className={`font-bold ${context.qualified ? 'text-emerald-400' : 'text-yellow-400'}`}>
              {context.qualified ? '✅ QUALIFIED' : '⚠️ NOT QUALIFIED'}
            </span>
          )}
        </div>
      )}

      {/* Chat window */}
      <div className="gym-card overflow-hidden" style={{ minHeight: '400px' }}>
        {simState === 'idle' ? (
          <div className="flex items-center justify-center h-64 text-center">
            <div>
              <div className="text-5xl mb-3">💬</div>
              <p className="text-slate-400">Select a funnel and click Start Simulation</p>
              <p className="text-slate-500 text-sm mt-1">You will play the role of a lead responding to your bot</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col h-full">
            {/* Messages */}
            <div className="flex-1 p-4 space-y-3 overflow-y-auto" style={{ maxHeight: '450px' }}>
              {messages.map(msg => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} chat-bubble`}
                >
                  {msg.role === 'bot' && (
                    <div className="w-7 h-7 rounded-full bg-gym-gradient flex items-center justify-center text-white text-xs font-bold mr-2 flex-shrink-0 mt-auto">
                      G
                    </div>
                  )}
                  <div
                    className={`max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-gymPurple-600 text-white rounded-br-sm'
                        : 'bg-gymCard border border-gymBorder text-slate-100 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start chat-bubble">
                  <div className="w-7 h-7 rounded-full bg-gym-gradient flex items-center justify-center text-white text-xs font-bold mr-2 flex-shrink-0">
                    G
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

            {/* Input area */}
            {simState === 'running' && (
              <div className="p-3 border-t border-gymBorder bg-gymCard/50">
                <div className="flex gap-2">
                  <button
                    onClick={fillPersona}
                    className="gym-btn-ghost text-xs px-3 py-2 flex-shrink-0"
                    title="Auto-fill with persona response"
                  >
                    🎭 Fill
                  </button>
                  <input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void sendMessage(); } }}
                    placeholder={
                      context.state === 'collecting_name' ? `Type your name as "${SIMULATED_PERSONAS[persona].name}"` :
                      context.state === 'collecting_goal' ? 'Type your fitness goal...' :
                      'Type your response...'
                    }
                    className="gym-input flex-1 text-sm py-2"
                    disabled={typing}
                  />
                  <button
                    onClick={() => void sendMessage()}
                    disabled={!input.trim() || typing}
                    className="gym-btn-primary text-sm px-4"
                  >
                    Send
                  </button>
                </div>
              </div>
            )}

            {simState === 'complete' && (
              <div className="p-3 border-t border-gymBorder text-center">
                <p className="text-sm text-slate-400 mb-2">Conversation complete!</p>
                <button onClick={resetSim} className="gym-btn-primary text-sm px-6">
                  Run Another Lead
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
