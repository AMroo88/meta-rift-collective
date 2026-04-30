import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const DAY_CONFIG = {
  strength: {
    gradient: 'from-orange-500 via-amber-500 to-yellow-400',
    glow: 'shadow-orange-500/30',
    ring: 'ring-orange-500/40',
    fill: 'bg-gradient-to-r from-orange-500 to-amber-400',
    button: 'from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 shadow-orange-500/40 hover:shadow-orange-400/60',
    icon: 'Dumbbell',
    label: 'Strength Training',
  },
  cardio: {
    gradient: 'from-sky-500 via-cyan-400 to-teal-400',
    glow: 'shadow-cyan-500/30',
    ring: 'ring-cyan-500/40',
    fill: 'bg-gradient-to-r from-sky-500 to-cyan-400',
    button: 'from-sky-500 to-cyan-400 hover:from-sky-400 hover:to-cyan-300 shadow-cyan-500/40 hover:shadow-cyan-400/60',
    icon: 'Activity',
    label: 'Cardio Session',
  },
  flexibility: {
    gradient: 'from-violet-500 via-purple-400 to-fuchsia-400',
    glow: 'shadow-violet-500/30',
    ring: 'ring-violet-500/40',
    fill: 'bg-gradient-to-r from-violet-500 to-fuchsia-400',
    button: 'from-violet-500 to-fuchsia-500 hover:from-violet-400 hover:to-fuchsia-400 shadow-violet-500/40 hover:shadow-violet-400/60',
    icon: 'Leaf',
    label: 'Flexibility & Mobility',
  },
  hiit: {
    gradient: 'from-rose-500 via-pink-500 to-red-400',
    glow: 'shadow-rose-500/30',
    ring: 'ring-rose-500/40',
    fill: 'bg-gradient-to-r from-rose-500 to-pink-400',
    button: 'from-rose-500 to-pink-500 hover:from-rose-400 hover:to-pink-400 shadow-rose-500/40 hover:shadow-pink-400/60',
    icon: 'Zap',
    label: 'HIIT Blast',
  },
  rest: {
    gradient: 'from-slate-500 via-slate-400 to-gray-400',
    glow: 'shadow-slate-500/20',
    ring: 'ring-slate-500/30',
    fill: 'bg-gradient-to-r from-slate-500 to-slate-400',
    button: 'from-slate-500 to-slate-400 hover:from-slate-400 hover:to-slate-300 shadow-slate-500/30 hover:shadow-slate-400/50',
    icon: 'Moon',
    label: 'Active Recovery',
  },
};

const DEFAULT_CONFIG = DAY_CONFIG.strength;

