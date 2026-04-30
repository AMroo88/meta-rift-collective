import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import TabNav from '../components/TabNav';
import WorkoutDayPanel from '../components/WorkoutDayPanel';
import ExerciseCard from '../components/ExerciseCard';
import CardioActivityCard from '../components/CardioActivityCard';
import DashboardSection from '../components/DashboardSection';
import Footer from '../components/Footer';

const LS_KEY = 'wwp_state_v2';

const INITIAL_EXERCISES = {
  CORE: [
    { id: 'core_1', name: 'Plank Hold', sets: 3, reps: '60s', tip: 'Keep hips level and breathe steadily through the hold.' },
    { id: 'core_2', name: 'Dead Bug', sets: 3, reps: '10 each side', tip: 'Press lower back into the floor before extending limbs.' },
    { id: 'core_3', name: 'Hollow Body Hold', sets: 3, reps: '30s', tip: 'Squeeze your abs and point your toes to maximize tension.' },
    { id: 'core_4', name: 'Russian Twist', sets: 3, reps: '20 reps', tip: 'Rotate from the torso, not just the arms.' },
    { id: 'core_5', name: 'Cable Crunch', sets: 4, reps: '15 reps', tip: 'Tuck your chin and round your spine, do not pull with neck.' },
  ],
  LOWER: [
    { id: 'lower_1', name: 'Back Squat', sets: 4, reps: '8 reps', tip: 'Keep chest tall and drive through the whole foot.' },
    { id: 'lower_2', name: 'Romanian Deadlift', sets: 3, reps: '10 reps', tip: 'Hinge at hips, keep the bar close to your legs.' },
    { id: 'lower_3', name: 'Bulgarian Split Squat', sets: 3, reps: '8 each', tip: 'Keep your front knee tracking over your second toe.' },
    { id: 'lower_4', name: 'Leg Press', sets: 3, reps: '12 reps', tip: 'Do not lock knees at the top of the movement.' },
    { id: 'lower_5', name: 'Seated Calf Raise', sets: 4, reps: '15 reps', tip: 'Pause at the top and get a full stretch at the bottom.' },
  ],
  UPPER: [
    { id: 'upper_1', name: 'Bench Press', sets: 4, reps: '6 reps', tip: 'Retract scapula and drive feet into the floor.' },
    { id: 'upper_2', name: 'Barbell Row', sets: 4, reps: '8 reps', tip: 'Pull the bar toward your lower chest, not your belly.' },
    { id: 'upper_3', name: 'Overhead Press', sets: 3, reps: '8 reps', tip: 'Brace your core hard before pressing overhead.' },
    { id: 'upper_4', name: 'Pull-Ups', sets: 3, reps: 'AMRAP', tip: 'Full dead-hang at the bottom, chin over bar at top.' },
    { id: 'upper_5', name: 'Lateral Raise', sets: 3, reps: '15 reps', tip: 'Lead with the elbows and stop at shoulder height.' },
  ],
};

const CARDIO_ACTIVITIES = [
  { id: 'cardio_1', name: 'Morning Run' },
  { id: 'cardio_2', name: 'Jump Rope' },
  { id: 'cardio_3', name: 'Cycle Ride' },
  { id: 'cardio_4', name: 'HIIT Sprint' },
  { id: 'cardio_5', name: 'Row Machine' },
];

const ACHIEVEMENTS_TEMPLATE = [
  { id: 'ach_1', label: 'First Session', threshold: 1, stat: 'workoutsDone' },
  { id: 'ach_2', label: '3-Day Streak', threshold: 3, stat: 'weekStreak' },
  { id: 'ach_3', label: 'Cardio King', threshold: 3, stat: 'cardioDone' },
  { id: 'ach_4', label: '2-Week Warrior', threshold: 2, stat: 'weeksTracked' },
  { id: 'ach_5', label: '5 Workouts', threshold: 5, stat: 'workoutsDone' },
  { id: 'ach_6', label: '10-Week Legend', threshold: 10, stat: 'weeksTracked' },
];

const TAB_TO_DAY_TYPE = {
  CORE: 'cardio',
  LOWER: 'strength',
  UPPER: 'hiit',
};

const TAB_TO_TAB_COLOR = {
  CORE: 'cardio',
  LOWER: 'strength',
  UPPER: 'flexibility',
};

function buildDefaultState() {
  const exerciseState = {};
  Object.keys(INITIAL_EXERCISES).forEach((tab) => {
    exerciseState[tab] = INITIAL_EXERCISES[tab].map((ex) => ({ ...ex, completed: false }));
  });
  const cardioState = CARDIO_ACTIVITIES.map((a) => ({ ...a, done: false }));
  return {
    currentWeek: 1,
    activeTab: 'CORE',
    exercises: exerciseState,
    sessionComplete: { CORE: false, LOWER: false, UPPER: false },
    cardio: cardioState,
    weeksTracked: 1,
    weekStreak: 0,
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return buildDefaultState();
    const parsed = JSON.parse(raw);
    return {
      ...buildDefaultState(),
      ...parsed,
    };
  } catch {
    return buildDefaultState();
  }
}

