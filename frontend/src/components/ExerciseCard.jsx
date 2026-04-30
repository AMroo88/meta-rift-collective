import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const glowMap = {
  strength: 'shadow-[0_0_18px_2px_rgba(59,130,246,0.45)]',
  cardio: 'shadow-[0_0_18px_2px_rgba(34,197,94,0.45)]',
  flexibility: 'shadow-[0_0_18px_2px_rgba(252,163,17,0.45)]',
};

const ringMap = {
  strength: 'ring-blue-400',
  cardio: 'ring-emerald-400',
  flexibility: 'ring-amber-400',
};

const checkBgMap = {
  strength: 'bg-blue-500',
  cardio: 'bg-emerald-500',
  flexibility: 'bg-amber-500',
};

const dotMap = {
  strength: 'bg-blue-400',
  cardio: 'bg-emerald-400',
  flexibility: 'bg-amber-400',
};

export default function ExerciseCard({ name, setsReps, restTime, done, tip, onToggle, tabColor }) {
  const [expanded, setExpanded] = useState(false);

  const type = tabColor || 'strength';
  const glowClass = done ? glowMap[type] || glowMap.strength : '';
  const ringClass = ringMap[type] || ringMap.strength;
  const checkBg = checkBgMap[type] || checkBgMap.strength;
  const dotColor = dotMap[type] || dotMap.strength;

  const ChevronDown = Icons.ChevronDown;
  const Check = Icons.Check;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={[
        'relative flex flex-col p-5 mb-3 rounded-2xl',
        'bg-white/8 backdrop-blur-xl border border-white/12',
        'transition-all duration-500',
        done ? glowClass : 'shadow-lg',
      ].join(' ')}
    >
      <div className="flex items-start gap-4">
        <button
          type="button"
          aria-label={done ? 'Mark exercise as not done' : 'Mark exercise as done'}
          onClick={onToggle}
          className={[
            'mt-0.5 flex-shrink-0 w-6 h-6 rounded-full ring-2 transition-all duration-300 flex items-center justify-center',
            ringClass,
            done ? checkBg : 'bg-transparent',
            'focus:outline-none focus-visible:ring-offset-2',
          ].join(' ')}
        >
          <AnimatePresence mode="wait">
            {done && (
              <motion.span
                key="check"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="flex items-center justify-center"
              >
                <Check size={13} strokeWidth={3} className="text-white" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        <div className="flex flex-1 flex-col gap-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <span
              className={[
                'font-jakarta text-[15px] font-semibold leading-snug tracking-tight transition-colors duration-300',
                done ? 'text-white/45 line-through' : 'text-white/90',
              ].join(' ')}
            >
              {name}
            </span>

            <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-gray-900/70 border border-white/10 text-[11px] font-jakarta font-medium text-white/80 tracking-wide">
                {setsReps}
              </span>
              {restTime && (
                <span className="text-[10px] font-jakarta uppercase tracking-widest text-white/35 leading-none">
                  Rest {restTime}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5 mt-0.5">
            <span className={`w-1.5 h-1.5 rounded-full ${dotColor} opacity-70`} />
            <span className="text-[11px] font-jakarta text-white/35 capitalize tracking-wide">{type}</span>
          </div>
        </div>
      </div>

      {tip && (
        <div className="mt-3 pl-10">
          <button
            type="button"
            aria-expanded={expanded}
            aria-label={expanded ? 'Hide tip' : 'Show tip'}
            onClick={() => setExpanded(prev => !prev)}
            className="flex items-center gap-1 text-white/40 hover:text-white/70 transition-colors duration-200 focus:outline-none"
          >
            <span className="text-[11px] font-jakarta uppercase tracking-widest">Tip</span>
            <motion.span
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="flex items-center"
            >
              <ChevronDown size={13} strokeWidth={2} />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                key="tip-drawer"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="mt-2 px-3 py-2.5 rounded-xl bg-white/5 border border-white/8">
                  <p className="font-jakarta text-[12.5px] italic text-white/55 leading-relaxed max-w-prose">
                    {tip}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
}
