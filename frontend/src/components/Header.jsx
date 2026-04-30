import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function Header({ currentWeek, onPrevWeek, onNextWeek, onResetWeek }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="sticky top-0 z-50 w-full px-4 py-3"
    >
      <div
        className="mx-auto max-w-screen-xl flex items-center justify-between gap-4 px-6 py-3 rounded-2xl bg-white/5 backdrop-blur-[20px] border border-white/10 shadow-2xl"
      >
        <div className="flex items-center gap-3 min-w-0">
          <motion.div
            whileHover={{ scale: 1.08, rotate: -6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#FCA311]/15 border border-[#FCA311]/30 shrink-0"
          >
            <Icons.Dumbbell className="w-4 h-4 text-[#FCA311]" />
          </motion.div>
          <span className="font-jakarta text-xl font-bold tracking-tight text-white truncate">
            Weekly<span className="text-[#FCA311]">Workout</span>
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <motion.button
            onClick={onPrevWeek}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            aria-label="Previous week"
            className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#FCA311]/40 text-white/60 hover:text-[#FCA311] transition-colors duration-200"
          >
            <Icons.ChevronLeft className="w-4 h-4" />
          </motion.button>

          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 min-w-[120px] justify-center">
            <Icons.CalendarDays className="w-4 h-4 text-[#FCA311]/80 shrink-0" />
            <span className="font-jakarta text-sm font-semibold text-white/90 whitespace-nowrap">
              Week {currentWeek}
            </span>
          </div>

          <motion.button
            onClick={onNextWeek}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            aria-label="Next week"
            className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#FCA311]/40 text-white/60 hover:text-[#FCA311] transition-colors duration-200"
          >
            <Icons.ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>

        <div className="flex items-center shrink-0">
          <motion.button
            onClick={onResetWeek}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            aria-label="Reset current week"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#FCA311]/10 hover:bg-[#FCA311]/20 border border-[#FCA311]/25 hover:border-[#FCA311]/50 text-[#FCA311] text-sm font-semibold font-jakarta transition-all duration-200 shadow-sm hover:shadow-[0_0_16px_rgba(252,163,17,0.25)]"
          >
            <Icons.RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset Week</span>
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}