function ExerciseCard({ exercise, config }) {
  const CheckIcon = Icons?.['CheckCircle2'] || Icons?.['Check'] || Icons?.HelpCircle;
  const CircleIcon = Icons?.['Circle'] || Icons?.HelpCircle;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      onClick={exercise.onToggle}
      className={[
        'group relative flex items-center gap-4 p-4 rounded-2xl cursor-pointer select-none',
        'bg-white/5 border border-white/10 backdrop-blur-sm',
        'transition-all duration-300',
        exercise.completed
          ? 'bg-white/10 border-white/20'
          : 'hover:bg-white/8 hover:border-white/15',
        `ring-1 ring-transparent hover:${config.ring}`,
      ].join(' ')}
    >
      <div className="shrink-0">
        {exercise.completed ? (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          >
            <CheckIcon className="w-6 h-6 text-emerald-400" strokeWidth={2} />
          </motion.div>
        ) : (
          <CircleIcon className="w-6 h-6 text-white/25 group-hover:text-white/50 transition-colors duration-200" strokeWidth={1.5} />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p
          className={[
            'text-sm font-semibold font-jakarta leading-snug truncate transition-colors duration-200',
            exercise.completed ? 'text-white/45 line-through' : 'text-white/90',
          ].join(' ')}
        >
          {exercise.name}
        </p>
        <p className="text-xs font-jakarta text-white/40 mt-0.5">
          {exercise.sets} sets &middot; {exercise.reps}
        </p>
      </div>

      {exercise.duration && (
        <div className="shrink-0 flex items-center gap-1 text-white/35">
          <TimerIcon className="w-3.5 h-3.5" />
          <span className="text-xs font-jakarta">{exercise.duration}</span>
        </div>
      )}
    </motion.div>
  );
}

function TimerIcon({ className }) {
  const Icon = Icons?.['Timer'] || Icons?.['Clock'] || Icons?.HelpCircle;
  return <Icon className={className} strokeWidth={1.5} />;
}

export default function WorkoutDayPanel({
  dayType = 'strength',
  exercises = [],
  completedCount = 0,
  totalCount = 0,
  isComplete = false,
  onMarkComplete,
}) {
  const config = DAY_CONFIG[dayType] || DEFAULT_CONFIG;
  const DayIcon = Icons?.[config.icon] || Icons?.HelpCircle;
  const CheckAllIcon = Icons?.['CheckCheck'] || Icons?.['Check'] || Icons?.HelpCircle;
  const TrophyIcon = Icons?.['Trophy'] || Icons?.['Star'] || Icons?.HelpCircle;

  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const containerVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut', staggerChildren: 0.07, delayChildren: 0.15 },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  };

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={[
        'relative min-h-64 rounded-[1.5rem] overflow-hidden',
        'bg-white/[0.06] backdrop-blur-xl',
        'border border-white/10',
        'shadow-2xl',
        config.glow,
        isComplete ? 'ring-2 ring-emerald-400/30' : '',
      ].join(' ')}
    >
      <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${config.gradient} opacity-90`} />

      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none" />

      <div className="relative z-10 p-6 md:p-8 flex flex-col gap-6">

        <motion.div variants={childVariants} className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={[
                'w-11 h-11 rounded-2xl flex items-center justify-center shrink-0',
                `bg-gradient-to-br ${config.gradient} shadow-lg`,
              ].join(' ')}
            >
              <DayIcon className="w-5 h-5 text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 className="text-xl font-semibold font-jakarta text-white/95 leading-tight">
                {config.label}
              </h2>
              <p className="text-xs font-jakarta text-white/40 mt-0.5 uppercase tracking-widest">
                Today&apos;s Session
              </p>
            </div>
          </div>

          <div className="shrink-0 text-right">
            <span className="text-2xl font-bold font-jakarta text-white/90 tabular-nums leading-none">
              {completedCount}
            </span>
            <span className="text-sm font-jakarta text-white/35 leading-none"> / {totalCount}</span>
            <p className="text-xs font-jakarta text-white/35 mt-1">exercises</p>
          </div>
        </motion.div>

        <motion.div variants={childVariants} className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-jakarta font-medium text-white/50 uppercase tracking-widest">Progress</span>
            <span className="text-xs font-jakarta font-semibold text-white/70">{progressPercent}%</span>
          </div>
          <div className="relative h-2 bg-gray-800/80 rounded-xl overflow-hidden">
            <motion.div
              className={`absolute inset-y-0 left-0 rounded-xl ${config.fill}`}
              initial={{ width: '0%' }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
            />
          </div>
        </motion.div>

        {exercises.length > 0 ? (
          <motion.div variants={childVariants} className="grid gap-3">
            {exercises.map((exercise, index) => (
              <motion.div
                key={exercise.id || index}
                variants={childVariants}
              >
                <ExerciseCard exercise={exercise} config={config} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            variants={childVariants}
            className="flex flex-col items-center justify-center py-10 gap-3 text-center"
          >
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
              <DayIcon className="w-6 h-6 text-white/25" strokeWidth={1.5} />
            </div>
            <p className="text-sm font-jakarta text-white/35">No exercises scheduled</p>
          </motion.div>
        )}

        <motion.div variants={childVariants} className="pt-2">
          {isComplete ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="w-full flex items-center justify-center gap-3 py-4 px-8 rounded-full bg-emerald-500/20 border border-emerald-400/30 backdrop-blur-sm"
            >
              <TrophyIcon className="w-5 h-5 text-emerald-400" strokeWidth={2} />
              <span className="text-sm font-semibold font-jakarta text-emerald-300 tracking-wide">
                Session Complete
              </span>
            </motion.div>
          ) : (
            <motion.button
              onClick={onMarkComplete}
              disabled={totalCount === 0}
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className={[
                'w-full flex items-center justify-center gap-3',
                'py-4 px-8 rounded-full',
                'bg-gradient-to-r',
                config.button,
                'text-white text-sm font-semibold font-jakarta tracking-wide',
                'shadow-lg transition-shadow duration-300',
                'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:y-0',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50',
              ].join(' ')}
              aria-label="Mark workout day as complete"
            >
              <CheckAllIcon className="w-5 h-5" strokeWidth={2.5} />
              Mark Session Complete
            </motion.button>
          )}
        </motion.div>

      </div>
    </motion.section>
  );
}