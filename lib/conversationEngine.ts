import { FunnelTemplate } from './templates';

export type ConversationState =
  | 'greeting'
  | 'collecting_name'
  | 'collecting_goal'
  | 'asking_questions'
  | 'qualifying'
  | 'booking_offer'
  | 'booking_confirmed'
  | 'not_qualified'
  | 'follow_up';

export interface ConversationMessage {
  id: string;
  role: 'bot' | 'user';
  text: string;
  timestamp: number;
}

export interface ConversationContext {
  state: ConversationState;
  questionIndex: number;
  leadName: string;
  leadGoal: string;
  answers: Record<string, string>;
  qualified: boolean;
}

function generateId(): string {
  return Math.random().toString(36).slice(2, 9);
}

export interface BotResponse {
  message: string;
  nextState: ConversationState;
  nextQuestionIndex: number;
}

export function getInitialContext(): ConversationContext {
  return {
    state: 'greeting',
    questionIndex: 0,
    leadName: '',
    leadGoal: '',
    answers: {},
    qualified: false,
  };
}

export function generateBotResponse(
  context: ConversationContext,
  userInput: string,
  template: FunnelTemplate
): BotResponse {
  const { state, questionIndex, leadName } = context;

  switch (state) {
    case 'greeting': {
      return {
        message: template.afterHoursScript,
        nextState: 'collecting_name',
        nextQuestionIndex: 0,
      };
    }

    case 'collecting_name': {
      const name = userInput.trim().split(' ')[0];
      const greetings = [
        `Nice to meet you, ${name}! 😊 I just have a few quick questions to make sure we're the right fit for you. First — what is your main fitness goal right now?`,
        `Great to meet you, ${name}! 👋 To point you in the right direction, what is your #1 fitness goal at the moment?`,
        `Hey ${name}! Love it. Quick question — what is the main thing you are hoping to achieve with your fitness right now?`,
      ];
      return {
        message: greetings[Math.floor(Math.random() * greetings.length)],
        nextState: 'collecting_goal',
        nextQuestionIndex: 0,
      };
    }

    case 'collecting_goal': {
      const name = leadName || 'there';
      const transitionMessages = [
        `Love that, ${name}! 🙌 That is exactly what we help people with. I have just ${template.qualifyingQuestions.length} quick questions to make sure we match you to the right program.`,
        `Awesome goal, ${name}! That is super achievable and we help people do exactly that. Let me ask you a couple more things so we can customize your intro session.`,
        `Perfect — ${name}, that goal is 100% doable here. Let me learn a bit more about you with ${template.qualifyingQuestions.length} quick questions.`,
      ];

      if (template.qualifyingQuestions.length === 0) {
        return {
          message: `Great! Based on everything, I think our ${template.name} program is a perfect fit. ${template.urgencyMessage} Ready to grab a spot?`,
          nextState: 'qualifying',
          nextQuestionIndex: 0,
        };
      }

      const firstQuestion = template.qualifyingQuestions[0];
      let questionText = `${transitionMessages[Math.floor(Math.random() * transitionMessages.length)]}\n\nQ1: ${firstQuestion.text}`;
      if (firstQuestion.type === 'choice' && firstQuestion.options) {
        questionText += '\n' + firstQuestion.options.map((o, i) => `  ${i + 1}. ${o}`).join('\n');
      }

      return {
        message: questionText,
        nextState: 'asking_questions',
        nextQuestionIndex: 0,
      };
    }

    case 'asking_questions': {
      const nextIndex = questionIndex + 1;
      if (nextIndex < template.qualifyingQuestions.length) {
        const nextQ = template.qualifyingQuestions[nextIndex];
        let questionText = `Got it! Q${nextIndex + 1}: ${nextQ.text}`;
        if (nextQ.type === 'choice' && nextQ.options) {
          questionText += '\n' + nextQ.options.map((o, i) => `  ${i + 1}. ${o}`).join('\n');
        }
        return {
          message: questionText,
          nextState: 'asking_questions',
          nextQuestionIndex: nextIndex,
        };
      }

      // All questions answered — go to qualifying
      return {
        message: `Thanks for sharing all that! Give me just a second to review your answers... 🔍`,
        nextState: 'qualifying',
        nextQuestionIndex: nextIndex,
      };
    }

    case 'qualifying': {
      const name = leadName || 'you';
      const qualified = qualifyLead(context.answers, template);
      if (qualified) {
        return {
          message: `🎉 Awesome, ${name}! Based on everything you've shared, our **${template.name}** program sounds like a perfect match for you.\n\n${template.urgencyMessage}\n\n${template.bookingCTA} — you can grab a spot right below! I will also send a reminder before your session.`,
          nextState: 'booking_offer',
          nextQuestionIndex: 0,
        };
      } else {
        return {
          message: `Thanks so much for sharing, ${name}! Based on your answers, I want to make sure you get the absolute best recommendation rather than just booking something generic.\n\nOur team will reach out during business hours to match you with the perfect program for your situation. 📞 Is there a best time to call you?`,
          nextState: 'not_qualified',
          nextQuestionIndex: 0,
        };
      }
    }

    case 'booking_offer': {
      const confirmations = [
        `🚀 Amazing! You are all set, ${leadName || 'friend'}! Check your phone/email for confirmation details. We cannot wait to see you — get ready to crush it! 💪`,
        `Booked! 🎉 ${leadName || 'You'} just made a great decision. We will send you everything you need before your session. See you soon!`,
        `That's what we like to see! ✅ ${leadName || 'You'} are officially on the calendar. Our coach will personally reach out to confirm and answer any last questions.`,
      ];
      return {
        message: confirmations[Math.floor(Math.random() * confirmations.length)],
        nextState: 'booking_confirmed',
        nextQuestionIndex: 0,
      };
    }

    case 'not_qualified': {
      return {
        message: `We will have someone reach out to you shortly, ${leadName || 'friend'}! In the meantime, feel free to check out our schedule and see what catches your eye. We look forward to connecting with you! 😊`,
        nextState: 'follow_up',
        nextQuestionIndex: 0,
      };
    }

    default: {
      return {
        message: `Thanks for chatting with us! Is there anything else I can help you with? 😊`,
        nextState: 'follow_up',
        nextQuestionIndex: 0,
      };
    }
  }
}

