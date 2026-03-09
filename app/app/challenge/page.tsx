'use client';

import { useState, useEffect } from 'react';
import {
  CHALLENGE_MILESTONES,
  isDayComplete,
  isDayUnlocked,
  getDayProgress,
  getEarnedBadges,
  calculateTotalPoints,
  getTotalPossiblePoints,
} from '@/lib/challengeData';
import { getChallengeProgress, saveChallengeProgress } from '@/lib/localStore';
import { useToast } from '@/components/ToastProvider';

export default function ChallengePage() {
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [expandedDay, setExpandedDay] = useState<number | null>(1);
  const { addToast } = useToast();

  useEffect(() => {
    const progress = getChallengeProgress();
    setCompletedTasks(progress.completedTasks);
  }, []);

  function toggleTask(taskId: string, day: number) {
    if (!isDayUnlocked(day, completedTasks)) {
      addToast('Complete the previous day first!', 'warning');
      return;
    }

    const isCompleting = !completedTasks.includes(taskId);
    const newTasks = isCompleting
      ? [...completedTasks, taskId]
      : completedTasks.filter(t => t !== taskId);

    setCompletedTasks(newTasks);
    const totalPoints = calculateTotalPoints(newTasks);
    saveChallengeProgress({ completedTasks: newTasks, totalPoints });

    if (isCompleting) {
      const milestone = CHALLENGE_MILESTONES.find(m => m.day === day);
      const wasComplete = isDayComplete(day, completedTasks);
      const nowComplete = isDayComplete(day, newTasks);
      if (!wasComplete && nowComplete && milestone) {
        addToast(`🎉 Day ${day} complete! You earned the ${milestone.badge} ${milestone.badgeName} badge!`, 'success');
      } else {
        addToast('Task completed! ✓', 'success');
      }
    }
  }

  const totalPoints = calculateTotalPoints(completedTasks);
  const maxPoints = getTotalPossiblePoints();
  const overallProgress = Math.round((totalPoints / maxPoints) * 100);
  const earnedBadges = getEarnedBadges(completedTasks);
  const completedDays = CHALLENGE_MILESTONES.filter(m => isDayComplete(m.day, completedTasks)).length;

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-100 mb-1">7-Day Launch Challenge</h1>
        <p className="text-slate-400 text-sm">Build and launch your first funnel in 7 days. Complete daily tasks to earn badges.</p>
      </div>

      {/* Overall progress */}
      <div className="gym-card p-5 mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-slate-300">Overall Progress</span>
          <span className="font-black text-slate-100">{totalPoints} / {maxPoints} pts</span>
        </div>
        <div className="w-full bg-gymBg rounded-full h-3 border border-gymBorder overflow-hidden mb-4">
          <div
            className="h-full bg-gym-gradient rounded-full progress-fill"
            style={{ width: `${overallProgress}%` }}
          />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-400">{completedDays}/7 days complete</span>
          <span className="text-sm font-bold gradient-text">{overallProgress}%</span>
        </div>
      </div>

      {/* Earned badges */}
      {earnedBadges.length > 0 && (
        <div className="gym-card p-4 mb-6">
          <h3 className="text-sm font-bold text-slate-300 mb-3">Earned Badges</h3>
          <div className="flex flex-wrap gap-3">
            {earnedBadges.map(m => (
              <div key={m.day} className="flex items-center gap-2 bg-gymPurple-900/30 border border-gymPurple-800 rounded-lg px-3 py-2">
                <span className="text-2xl">{m.badge}</span>
                <div>
                  <div className="text-xs font-bold text-gymPurple-300">{m.badgeName}</div>
                  <div className="text-xs text-slate-500">Day {m.day}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Day cards */}
      <div className="space-y-4">
        {CHALLENGE_MILESTONES.map(milestone => {
          const unlocked = isDayUnlocked(milestone.day, completedTasks);
          const complete = isDayComplete(milestone.day, completedTasks);
          const dayProgress = getDayProgress(milestone.day, completedTasks);
          const isExpanded = expandedDay === milestone.day;

          return (
            <div
              key={milestone.day}
              className={`gym-card overflow-hidden transition-all ${!unlocked ? 'opacity-50' : ''}`}
            >
              <button
                onClick={() => setExpandedDay(isExpanded ? null : milestone.day)}
                disabled={!unlocked}
                className="w-full p-4 sm:p-5 flex items-center gap-4 text-left disabled:cursor-not-allowed"
              >
                {/* Day badge */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 ${
                  complete ? 'bg-gym-gradient' : unlocked ? 'bg-gymCard border border-gymBorder' : 'bg-gymCard/50'
                }`}>
                  {complete ? milestone.badge : unlocked ? <span className="text-lg font-black text-slate-300">{milestone.day}</span> : '🔒'}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-xs text-slate-500">Day {milestone.day}</span>
                    {complete && <span className="text-xs text-emerald-400 font-bold">✓ Complete</span>}
                  </div>
                  <h3 className={`font-bold text-sm sm:text-base ${unlocked ? 'text-slate-100' : 'text-slate-500'}`}>
                    {milestone.title}
                  </h3>
                  {!complete && unlocked && (
                    <div className="flex items-center gap-2 mt-1.5">
                      <div className="flex-1 bg-gymBg rounded-full h-1.5 overflow-hidden border border-gymBorder">
                        <div
                          className="h-full bg-gym-gradient rounded-full progress-fill"
                          style={{ width: `${dayProgress}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-500 flex-shrink-0">{dayProgress}%</span>
                    </div>
                  )}
                </div>

                <span className={`text-slate-400 transition-transform flex-shrink-0 ${isExpanded ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </button>

              {isExpanded && unlocked && (
                <div className="px-4 sm:px-5 pb-5 border-t border-gymBorder pt-4 animate-fade-in">
                  <p className="text-sm text-slate-400 mb-4">{milestone.description}</p>

                  <div className="space-y-3">
                    {milestone.tasks.map(task => {
                      const done = completedTasks.includes(task.id);
                      return (
                        <button
                          key={task.id}
                          onClick={() => toggleTask(task.id, milestone.day)}
                          className={`w-full flex items-center gap-3 p-3 rounded-lg border text-left transition-all ${
                            done
                              ? 'bg-emerald-900/20 border-emerald-800'
                              : 'bg-gymCard border-gymBorder hover:border-gymPurple-700'
                          }`}
                        >
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                            done ? 'bg-emerald-600 border-emerald-500' : 'border-gymBorder'
                          }`}>
                            {done && <span className="text-white text-xs">✓</span>}
                          </div>
                          <span className={`flex-1 text-sm ${done ? 'text-slate-400 line-through' : 'text-slate-200'}`}>
                            {task.text}
                          </span>
                          <span className={`text-xs font-bold flex-shrink-0 ${done ? 'text-emerald-500' : 'text-slate-500'}`}>
                            +{task.points}pts
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {complete && (
                    <div className="mt-4 p-3 bg-emerald-900/20 border border-emerald-800 rounded-lg text-center">
                      <span className="text-2xl">{milestone.badge}</span>
                      <p className="text-emerald-400 font-bold text-sm mt-1">
                        {milestone.badge} {milestone.badgeName} earned!
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
