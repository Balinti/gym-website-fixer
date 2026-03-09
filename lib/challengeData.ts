export interface ChallengeTask {
  id: string;
  text: string;
  points: number;
}

export interface ChallengeMilestone {
  day: number;
  title: string;
  description: string;
  tasks: ChallengeTask[];
  badge: string;
  badgeName: string;
  totalPoints: number;
}

export const CHALLENGE_MILESTONES: ChallengeMilestone[] = [
  {
    day: 1,
    title: 'Build Your First Funnel',
    description: 'Create your first lead capture funnel from a template. This is the foundation of your entire after-hours lead system.',
    badge: '🏗️',
    badgeName: 'Foundation Builder',
    totalPoints: 100,
    tasks: [
      {
        id: 'd1t1',
        text: 'Choose a template that matches your gym type',
        points: 30,
      },
      {
        id: 'd1t2',
        text: 'Customize your headline and benefit bullets',
        points: 40,
      },
      {
        id: 'd1t3',
        text: 'Review your funnel score — aim for 50+ points',
        points: 30,
      },
    ],
  },
  {
    day: 2,
    title: 'Configure Your Hours & Bot',
    description: 'Set up your business hours and personalize your bot script so leads get the right message at the right time.',
    badge: '⚙️',
    badgeName: 'Automation Architect',
    totalPoints: 100,
    tasks: [
      {
        id: 'd2t1',
        text: 'Set your business hours in Settings',
        points: 25,
      },
      {
        id: 'd2t2',
        text: 'Customize your after-hours greeting script',
        points: 35,
      },
      {
        id: 'd2t3',
        text: 'Add your booking URL to the funnel',
        points: 40,
      },
    ],
  },
  {
    day: 3,
    title: 'Generate & Share Your Link',
    description: 'Get your public funnel link and QR code ready to share everywhere — your website, social bio, front desk, and flyers.',
    badge: '🔗',
    badgeName: 'Link Legend',
    totalPoints: 100,
    tasks: [
      {
        id: 'd3t1',
        text: 'Copy your unique funnel share link',
        points: 20,
      },
      {
        id: 'd3t2',
        text: 'Download your QR code for print materials',
        points: 30,
      },
      {
        id: 'd3t3',
        text: 'Add the link to one social media bio or website',
        points: 50,
      },
    ],
  },
  {
    day: 4,
    title: 'Run 5 Simulated Conversations',
    description: 'Use the Simulate tool to run 5 different lead personas through your funnel. Find and fix any awkward moments.',
    badge: '💬',
    badgeName: 'Conversation Master',
    totalPoints: 100,
    tasks: [
      {
        id: 'd4t1',
        text: 'Run your first simulation with the default persona',
        points: 20,
      },
      {
        id: 'd4t2',
        text: 'Complete 3 more simulations with different personas',
        points: 40,
      },
      {
        id: 'd4t3',
        text: 'Identify and update any weak points in your funnel',
        points: 40,
      },
    ],
  },
  {
    day: 5,
    title: 'Set Up Your First Reminder',
    description: 'Configure your follow-up messages and no-show prevention scripts so every booked lead gets a reminder.',
    badge: '⏰',
    badgeName: 'Reminder King',
    totalPoints: 100,
    tasks: [
      {
        id: 'd5t1',
        text: 'Read and bookmark 2 No-Show Prevention playbooks',
        points: 30,
      },
      {
        id: 'd5t2',
        text: 'Customize your day-before reminder text in settings',
        points: 35,
      },
      {
        id: 'd5t3',
        text: 'Apply the Double Confirmation playbook to your booking flow',
        points: 35,
      },
    ],
  },
  {
    day: 6,
    title: 'Review Dashboard & Optimize',
    description: 'Check your metrics dashboard, run the ROI calculator, and make one meaningful optimization to your funnel.',
    badge: '📊',
    badgeName: 'Data-Driven',
    totalPoints: 100,
    tasks: [
      {
        id: 'd6t1',
        text: 'Visit your Dashboard and review the funnel score',
        points: 25,
      },
      {
        id: 'd6t2',
        text: 'Use the ROI calculator with your average membership value',
        points: 35,
      },
      {
        id: 'd6t3',
        text: 'Make one optimization based on your simulation data',
        points: 40,
      },
    ],
  },
  {
    day: 7,
    title: 'Go Live & Get Your First Lead',
    description: "Today you go live. Share your funnel link, set up your first real lead capture, and let your after-hours system do the work.",
    badge: '🚀',
    badgeName: 'Launch Captain',
    totalPoints: 100,
    tasks: [
      {
        id: 'd7t1',
        text: 'Set your funnel to "Active" status',
        points: 20,
      },
      {
        id: 'd7t2',
        text: 'Share your funnel link in at least 2 places',
        points: 40,
      },
      {
        id: 'd7t3',
        text: 'Log your first real lead (or share the link with a test prospect)',
        points: 40,
      },
    ],
  },
];

export function getTotalPossiblePoints(): number {
  return CHALLENGE_MILESTONES.reduce((sum, m) => sum + m.totalPoints, 0);
}

export function getDayProgress(day: number, completedTasks: string[]): number {
  const milestone = CHALLENGE_MILESTONES.find(m => m.day === day);
  if (!milestone) return 0;
  const earned = milestone.tasks
    .filter(t => completedTasks.includes(t.id))
    .reduce((sum, t) => sum + t.points, 0);
  return Math.round((earned / milestone.totalPoints) * 100);
}

export function isDayComplete(day: number, completedTasks: string[]): boolean {
  const milestone = CHALLENGE_MILESTONES.find(m => m.day === day);
  if (!milestone) return false;
  return milestone.tasks.every(t => completedTasks.includes(t.id));
}

export function isDayUnlocked(day: number, completedTasks: string[]): boolean {
  if (day === 1) return true;
  return isDayComplete(day - 1, completedTasks);
}

export function getEarnedBadges(completedTasks: string[]): ChallengeMilestone[] {
  return CHALLENGE_MILESTONES.filter(m => isDayComplete(m.day, completedTasks));
}

export function calculateTotalPoints(completedTasks: string[]): number {
  return CHALLENGE_MILESTONES.reduce((total, milestone) => {
    const earned = milestone.tasks
      .filter(t => completedTasks.includes(t.id))
      .reduce((sum, t) => sum + t.points, 0);
    return total + earned;
  }, 0);
}