export function qualifyLead(
  answers: Record<string, string>,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _template: FunnelTemplate
): boolean {
  // Simple scoring: if user answered at least 1 question and didn't choose the most negative option
  const answerCount = Object.keys(answers).length;
  if (answerCount === 0) return true; // default qualify if no questions answered

  const disqualifyingTerms = [
    'not sure', 'just exploring', 'maybe someday', 'no budget',
    'prefer not', 'not ready', 'just browsing'
  ];

  const answerValues = Object.values(answers).map(a => a.toLowerCase());
  const hasDisqualifier = answerValues.some(a =>
    disqualifyingTerms.some(term => a.includes(term))
  );

  return !hasDisqualifier;
}

export function generateHandoffScript(
  leadName: string,
  leadGoal: string,
  answers: Record<string, string>,
  template: FunnelTemplate
): string {
  const answerSummary = Object.entries(answers)
    .map(([key, value]) => {
      const q = template.qualifyingQuestions.find(q => q.id === key);
      return q ? `  • ${q.text}: ${value}` : `  • ${key}: ${value}`;
    })
    .join('\n');

  return `LEAD HANDOFF SCRIPT
──────────────────────────────
👤 Name: ${leadName || 'Unknown'}
🎯 Goal: ${leadGoal || 'Not specified'}
📋 Program Interest: ${template.name}
🏷️ Category: ${template.category.toUpperCase()}

QUALIFYING ANSWERS:
${answerSummary || '  (No answers recorded)'}

──────────────────────────────
SUGGESTED OPENING:

"Hi ${leadName || 'there'}, this is [YOUR NAME] from [GYM NAME].
You reached out last night about our ${template.name} program.
I saw that your main goal is ${leadGoal || 'improving your fitness'} —
that is exactly what we specialize in!

${template.urgencyMessage}

I would love to set up a quick 15-minute call to answer any questions
and get you booked into our next available intro session.
Does [TIME] or [TIME] work better for you?"

──────────────────────────────
KEY TALKING POINTS:
${template.bullets.map(b => `  ✓ ${b}`).join('\n')}

URGENCY MESSAGE: ${template.urgencyMessage}
BOOKING CTA: ${template.bookingCTA}
`;
}

export function createBotMessage(text: string): ConversationMessage {
  return {
    id: generateId(),
    role: 'bot',
    text,
    timestamp: Date.now(),
  };
}

export function createUserMessage(text: string): ConversationMessage {
  return {
    id: generateId(),
    role: 'user',
    text,
    timestamp: Date.now(),
  };
}

export const SIMULATED_PERSONAS = [
  { name: 'Sarah K.', goal: 'Lose 20 lbs before my sister\'s wedding in 3 months' },
  { name: 'Mike R.', goal: 'Build muscle and get stronger — tired of being skinny' },
  { name: 'Jennifer L.', goal: 'Get back in shape after having my second baby' },
  { name: 'Carlos M.', goal: 'Train for my first 10K run this spring' },
  { name: 'Ashley T.', goal: 'Reduce stress and feel more energetic for my kids' },
  { name: 'David W.', goal: 'Get serious about fitness for the first time — just turned 40' },
  { name: 'Priya N.', goal: 'Build a consistent workout habit I can actually stick to' },
  { name: 'James B.', goal: 'Improve performance for my recreational soccer league' },
  { name: 'Rachel S.', goal: 'Toned and athletic look for summer — beach vacation in 10 weeks' },
  { name: 'Tom H.', goal: 'Rehab my lower back and build core strength' },
];
