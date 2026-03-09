export type PlaybookCategory =
  | 'objection'
  | 'noshow'
  | 'urgency'
  | 'followup'
  | 'qualification'
  | 'booking';

export interface Playbook {
  id: string;
  title: string;
  category: PlaybookCategory;
  script: string;
  tips: string[];
  estimatedLift: string;
}

export const PLAYBOOKS: Playbook[] = [
  {
    id: 'after-hours-urgency',
    title: 'The After-Hours Urgency Play',
    category: 'objection',
    script: `"Hey [NAME]! I noticed you checked out [PROGRAM] late last night — that kind of initiative is exactly what we love to see.

I wanted to reach out personally because our [INTRO OFFER] has very limited spots and I'd hate for you to miss out.

[URGENCY_MESSAGE]

Here's a direct link to grab your spot before it's gone: [BOOKING_URL]

If you have any questions, I'm available to chat today between [HOURS]. Just reply here or text me directly at [PHONE].

— [COACH NAME]"`,
    tips: [
      'Send this message within 30 minutes of an after-hours inquiry for best results',
      'Keep the urgency genuine — use real scarcity numbers from your actual availability',
      'Including your real name and direct contact builds trust and personal connection',
    ],
    estimatedLift: '+31% same-day booking rate',
  },
  {
    id: 'price-objection',
    title: 'Price Objection Crusher',
    category: 'objection',
    script: `"I completely understand — [PRICE] is an investment and you want to make sure it's the right one.

Here's how I think about it: most members who join us had tried [1-2 cheaper alternatives] before. They spent months getting mediocre results before finally investing in what actually worked.

When you break our [PROGRAM] down, it's about [PRICE/SESSION] per session. You're getting [COACH_BENEFIT] and [COMMUNITY_BENEFIT] with that.

Most importantly — what's the cost of staying exactly where you are for another 6 months?

I'd love to show you what results actually look like here. What if we started with just a free intro session — zero risk, zero commitment — and you see for yourself?

Sound fair?"`,
    tips: [
      'Reframe price as cost-per-result, not cost-per-session',
      'Acknowledge the objection before countering — "I understand" disarms defensiveness',
      'The free intro offer removes all risk and dramatically increases conversion',
    ],
    estimatedLift: '+28% price objection conversion',
  },
  {
    id: 'think-about-it',
    title: "The 'I Need to Think About It' Response",
    category: 'objection',
    script: `"Totally — this is an important decision and I respect that.

Can I ask — what specifically do you need to think about? Is it the:
- The timing?
- The investment?
- Whether this is the right program for your goals?

I'm asking because I want to make sure I give you the information that actually helps you decide, not just pressure you.

Whatever is on your mind, let's talk through it. If this isn't the right fit, I'd rather you know that now than six months from now.

And if it IS the right fit — I'd hate for you to lose your spot over something we could have cleared up in 5 minutes.

What's the main thing on your mind?"`,
    tips: [
      'Diagnose the real objection before attempting to overcome it',
      '"Think about it" almost always masks a specific concern — find it',
      'Offering to help them decide NOT to join builds massive trust and often converts',
    ],
    estimatedLift: '+22% conversion from "think about it" responses',
  },
  {
    id: 'noshow-prevention',
    title: 'No-Show Prevention Script',
    category: 'noshow',
    script: `DAY BEFORE BOOKING:
"Hey [NAME]! 👋 Quick reminder — you're booked for [CLASS] tomorrow at [TIME] with [COACH].

Here's what to bring: [WHAT_TO_BRING]
Wear: [DRESS_CODE]
Arrive: 10 minutes early so we can get you checked in and introduce you to the team.

We've reserved your spot specifically for you. If anything comes up and you need to reschedule, just reply here and I'll sort it out — totally no pressure. See you tomorrow! 💪"`,
    tips: [
      'The personal reminder with specific logistics reduces no-shows by up to 40%',
      'Including "reply here" gives them an easy out — people who would no-show without messaging actually appreciate this',
      'Mentioning a specific coach creates personal accountability',
    ],
    estimatedLift: '+40% show rate vs. no reminder',
  },
  {
    id: 'day-before-reminder',
    title: 'Day-Before Reminder Script',
    category: 'noshow',
    script: `"[NAME]! Your intro session is TOMORROW at [TIME] — can't wait to meet you!

Quick heads up for a smooth arrival:
✅ Bring workout clothes and sneakers
✅ Have some water ready
✅ Come 10 min early — we'll get you set up and answer any questions
✅ Don't eat a big meal in the 2 hours before

[COACH_NAME] will be specifically watching out for you when you walk in.

Any last questions? Just reply here — I'm around until [TIME] tonight. See you tomorrow! 🚀"`,
    tips: [
      'Bullet-point format is quick to read on mobile',
      'Assigning a specific named person creates personal connection before they arrive',
      'Last-minute question opportunity catches any hesitation before it becomes a no-show',
    ],
    estimatedLift: '+35% show rate for intro sessions',
  },
  {
    id: 'same-day-nudge',
    title: 'Same-Day Show-Up Nudge',
    category: 'noshow',
    script: `Send 2-3 hours before the session:

"Hey [NAME]! Class starts in a few hours — [COACH_NAME] is looking forward to meeting you.

Just a heads up: [1-2 sentence about what they will experience today that is exciting].

You've got this. See you at [TIME]! 💪"

If no confirmation, send 1 hour before:

"[NAME] — heading your way in an hour! If anything came up last minute, just let me know and I'll find you a different time this week. No problem at all.

If you're still on — awesome, we'll see you soon! 🏋️"`,
    tips: [
      'Two-message sequence significantly outperforms a single reminder',
      'Making it easy to reschedule (not cancel) preserves the lead',
      'Excitement-focused first message primes positive anticipation',
    ],
    estimatedLift: '+18% same-day show improvement',
  },
  {
    id: 'first-inquiry-to-booked',
    title: 'First Inquiry to Booked in 5 Mins',
    category: 'urgency',
    script: `RESPOND WITHIN 5 MINUTES OF INQUIRY:

"[NAME]! Got your message — you are looking at the right program. 🎯

[1 sentence about why the program is perfect for their stated goal]

I have an opening this [TODAY/TOMORROW] at [TIME] — would that work for a quick 15-minute intro call first, or would you prefer to just book the free trial session directly?

Here's the link: [BOOKING_URL]

Either way, you are going to love it. What works best for you?"`,
    tips: [
      'First 5 minutes of response time is proven to be 100x more effective than the first hour',
      'Offering two clear options (call or book directly) eliminates decision paralysis',
      'Mention a specific time slot to create immediate actionability',
    ],
    estimatedLift: '+67% booking rate vs. 1+ hour response time',
  },
  {
    id: 'scarcity-play',
    title: 'The Scarcity Play (Limited Spots)',
    category: 'urgency',
    script: `"[NAME] — I wanted to reach out personally because I can only offer [INTRO_OFFER] to [X] new members this month.

We have [EXACT NUMBER] spots left before we close enrollment for this cohort.

Here's why this matters: our [PROGRAM] delivers the best results when the group stays small — that's by design. We do not scale our coaching quality for volume.

I've been looking at your situation and honestly think you would be a great fit.

Is there a reason you're holding back? I'd rather figure out if this works for you than have you miss the window altogether.

[BOOKING_URL] — grab a spot now, cancel anytime before [DATE] if anything changes."`,
    tips: [
      'Genuine scarcity is far more powerful than manufactured urgency — be truthful',
      'Complimenting their fit for the program creates positive identity association',
      'The cancel-anytime safety net removes risk while maintaining urgency',
    ],
    estimatedLift: '+24% conversion for leads 3+ days old',
  },
  {
    id: 'social-proof-closer',
    title: 'Social Proof Closer',
    category: 'urgency',
    script: `"[NAME], I wanted to share something with you real quick.

[MEMBER_NAME], who had a very similar goal to yours ([SIMILAR GOAL]), started our [PROGRAM] about [TIMEFRAME] ago.

Here's what they said last week: "[REAL TESTIMONIAL OR PARAPHRASE]"

They also said the thing that made the difference was just taking that first step.

We have [NUMBER] spots left this month. I would love for you to have the same experience. [BOOKING_URL]"`,
    tips: [
      'Specificity in testimonials is 10x more convincing than generic praise',
      'Match the testimonial to the prospect\'s specific goal or objection',
      'Short social proof beats long social proof every time on mobile',
    ],
    estimatedLift: '+19% conversion with relevant social proof',
  },
  {
    id: 'soft-qualifier',
    title: 'The Soft Qualifier',
    category: 'qualification',
    script: `"[NAME], I want to be upfront with you — we do not just accept every inquiry.

Not because we are exclusive, but because we genuinely want to make sure we can help you.

A few quick questions:
1. [QUALIFYING QUESTION 1]
2. [QUALIFYING QUESTION 2]
3. Are you in a position to start within the next 2-4 weeks?

Based on your answers, I'll either recommend our [PROGRAM] or point you to something more specific to your situation. Fair?"`,
    tips: [
      'Qualifying inverts the power dynamic — they are applying to YOU, not just considering',
      'Question 3 is the commitment test — hesitation here reveals readiness level',
      'Offering to refer out if they\'re not a fit builds enormous credibility',
    ],
    estimatedLift: '+33% show rate for qualified leads vs. unqualified',
  },
  {
    id: 'goal-alignment-sequence',
    title: 'Goal-Alignment Question Sequence',
    category: 'qualification',
    script: `Sequence of 4 questions to run in order:

Q1: "What is the #1 result you want from joining us?"
→ Listen for: specificity, emotional investment, timeline

Q2: "Why is that goal important to you right now — what changed?"
→ Listen for: emotional driver (event, health scare, milestone)

Q3: "What have you tried before and what happened?"
→ Listen for: insight into what will work and what won't

Q4: "If you joined today and it worked exactly as hoped — what would your life look like in 90 days?"
→ Purpose: make the vision vivid and personal

AFTER Q4: "Everything you just described — that is exactly what we do here."`,
    tips: [
      'Q2 reveals the emotional driver — always sell to the emotion, not the logic',
      'Q3 gives you insight into how to frame your offering vs. past failures',
      'Q4 creates an internal vision they now want to protect by booking',
    ],
    estimatedLift: '+41% conversion with full sequence vs. price-first approach',
  },
  {
    id: 'budget-discovery',
    title: 'Budget Discovery Framework',
    category: 'qualification',
    script: `"[NAME], I want to make sure I don't waste your time by recommending programs that don't fit your life.

What does your monthly fitness budget look like right now? And be honest — there is no wrong answer.

[OPTIONS]:
A) Under $100/month — looking for group classes or an app
B) $100-200/month — open to small group training
C) $200-400/month — interested in semi-private or structured programs
D) $400+/month — looking for high-touch personal training

Based on your answer, I'll tell you exactly what we can do together."`,
    tips: [
      'Presenting options removes the awkwardness of asking about money directly',
      'Prospects consistently choose higher tiers when presented with a range',
      'Matching your offer to their stated budget increases conversion AND retention',
    ],
    estimatedLift: '+27% enrollment rate with budget-matched offer',
  },
  {
    id: 'followup-24h',
    title: '24-Hour Follow-Up Script',
    category: 'followup',
    script: `Send approximately 22-24 hours after initial inquiry:

"Hey [NAME]! I wanted to follow up on your inquiry from yesterday about [PROGRAM].

I know life gets busy — trust me, we hear it from members all the time.

Quick question: Was there anything about the program that didn't quite feel like the right fit, or did something just come up and the timing wasn't ideal?

No pressure either way — I just want to make sure you have the right information to make the best decision for your goals.

[BOOKING_URL] if you want to grab a spot, or just reply here with any questions. I'm around today until [TIME]. 🙌"`,
    tips: [
      '22-24 hours is the sweet spot — respectful but while interest is still alive',
      'Asking what didn\'t feel right invites honesty and removes pressure',
      'Giving two options (book or ask questions) accommodates both ready and hesitant leads',
    ],
    estimatedLift: '+23% recovery of day-1 non-converters',
  },
  {
    id: 'ghost-recovery-3day',
    title: '3-Day Ghost Recovery',
    category: 'followup',
    script: `Send 3 days after last contact with no response:

"[NAME] — I will keep this short.

You reached out about [PROGRAM] 3 days ago. I haven't heard back and that's totally fine — life happens.

I just want to leave the door open. If your timing has changed, that's okay. If you had a question I didn't answer, I'd love to fix that.

One thing: [SOCIAL PROOF / RECENT WIN — e.g., 'We just had a member hit their goal this week after exactly the situation you described']

If this is still on your radar, here's the link: [BOOKING_URL]

If you've decided it's not for you, just let me know and I'll stop reaching out. No hard feelings at all.

— [NAME]"`,
    tips: [
      'Offering to stop reaching out is counterintuitively effective — it respects autonomy',
      'Including a fresh piece of social proof re-ignites relevance',
      'Short is better at 3 days — long messages feel desperate',
    ],
    estimatedLift: '+15% recovery of 3-day cold leads',
  },
  {
    id: 'one-week-nurture',
    title: '1-Week Nurture Sequence',
    category: 'followup',
    script: `DAY 1 (Same day): Respond to inquiry + offer intro session booking
DAY 2: Send a relevant result story or transformation (1 photo + 2 sentences)
DAY 3: Share a "myth busted" message about their specific goal
DAY 5: Offer a behind-the-scenes peek at the gym/program (video or photo)
DAY 7: Final close with genuine scarcity

Day 7 message:
"[NAME] — last message, I promise. This week I've shared some info about [PROGRAM] and I want to respect your inbox.

One last thing: [URGENCY MESSAGE]. After [DATE/SPOILS], this specific offer goes away.

If fitness is genuinely important to you right now — and I think it is, because you reached out — here's your last chance: [BOOKING_URL]

Whatever you decide, I hope you crush your goals. 💪 — [NAME]"`,
    tips: [
      'Value-first sequence builds trust before selling — do not lead with offers',
      'Day 3 myth-busting addresses the most common objection for your niche',
      'Day 7 farewell email gets surprisingly high response rates',
    ],
    estimatedLift: '+34% 7-day conversion vs. single follow-up',
  },
  {
    id: 'double-confirmation',
    title: 'The Double Confirmation Text',
    category: 'booking',
    script: `AFTER BOOKING:

Message 1 (immediately after booking):
"[NAME] — you're officially booked for [DATE] at [TIME]! 🎉

Here's what happens next:
1. You'll get a confirmation email at [EMAIL]
2. [COACH_NAME] will send you a personal intro message by [TIME]
3. Show up 10 minutes early and ask for [COACH_NAME]

Questions? Text me directly at [PHONE]. Can't wait to see you!"

Message 2 (morning of the session):
"Good morning [NAME]! Your session is TODAY at [TIME].

[COACH_NAME] is ready for you.

Excited? Nervous? Both is totally normal — I promise it's going to be great. See you in [X] hours! 💪"`,
    tips: [
      'Two confirmations dramatically outperform one in show rates',
      'Making the next steps concrete (numbered list) removes all uncertainty',
      'The "excited or nervous" acknowledgment in message 2 is psychologically validating',
    ],
    estimatedLift: '+44% show rate vs. single email confirmation',
  },
  {
    id: 'referral-after-booking',
    title: 'Referral Request After Booking',
    category: 'booking',
    script: `24-48 hours after intro session (whether they joined or not):

"[NAME] — just wanted to check in after your session on [DATE]. What did you think?

[IF JOINED]: Welcome to the family! 🎉

One thing: do you have one friend or family member who could benefit from the same thing? If you refer them and they join, [REFERRAL INCENTIVE — e.g., 'you get a free month'].

You don't need to sell anything — just send them this link: [REFERRAL LINK] or give them my number. I'll handle the rest.

Who's the first person that came to mind just now? 😄"`,
    tips: [
      'Ask for referrals at peak enthusiasm — right after joining or right after a great first session',
      'Frame it as helping a friend, not selling for you',
      'The question "who came to mind just now?" forces a specific person, not a vague maybe',
    ],
    estimatedLift: '+38% referral lead generation vs. no referral ask',
  },
  {
    id: 'upsell-to-monthly',
    title: 'Upsell to Monthly at Booking',
    category: 'booking',
    script: `DURING INTRO SESSION BOOKING CONVERSATION:

"[NAME], I want to mention one thing before you lock in.

Most people come in for the [INTRO OFFER] and then realize they want to continue — which is great. But the problem is they lose momentum while they process a new membership.

We have a special deal: if you add your first month membership now while we have you, you skip the usual [SIGN UP FEE] and lock in our current monthly rate of [PRICE].

No commitment after Month 1 — if it's not for you, just say so. But most people are really glad they made it easy on themselves.

Want to just add that on? It takes 2 minutes."`,
    tips: [
      'Frame as saving them friction, not upselling them on cost',
      'The "most people do this" social proof reduces resistance',
      'Waiving a signup fee creates a real, tangible incentive',
    ],
    estimatedLift: '+52% same-session membership conversion',
  },
  {
    id: 'waitlist-play',
    title: 'The Waitlist Play',
    category: 'booking',
    script: `WHEN PROGRAM IS FULL — OR TO CREATE URGENCY:

"[NAME] — I want to be honest with you. Our [PROGRAM] is currently full with a waitlist of [NUMBER] people.

The good news: we're opening [X] more spots in [TIMEFRAME] and I want to make sure you're first in line.

If I can get you on the priority waitlist right now, you'll:
✅ Get first access when a spot opens
✅ Lock in today's pricing (rates go up with the next cohort)
✅ Get a free [BONUS] while you wait

All I need is your name, best number, and email. Can I add you now?"`,
    tips: [
      'Genuine waitlists are the most powerful sales tool in fitness — people want what they can\'t have',
      'Even a small list (3-5 people) is worth using — it\'s honest and effective',
      'The "while you wait" bonus maintains engagement and enthusiasm',
    ],
    estimatedLift: '+61% waitlist-to-enrolled conversion',
  },
  {
    id: 'reactivation-script',
    title: 'Reactivation Script (Past Inquiries)',
    category: 'followup',
    script: `For leads who inquired 30-90 days ago with no follow-through:

"[NAME] — it has been a while since you reached out about [PROGRAM].

I have been thinking about it and wanted to touch base — is fitness still on your radar?

Here's what has changed since you last looked:
- [UPDATE 1 — e.g., new time slots added]
- [UPDATE 2 — e.g., member result/win]
- [UPDATE 3 — e.g., program improvement or new offer]

We now have [X] spots available and our [NEW PROMO/REASON TO COME NOW].

If you are still interested — or even if you are not sure — I would genuinely love to hear how things are going with your fitness. No agenda.

What's been happening for you since we last talked?"`,
    tips: [
      'Lead with "what changed" to create a new reason to re-engage',
      'Ending with a question about THEM (not your offer) is disarming and effective',
      '"No agenda" is the highest-trust thing you can say and still usually leads to a booking',
    ],
    estimatedLift: '+18% reactivation of 30-90 day cold leads',
  },
];

export function getPlaybooksByCategory(category: PlaybookCategory): Playbook[] {
  return PLAYBOOKS.filter(p => p.category === category);
}

export const CATEGORY_LABELS: Record<PlaybookCategory, string> = {
  objection: 'Objection Handling',
  noshow: 'No-Show Prevention',
  urgency: 'Urgency & Closing',
  followup: 'Follow-Up',
  qualification: 'Qualification',
  booking: 'Booking',
};

export const CATEGORY_COLORS: Record<PlaybookCategory, string> = {
  objection: 'text-red-400 bg-red-900/30 border-red-800',
  noshow: 'text-yellow-400 bg-yellow-900/30 border-yellow-800',
  urgency: 'text-orange-400 bg-orange-900/30 border-orange-800',
  followup: 'text-blue-400 bg-blue-900/30 border-blue-800',
  qualification: 'text-green-400 bg-green-900/30 border-green-800',
  booking: 'text-purple-400 bg-purple-900/30 border-purple-800',
};
