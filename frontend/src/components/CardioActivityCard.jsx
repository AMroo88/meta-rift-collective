import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const ACTIVITY_ICON_MAP = {
  run: 'Footprints',
  jog: 'Footprints',
  walk: 'PersonStanding',
  swim: 'Waves',
  cycle: 'Bike',
  bike: 'Bike',
  jump: 'ArrowUp',
  rope: 'Repeat',
  hiit: 'Zap',
  dance: 'Music',
  row: 'Anchor',
  elliptical: 'Activity',
  stair: 'TrendingUp',
  default: 'Activity',
};

function resolveIcon(activityName) {
  if (!activityName) return Icons.Activity;
  const lower = activityName.toLowerCase();
  const matchedKey = Object.keys(ACTIVITY_ICON_MAP).find((key) =>
    lower.includes(key)
  );
  const iconName = matchedKey
    ? ACTIVITY_ICON_MAP[matchedKey]
    : ACTIVITY_ICON_MAP.default;
  return Icons[iconName] || Icons.Activity;
}

function CardioActivityCard({ activityName, done, onToggle }) {
  const IconComponent = resolveIcon(activityName);

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-pressed={done}
      aria-label={`Toggle ${activityName} activity`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      whileHover={{
        scale: 1.03,
        boxShadow: done
          ? '0 0 24px 4px rgba(252, 163, 17, 0.35)'
          : '0 0 20px 2px rgba(255, 255, 255, 0.10)',
      }}
      whileTap={{ scale: 0.97 }}
      className={
        [
          'relative flex items-center gap-4 w-full rounded-2xl px-5 py-4 mb-2',
          'backdrop-blur-md border transition-all duration-300 cursor-pointer text-left',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent',
          done
            ? 'bg-amber-400/15 border-amber-400/60'
            : 'bg-white/5 border-white/10 hover:border-white/20',
        ].join(' ')
      }
    >
      <motion.div
        animate={{
          backgroundColor: done
            ? 'rgba(252, 163, 17, 0.20)'
            : 'rgba(255, 255, 255, 0.06)',
          borderColor: done
            ? 'rgba(252, 163, 17, 0.50)'
            : 'rgba(255, 255, 255, 0.12)',
        }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="flex items-center justify-center w-11 h-11 rounded-xl border shrink-0"
      >
        <motion.div
          animate={{ color: done ? '#FCA311' : 'rgba(255,255,255,0.55)' }}
          transition={{ duration: 0.25 }}
        >
          <IconComponent size={20} strokeWidth={2} />
        </motion.div>
      </motion.div>

      <div className="flex flex-col gap-1 flex-1 min-w-0">
        <span
          className={
            [
              'font-jakarta text-xl font-bold leading-tight truncate transition-colors duration-300',
              done ? 'text-amber-300' : 'text-white/90',
            ].join(' ')
          }
        >
          {activityName || 'Cardio Activity'}
        </span>

        <motion.span
          animate={{
            opacity: done ? 1 : 0,
            y: done ? 0 : -4,
          }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="inline-flex items-center gap-1.5 self-start bg-rose-500/90 text-white text-xs font-jakarta font-semibold px-2.5 py-0.5 rounded-full leading-none tracking-wide"
          aria-hidden={!done}
        >
          <Icons.CheckCircle2 size={11} strokeWidth={2.5} />
          Done
        </motion.span>

        {!done && (
          <span className="text-xs font-jakarta text-white/35 leading-none">
            Tap to mark complete
          </span>
        )}
      </div>

      <motion.div
        animate={{
          scale: done ? 1 : 0.85,
          opacity: done ? 1 : 0.3,
        }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="shrink-0"
      >
        <div
          className={
            [
              'w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300',
              done
                ? 'bg-amber-400 border-amber-400'
                : 'bg-transparent border-white/25',
            ].join(' ')
          }
        >
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: done ? 1 : 0,
              opacity: done ? 1 : 0,
            }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <Icons.Check size={13} strokeWidth={3} className="text-[#22223B]" />
          </motion.div>
        </div>
      </motion.div>

      {done && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{}}
          aria-hidden="true"
        />
      )}
    </motion.button>
  );
}

export default CardioActivityCard;