function saveState(state) {
  try {
    const { activeTab: _at, ...toSave } = state;
    localStorage.setItem(LS_KEY, JSON.stringify(toSave));
  } catch {
    /* noop */
  }
}

function computeStats(state) {
  const workoutsDone = Object.values(state.sessionComplete).filter(Boolean).length;
  const cardioDone = state.cardio.filter((a) => a.done).length;
  const weekStreak = state.weekStreak;
  const weeksTracked = state.weeksTracked;
  return { workoutsDone, cardioDone, weekStreak, weeksTracked };
}

function computeActivityStatusList(state) {
  const workoutActivities = ['CORE', 'LOWER', 'UPPER'].map((tab) => ({
    id: tab,
    name: tab.charAt(0) + tab.slice(1).toLowerCase() + ' Day',
    status: state.sessionComplete[tab] ? 'done' : 'pending',
  }));
  const cardioActivities = state.cardio.map((a) => ({
    id: a.id,
    name: a.name,
    status: a.done ? 'done' : 'pending',
  }));
  return [...workoutActivities, ...cardioActivities];
}

function computeAchievements(stats) {
  return ACHIEVEMENTS_TEMPLATE.map((ach) => ({
    ...ach,
    unlocked: (stats[ach.stat] ?? 0) >= ach.threshold,
  }));
}

const panelVariants = {
  initial: { opacity: 0, y: 28, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -16, scale: 0.98 },
};

const panelTransition = { duration: 0.42, ease: 'easeOut' };

