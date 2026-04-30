import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

const pulseRing = {
  animate: {
    scale: [1, 1.18, 1],
    opacity: [0.6, 0.2, 0.6],
    transition: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
  }
};

function StatCard({ icon, label, value, accent, glow, suffix }) {
  const IconComp = Icons[icon] || Icons.HelpCircle;
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -4, transition: { duration: 0.22, ease: 'easeOut' } }}
      className="relative flex flex-col gap-3 rounded-2xl p-6 bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl overflow-hidden group"
    >
      {glow && (
        <span
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={undefined}
        />
      )}
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-1 ${accent ? 'bg-amber-400/15' : 'bg-white/8'}`}>
        <IconComp size={20} className={accent ? 'text-amber-400' : 'text-white/60'} strokeWidth={1.8} />
      </div>
      <div className="flex flex-col gap-0.5">
        <span className={`text-3xl font-bold tracking-tight font-jakarta ${accent ? 'text-amber-400' : 'text-white'}`}>
          {value}{suffix && <span className="text-base font-semibold ml-1 opacity-60">{suffix}</span>}
        </span>
        <span className="text-xs font-medium text-white/40 uppercase tracking-widest font-jakarta">{label}</span>
      </div>
    </motion.div>
  );
}

function StreakCard({ value, label }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -4, transition: { duration: 0.22, ease: 'easeOut' } }}
      className="relative flex flex-col gap-3 rounded-2xl p-6 bg-white/5 border border-cyan-400/20 backdrop-blur-md shadow-2xl overflow-hidden items-start"
    >
      <div className="relative flex items-center justify-center w-10 h-10">
        <motion.span
          variants={pulseRing}
          animate="animate"
          className="absolute inset-0 rounded-full border-2 border-cyan-400"
        />
        <span className="w-7 h-7 rounded-full bg-cyan-400/20 flex items-center justify-center">
          <Icons.Zap size={15} className="text-cyan-300" strokeWidth={2} />
        </span>
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="text-3xl font-bold tracking-tight font-jakarta text-cyan-300">
          {value}<span className="text-base font-semibold ml-1 opacity-60">wks</span>
        </span>
        <span className="text-xs font-medium text-white/40 uppercase tracking-widest font-jakarta">{label}</span>
      </div>
    </motion.div>
  );
}

function WeeksTrackedBadge({ value, label }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -4, transition: { duration: 0.22, ease: 'easeOut' } }}
      className="relative flex flex-col gap-3 rounded-2xl p-6 bg-white/5 border border-white/8 backdrop-blur-md shadow-2xl overflow-hidden items-start"
    >
      <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/8">
        <Icons.CalendarDays size={20} className="text-white/50" strokeWidth={1.8} />
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="text-3xl font-bold tracking-tight font-jakarta text-white/80">
          {value}<span className="text-base font-semibold ml-1 opacity-40">wks</span>
        </span>
        <span className="text-xs font-medium text-white/40 uppercase tracking-widest font-jakarta">{label}</span>
      </div>
      <span className="absolute top-4 right-4 text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full bg-white/8 text-white/30 border border-white/10 font-jakarta">Total</span>
    </motion.div>
  );
}

function ActivityRow({ activity, index }) {
  const done = activity.status === 'done';
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.38, delay: index * 0.07, ease: 'easeOut' }}
      className="flex items-center gap-4 px-4 py-3.5 rounded-xl bg-white/4 border border-white/7 hover:bg-white/7 transition-colors duration-200 group cursor-default"
    >
      <span
        className={`flex-shrink-0 w-2 h-2 rounded-full ${done ? 'bg-amber-400 shadow-[0_0_8px_2px_rgba(252,163,17,0.45)]' : 'bg-white/20'}`}
      />
      <span className={`flex-1 text-sm font-semibold font-jakarta truncate ${done ? 'text-white/90' : 'text-white/45 line-through decoration-white/20'}`}>
        {activity.name}
      </span>
      <span
        className={`flex-shrink-0 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full font-jakarta ${
          done
            ? 'bg-amber-400/15 text-amber-400 border border-amber-400/25'
            : 'bg-white/6 text-white/30 border border-white/10'
        }`}
      >
        {done ? 'Done' : 'Pending'}
      </span>
      {done && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 340, damping: 18 }}
        >
          <Icons.CheckCircle2 size={16} className="text-amber-400 flex-shrink-0" strokeWidth={2} />
        </motion.span>
      )}
    </motion.div>
  );
}

const ACHIEVEMENT_ICONS = [
  'Trophy', 'Flame', 'Star', 'Target', 'Dumbbell', 'Award'
];

function AchievementCard({ achievement, index }) {
  const iconName = ACHIEVEMENT_ICONS[index % ACHIEVEMENT_ICONS.length];
  const IconComp = Icons[iconName] || Icons.Star;
  const unlocked = achievement.unlocked;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.42, delay: 0.08 + index * 0.07, ease: 'easeOut' }}
      whileHover={unlocked ? { y: -3, transition: { duration: 0.2, ease: 'easeOut' } } : {}}
      className={`relative flex flex-col items-center gap-2.5 rounded-2xl p-5 border backdrop-blur-md transition-colors duration-200 overflow-hidden ${
        unlocked
          ? 'bg-amber-400/10 border-amber-400/25 shadow-[0_0_18px_0px_rgba(252,163,17,0.12)]'
          : 'bg-white/3 border-white/8'
      }`}
    >
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${
        unlocked ? 'bg-amber-400/20' : 'bg-white/6'
      }`}>
        <IconComp size={22} className={unlocked ? 'text-amber-400' : 'text-white/20'} strokeWidth={1.7} />
      </div>
      <span className={`text-xs font-semibold text-center leading-tight font-jakarta ${
        unlocked ? 'text-white/85' : 'text-white/25'
      }`}>
        {achievement.label}
      </span>
      <AnimatePresence>
        {!unlocked && (
          <motion.div
            key="lock"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/30 backdrop-blur-[1px]"
          >
            <Icons.Lock size={18} className="text-white/20" strokeWidth={1.8} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/35 font-jakarta">{children}</span>
      <span className="flex-1 h-px bg-white/8" />
    </div>
  );
}

