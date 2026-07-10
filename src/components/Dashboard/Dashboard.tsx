import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Flame, ListTodo } from 'lucide-react';
import type { Task } from '../../types';
import { computeStats } from '../../utils';
import { ProgressRing } from '../UI/ProgressRing';
import { ProgressBar } from '../UI/ProgressBar';
import { StatCard } from '../UI/StatCard';

const dayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export function Dashboard({ tasks }: { tasks: Task[] }) {
  const stats = computeStats(tasks);

  return (
    <section className="space-y-5" aria-label="Dashboard">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard icon={<ListTodo size={22} />} label="Total Tasks" value={stats.total} accent="#F29AA3" delay={0} />
        <StatCard icon={<CheckCircle2 size={22} />} label="Completed" value={stats.completed} accent="#BFD8C1" delay={0.05} />
        <StatCard icon={<Clock size={22} />} label="Active" value={stats.active} accent="#D9C8F2" delay={0.1} />
        <StatCard icon={<Flame size={22} />} label="Overdue" value={stats.overdue} accent="#FFD6C8" delay={0.15} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Progress ring */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="glass flex flex-col items-center justify-center rounded-4xl p-6"
        >
          <ProgressRing value={stats.completionPct} label="Completion" sublabel="Overall progress" />
          <div className="mt-4 grid w-full grid-cols-2 gap-3 text-center">
            <div className="rounded-2xl bg-sakura-matcha/20 p-2.5">
              <p className="text-xs text-sakura-muted dark:text-night-text/50">Today</p>
              <p className="font-heading text-lg font-bold text-emerald-600">{stats.todayCompleted}/{stats.dailyGoal}</p>
            </div>
            <div className="rounded-2xl bg-sakura-peach/30 p-2.5">
              <p className="text-xs text-sakura-muted dark:text-night-text/50">Daily Goal</p>
              <p className="font-heading text-lg font-bold text-orange-600">{stats.dailyPct}%</p>
            </div>
          </div>
        </motion.div>

        {/* Weekly chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="glass rounded-4xl p-6 lg:col-span-2"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-heading text-base font-semibold">Weekly Productivity</h3>
            <span className="text-xs text-sakura-muted dark:text-night-text/50">
              {stats.weekly.reduce((a, b) => a + b, 0)} tasks this week
            </span>
          </div>
          <div className="flex h-40 items-end justify-between gap-2">
            {stats.weekly.map((val, i) => {
              const max = Math.max(...stats.weekly, 1);
              const h = (val / max) * 100;
              return (
                <div key={i} className="flex flex-1 flex-col items-center gap-2">
                  <div className="flex w-full flex-1 items-end">
                    <motion.div
                      className="w-full rounded-t-xl bg-gradient-to-t from-sakura-blossom to-sakura-rose"
                      initial={{ height: 0 }}
                      animate={{ height: `${Math.max(h, 4)}%` }}
                      transition={{ duration: 0.6, delay: 0.2 + i * 0.05, ease: 'easeOut' }}
                    />
                  </div>
                  <span className="text-[11px] text-sakura-muted dark:text-night-text/50">{dayLabels[i]}</span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Monthly + daily goal bar */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="glass rounded-4xl p-6"
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-heading text-base font-semibold">Monthly Productivity</h3>
          <span className="text-xs text-sakura-muted dark:text-night-text/50">
            {stats.monthly.reduce((a, b) => a + b, 0)} tasks in 30 days
          </span>
        </div>
        <div className="flex h-20 items-end gap-1">
          {stats.monthly.map((val, i) => {
            const max = Math.max(...stats.monthly, 1);
            const h = (val / max) * 100;
            return (
              <motion.div
                key={i}
                className="flex-1 rounded-t-md bg-gradient-to-t from-sakura-matcha/60 to-sakura-matcha"
                initial={{ height: 0 }}
                animate={{ height: `${Math.max(h, 3)}%` }}
                transition={{ duration: 0.5, delay: i * 0.015, ease: 'easeOut' }}
              />
            );
          })}
        </div>
        <div className="mt-5 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-sakura-muted dark:text-night-text/60">Daily goal progress</span>
            <span className="font-medium text-sakura-ink dark:text-night-text">{stats.todayCompleted} / {stats.dailyGoal}</span>
          </div>
          <ProgressBar value={stats.dailyPct} />
        </div>
      </motion.div>
    </section>
  );
}