export default function Home() {
  const [appState, setAppState] = useState(() => loadState());

  useEffect(() => {
    saveState(appState);
  }, [appState]);

  const setActiveTab = useCallback((tab) => {
    setAppState((prev) => ({ ...prev, activeTab: tab }));
  }, []);

  const handlePrevWeek = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      currentWeek: Math.max(1, prev.currentWeek - 1),
    }));
  }, []);

  const handleNextWeek = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      currentWeek: prev.currentWeek + 1,
      weeksTracked: Math.max(prev.weeksTracked, prev.currentWeek + 1),
    }));
  }, []);

  const handleResetWeek = useCallback(() => {
    const fresh = buildDefaultState();
    setAppState((prev) => ({
      ...fresh,
      currentWeek: prev.currentWeek,
      weeksTracked: prev.weeksTracked,
      weekStreak: prev.weekStreak,
      activeTab: prev.activeTab,
    }));
  }, []);

  const handleToggleExercise = useCallback((tab, exerciseId) => {
    setAppState((prev) => {
      const updated = prev.exercises[tab].map((ex) =>
        ex.id === exerciseId ? { ...ex, completed: !ex.completed } : ex
      );
      return {
        ...prev,
        exercises: { ...prev.exercises, [tab]: updated },
      };
    });
  }, []);

  const handleMarkSessionComplete = useCallback((tab) => {
    setAppState((prev) => {
      const allDone = prev.exercises[tab].map((ex) => ({ ...ex, completed: true }));
      const newSessionComplete = { ...prev.sessionComplete, [tab]: true };
      const completedCount = Object.values(newSessionComplete).filter(Boolean).length;
      const newStreak = completedCount >= 3 ? prev.weekStreak + 1 : prev.weekStreak;
      return {
        ...prev,
        exercises: { ...prev.exercises, [tab]: allDone },
        sessionComplete: newSessionComplete,
        weekStreak: newStreak,
      };
    });
  }, []);

  const handleToggleCardio = useCallback((activityId) => {
    setAppState((prev) => ({
      ...prev,
      cardio: prev.cardio.map((a) =>
        a.id === activityId ? { ...a, done: !a.done } : a
      ),
    }));
  }, []);

  const activeTab = appState.activeTab;
  const isWorkoutTab = activeTab === 'CORE' || activeTab === 'LOWER' || activeTab === 'UPPER';
  const isCardioTab = activeTab === 'CARDIO';
  const isDashTab = activeTab === 'DASH';

  const currentExercises = isWorkoutTab
    ? appState.exercises[activeTab].map((ex) => ({
        ...ex,
        onToggle: () => handleToggleExercise(activeTab, ex.id),
      }))
    : [];

  const completedCount = currentExercises.filter((e) => e.completed).length;
  const totalCount = currentExercises.length;
  const isComplete = isWorkoutTab ? appState.sessionComplete[activeTab] : false;

  const stats = computeStats(appState);
  const activityStatusList = computeActivityStatusList(appState);
  const achievements = computeAchievements(stats);

  const tabColor = TAB_TO_TAB_COLOR[activeTab] || 'strength';
  const dayType = TAB_TO_DAY_TYPE[activeTab] || 'strength';

  return (
    <div className="relative min-h-screen w-full bg-[#22223B] font-jakarta overflow-x-hidden">

      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute top-1/3 -right-32 w-[480px] h-[480px] rounded-full bg-amber-500/8 blur-[100px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-cyan-500/6 blur-[90px]" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{}}
        >
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header
          currentWeek={appState.currentWeek}
          onPrevWeek={handlePrevWeek}
          onNextWeek={handleNextWeek}
          onResetWeek={handleResetWeek}
        />

        <div className="sticky top-[72px] z-30">
          <TabNav activeTab={activeTab} onTabSelect={setActiveTab} />
        </div>

        <main
          className="flex-1 w-full max-w-[1100px] mx-auto px-4 md:px-6 pb-24 pt-4 md:pt-6 space-y-6"
          aria-live="polite"
        >
          <AnimatePresence mode="wait">
            {isWorkoutTab && (
              <motion.div
                key={activeTab}
                variants={panelVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={panelTransition}
                className="w-full"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <WorkoutDayPanel
                      dayType={dayType}
                      exercises={currentExercises}
                      completedCount={completedCount}
                      totalCount={totalCount}
                      isComplete={isComplete}
                      onMarkComplete={() => handleMarkSessionComplete(activeTab)}
                    />
                  </div>

                  <div className="flex flex-col gap-3">
                    <div className="rounded-[1.5rem] bg-white/[0.05] backdrop-blur-xl border border-white/10 shadow-2xl p-6">
                      <div className="flex items-center gap-2 mb-5">
                        <div className="w-7 h-7 rounded-xl bg-white/8 flex items-center justify-center">
                          <Icons.ClipboardList size={14} className="text-white/50" strokeWidth={1.8} />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/35 font-jakarta">
                          Exercises
                        </span>
                      </div>

                      <AnimatePresence initial={false}>
                        {appState.exercises[activeTab].map((exercise, idx) => (
                          <motion.div
                            key={exercise.id}
                            initial={{ opacity: 0, x: 12 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -12 }}
                            transition={{ duration: 0.32, delay: idx * 0.06, ease: 'easeOut' }}
                          >
                            <ExerciseCard
                              name={exercise.name}
                              setsReps={`${exercise.sets} × ${exercise.reps}`}
                              restTime="60s"
                              done={exercise.completed}
                              tip={exercise.tip}
                              onToggle={() => handleToggleExercise(activeTab, exercise.id)}
                              tabColor={tabColor}
                            />
                          </motion.div>
                        ))}
                      </AnimatePresence>

                      {appState.exercises[activeTab].length === 0 && (
                        <p className="text-sm text-white/25 font-jakarta text-center py-6">
                          No exercises for today.
                        </p>
                      )}
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.2, ease: 'easeOut' }}
                      className="rounded-[1.5rem] bg-white/[0.04] backdrop-blur-xl border border-white/8 p-5"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/30 font-jakarta">
                          Session Progress
                        </span>
                        <span className="text-xs font-semibold text-white/50 font-jakarta tabular-nums">
                          {completedCount} / {totalCount}
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/8 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-400"
                          initial={{ width: '0%' }}
                          animate={{
                            width: totalCount > 0
                              ? `${Math.round((completedCount / totalCount) * 100)}%`
                              : '0%',
                          }}
                          transition={{ duration: 0.7, ease: 'easeOut' }}
                        />
                      </div>
                      <div className="flex items-center gap-2 mt-4">
                        <div className={`w-2 h-2 rounded-full ${
                          isComplete
                            ? 'bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.5)]'
                            : completedCount > 0
                            ? 'bg-amber-400 shadow-[0_0_8px_2px_rgba(252,163,17,0.4)]'
                            : 'bg-white/20'
                        }`} />
                        <span className="text-xs font-jakarta text-white/40">
                          {isComplete
                            ? 'Session complete!'
                            : completedCount > 0
                            ? 'In progress…'
                            : 'Not started'}
                        </span>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )}

            {isCardioTab && (
              <motion.div
                key="CARDIO"
                variants={panelVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={panelTransition}
                className="w-full"
              >
                <div className="rounded-[1.5rem] bg-white/[0.06] backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden">
                  <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-rose-500 via-pink-400 to-rose-400 opacity-90 rounded-t-[1.5rem]" />

                  <div className="p-6 md:p-10">
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-400 flex items-center justify-center shadow-lg">
                          <Icons.Heart size={20} className="text-white" strokeWidth={2} />
                        </div>
                        <div>
                          <h2 className="text-xl font-semibold font-jakarta text-white/95 leading-tight">
                            Cardio Session
                          </h2>
                          <p className="text-xs font-jakarta text-white/40 mt-0.5 uppercase tracking-widest">
                            Today&apos;s Activities
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-bold font-jakarta text-white/90 tabular-nums">
                          {appState.cardio.filter((a) => a.done).length}
                        </span>
                        <span className="text-sm font-jakarta text-white/35"> / {appState.cardio.length}</span>
                        <p className="text-xs font-jakarta text-white/35 mt-1">completed</p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-jakarta font-medium text-white/50 uppercase tracking-widest">
                          Progress
                        </span>
                        <span className="text-xs font-jakarta font-semibold text-white/70">
                          {appState.cardio.length > 0
                            ? Math.round(
                                (appState.cardio.filter((a) => a.done).length /
                                  appState.cardio.length) *
                                  100
                              )
                            : 0}
                          %
                        </span>
                      </div>
                      <div className="relative h-2 bg-gray-800/80 rounded-xl overflow-hidden">
                        <motion.div
                          className="absolute inset-y-0 left-0 rounded-xl bg-gradient-to-r from-rose-500 to-pink-400"
                          initial={{ width: '0%' }}
                          animate={{
                            width:
                              appState.cardio.length > 0
                                ? `${
                                    Math.round(
                                      (appState.cardio.filter((a) => a.done).length /
                                        appState.cardio.length) *
                                        100
                                    )
                                  }%`
                                : '0%',
                          }}
                          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <AnimatePresence initial={false}>
                        {appState.cardio.map((activity, idx) => (
                          <motion.div
                            key={activity.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.3, delay: idx * 0.05, ease: 'easeOut' }}
                          >
                            <CardioActivityCard
                              activityName={activity.name}
                              done={activity.done}
                              onToggle={() => handleToggleCardio(activity.id)}
                            />
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>

                    <AnimatePresence>
                      {appState.cardio.every((a) => a.done) && appState.cardio.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9, y: 10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.4, ease: 'easeOut' }}
                          className="mt-6 w-full flex items-center justify-center gap-3 py-4 px-8 rounded-full bg-rose-500/20 border border-rose-400/30 backdrop-blur-sm"
                        >
                          <Icons.Trophy size={20} className="text-rose-300" strokeWidth={2} />
                          <span className="text-sm font-semibold font-jakarta text-rose-300 tracking-wide">
                            All Cardio Complete!
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            )}

            {isDashTab && (
              <motion.div
                key="DASH"
                variants={panelVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={panelTransition}
                className="w-full"
              >
                <DashboardSection
                  stats={stats}
                  activityStatusList={activityStatusList}
                  achievements={achievements}
                />
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6, ease: 'easeOut' }}
            className="rounded-[1.5rem] bg-white/[0.03] backdrop-blur-md border border-white/7 p-4 md:p-5"
          >
            <div className="flex flex-wrap items-center gap-3 md:gap-6 justify-between">
              <div className="flex items-center gap-2">
                <Icons.Info size={13} className="text-white/25 shrink-0" strokeWidth={1.8} />
                <span className="text-xs font-jakarta text-white/30">
                  All progress is saved locally in your browser.
                </span>
              </div>
              <div className="flex items-center gap-4">
                {['CORE', 'LOWER', 'UPPER'].map((tab) => {
                  const done = appState.sessionComplete[tab];
                  const label = tab.charAt(0) + tab.slice(1).toLowerCase();
                  return (
                    <div key={tab} className="flex items-center gap-1.5">
                      <div
                        className={`w-1.5 h-1.5 rounded-full ${
                          done
                            ? 'bg-emerald-400 shadow-[0_0_6px_1px_rgba(52,211,153,0.5)]'
                            : 'bg-white/15'
                        }`}
                      />
                      <span
                        className={`text-[11px] font-jakarta font-medium ${
                          done ? 'text-emerald-300/70' : 'text-white/25'
                        }`}
                      >
                        {label}
                      </span>
                    </div>
                  );
                })}
                <div className="flex items-center gap-1.5">
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      appState.cardio.every((a) => a.done) && appState.cardio.length > 0
                        ? 'bg-rose-400 shadow-[0_0_6px_1px_rgba(251,113,133,0.5)]'
                        : 'bg-white/15'
                    }`}
                  />
                  <span
                    className={`text-[11px] font-jakarta font-medium ${
                      appState.cardio.every((a) => a.done) && appState.cardio.length > 0
                        ? 'text-rose-300/70'
                        : 'text-white/25'
                    }`}
                  >
                    Cardio
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