function DashboardSection({ stats, activityStatusList, achievements }) {
  const workoutsDone = stats?.workoutsDone ?? 4;
  const cardioDone = stats?.cardioDone ?? 3;
  const weekStreak = stats?.weekStreak ?? 6;
  const weeksTracked = stats?.weeksTracked ?? 14;

  const activities = activityStatusList ?? [];
  const achievementList = achievements ?? [];

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-[1100px] mx-auto px-4 md:px-6 py-8 md:py-10"
    >
      <motion.div
        variants={cardVariants}
        className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-6 md:p-10 space-y-8"
      >
        <div className="flex flex-col gap-1">
          <h2 className="text-xl md:text-2xl font-bold text-white font-jakarta tracking-tight">
            Weekly Overview
          </h2>
          <p className="text-sm text-white/35 font-jakarta">Your progress at a glance</p>
        </div>

        <div>
          <SectionLabel>This Week&apos;s Stats</SectionLabel>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
            <StatCard
              icon="Dumbbell"
              label="Workouts Done"
              value={workoutsDone}
              accent
              glow
            />
            <StatCard
              icon="Activity"
              label="Cardio Done"
              value={cardioDone}
              accent
            />
            <StreakCard value={weekStreak} label="Week Streak" />
            <WeeksTrackedBadge value={weeksTracked} label="Weeks Tracked" />
          </div>
        </div>

        <div>
          <SectionLabel>Activity Summary</SectionLabel>
          <div className="space-y-2">
            {activities.length === 0 && (
              <p className="text-sm text-white/25 font-jakarta py-4 text-center">No activities logged yet.</p>
            )}
            {activities.map((activity, i) => (
              <ActivityRow key={activity.id ?? i} activity={activity} index={i} />
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Achievements</SectionLabel>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-4">
            {achievementList.length === 0 && (
              <p className="col-span-3 md:col-span-6 text-sm text-white/25 font-jakarta py-4 text-center">No achievements defined.</p>
            )}
            {achievementList.map((achievement, i) => (
              <AchievementCard key={achievement.id ?? i} achievement={achievement} index={i} />
            ))}
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
}

export default DashboardSection;
