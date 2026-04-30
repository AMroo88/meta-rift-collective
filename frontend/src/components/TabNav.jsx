import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const TAB_CONFIG = [
  {
    key: 'CORE',
    label: 'Core',
    icon: 'CircleDot',
    color: 'blue',
    activeGradient: 'from-blue-500 to-blue-600',
    activeShadow: 'shadow-blue-500/40',
    hoverBorder: 'hover:border-blue-400/60',
    hoverGlow: 'hover:shadow-blue-500/20',
    textActive: 'text-white',
    bgActive: 'bg-gradient-to-r from-blue-500 to-blue-600',
  },
  {
    key: 'LOWER',
    label: 'Lower',
    icon: 'ArrowDown',
    color: 'green',
    activeGradient: 'from-emerald-500 to-emerald-600',
    activeShadow: 'shadow-emerald-500/40',
    hoverBorder: 'hover:border-emerald-400/60',
    hoverGlow: 'hover:shadow-emerald-500/20',
    textActive: 'text-white',
    bgActive: 'bg-gradient-to-r from-emerald-500 to-emerald-600',
  },
  {
    key: 'UPPER',
    label: 'Upper',
    icon: 'ArrowUp',
    color: 'amber',
    activeGradient: 'from-amber-500 to-amber-600',
    activeShadow: 'shadow-amber-500/40',
    hoverBorder: 'hover:border-amber-400/60',
    hoverGlow: 'hover:shadow-amber-500/20',
    textActive: 'text-white',
    bgActive: 'bg-gradient-to-r from-amber-500 to-amber-600',
  },
  {
    key: 'CARDIO',
    label: 'Cardio',
    icon: 'Heart',
    color: 'rose',
    activeGradient: 'from-rose-500 to-rose-600',
    activeShadow: 'shadow-rose-500/40',
    hoverBorder: 'hover:border-rose-400/60',
    hoverGlow: 'hover:shadow-rose-500/20',
    textActive: 'text-white',
    bgActive: 'bg-gradient-to-r from-rose-500 to-rose-600',
  },
  {
    key: 'DASH',
    label: 'Dash',
    icon: 'LayoutDashboard',
    color: 'cyan',
    activeGradient: 'from-cyan-500 to-cyan-600',
    activeShadow: 'shadow-cyan-500/40',
    hoverBorder: 'hover:border-cyan-400/60',
    hoverGlow: 'hover:shadow-cyan-500/20',
    textActive: 'text-white',
    bgActive: 'bg-gradient-to-r from-cyan-500 to-cyan-600',
  },
];

function TabNav({ activeTab, onTabSelect }) {
  return (
    <nav
      aria-label="Workout section navigation"
      className="sticky top-0 z-40 w-full px-4 py-3 md:px-6 md:py-4"
    >
      <div
        className="mx-auto max-w-[1100px] rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl px-3 py-2.5"
      >
        <div className="flex items-center gap-2" role="tablist">
          {TAB_CONFIG.map((tab) => {
            const isActive = activeTab === tab.key;
            const IconComponent = Icons[tab.icon] || Icons.HelpCircle;

            return (
              <motion.button
                key={tab.key}
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${tab.key}`}
                onClick={() => onTabSelect(tab.key)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className={[
                  'relative flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 md:px-4 md:py-3',
                  'border font-jakarta font-bold text-base md:text-[1.05rem] leading-none',
                  'transition-all duration-200 ease-out cursor-pointer select-none outline-none',
                  'focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-1 focus-visible:ring-offset-transparent',
                  isActive
                    ? `${tab.bgActive} border-transparent ${tab.activeShadow} shadow-lg text-white`
                    : `bg-white/5 border-white/10 text-white/50 ${tab.hoverBorder} ${tab.hoverGlow} hover:bg-white/10 hover:text-white/80 hover:shadow-md`,
                ].join(' ')}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-tab-bg"
                    className={`absolute inset-0 rounded-xl ${tab.bgActive} -z-10`}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                  />
                )}
                <IconComponent
                  size={16}
                  strokeWidth={isActive ? 2.5 : 2}
                  className="shrink-0 hidden sm:block"
                  aria-hidden="true"
                />
                <span className="tracking-wide">{tab.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

export default TabNav;
