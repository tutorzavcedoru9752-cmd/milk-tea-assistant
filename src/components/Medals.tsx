import { motion } from 'motion/react';
import { Share2, Lock, Leaf, Heart, Sun, Coffee, Footprints } from 'lucide-react';

export function Medals() {
  const completedStats = [
    { id: 1, name: '环保之星', icon: Leaf, color: 'text-primary', bg: 'bg-primary-fixed', shadow: 'shadow-[0_8px_15px_rgba(168,198,159,0.3)]' },
    { id: 2, name: '自律达人', icon: Heart, color: 'text-tertiary', bg: 'bg-tertiary-fixed', shadow: 'shadow-[0_8px_15px_rgba(229,175,194,0.3)]' },
    { id: 3, name: '早起鸟儿', icon: Sun, color: 'text-secondary', bg: 'bg-secondary-fixed', shadow: 'shadow-[0_8px_15px_rgba(197,199,197,0.3)]' },
    { id: 4, name: '品茗专家', icon: Coffee, color: 'text-white', bg: 'bg-primary-container', shadow: 'shadow-[0_8px_15px_rgba(168,198,159,0.3)]' },
    { id: 5, name: '万步之行', icon: Footprints, color: 'text-primary', bg: 'bg-primary-fixed', shadow: 'shadow-[0_8px_15px_rgba(168,198,159,0.3)]' },
  ];

  const lockedStats = [1, 2, 3];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="space-y-4 pb-6"
    >
      {/* Ongoing Challenges */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-xl font-bold text-on-surface">进行中挑战</h2>
          <span className="text-xs font-bold text-primary px-3 py-1.5 bg-primary-fixed rounded-full">2项活跃</span>
        </div>
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-surface-container-low rounded-2xl p-5 flex items-center gap-4 relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-24 h-24 bg-primary-container/10 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-110"></div>
            <div className="w-16 h-16 shrink-0 flex items-center justify-center bg-white rounded-full shadow-sm relative z-10">
              <Leaf className="w-8 h-8 text-primary-container fill-current" />
            </div>
            <div className="flex-1 space-y-2 relative z-10">
              <div className="flex justify-between items-end">
                <h3 className="font-bold text-on-primary-container">7日低卡达人</h3>
                <span className="text-xs font-bold text-primary">5/7天</span>
              </div>
              <div className="h-2 bg-white rounded-full overflow-hidden">
                <div className="h-full bg-primary-container w-[71%] rounded-full"></div>
              </div>
            </div>
          </div>
          
          <div className="bg-surface-container-low rounded-2xl p-5 flex items-center gap-4 relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-24 h-24 bg-tertiary-container/10 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-110"></div>
            <div className="w-16 h-16 shrink-0 flex items-center justify-center bg-white rounded-full shadow-sm relative z-10">
              <MedalStar className="w-8 h-8 text-tertiary-container fill-current" />
            </div>
            <div className="flex-1 space-y-2 relative z-10">
              <div className="flex justify-between items-end">
                <h3 className="font-bold text-on-primary-container">无糖先锋</h3>
                <span className="text-xs font-bold text-primary">12/30天</span>
              </div>
              <div className="h-2 bg-white rounded-full overflow-hidden">
                <div className="h-full bg-primary-container w-[40%] rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Completed Medals */}
      <section className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-xl font-bold text-on-surface">已解锁成就</h2>
          <span className="text-sm font-bold text-on-surface-variant">12 / 36</span>
        </div>
        <div className="grid grid-cols-3 gap-y-8 gap-x-4">
          {completedStats.map((medal) => {
            const IconComponent = medal.icon;
            return (
              <div key={medal.id} className="flex flex-col items-center gap-3">
                <div className="relative">
                  <div className={`w-20 h-20 rounded-full ${medal.bg} flex items-center justify-center ${medal.shadow}`}>
                    <IconComponent className={`${medal.color} w-9 h-9`} fill="currentColor" strokeWidth={1} />
                  </div>
                  <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-outline hover:text-primary hover:bg-surface transition-colors">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm font-semibold text-on-surface text-center leading-tight">{medal.name}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Hidden/Locked Medals */}
      <section className="space-y-6 pt-4">
        <h2 className="text-xl font-bold text-on-surface px-2">未解锁</h2>
        <div className="grid grid-cols-3 gap-y-8 gap-x-4 opacity-60">
          {lockedStats.map(i => (
            <div key={i} className="flex flex-col items-center gap-3">
              <div className="w-20 h-20 rounded-full bg-surface-container flex items-center justify-center border-2 border-dashed border-outline-variant">
                <Lock className="w-8 h-8 text-outline-variant" />
              </div>
              <p className="text-sm font-semibold text-on-surface-variant text-center">???</p>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}

// Helper icons to closely match screenshot designs
function MedalIcon(props: any) {
  return (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
      <path d="M12 15L9.3 16.6l.7-3.2L7.6 11l3.3-.3L12 7.7l1.1 3 3.3.3-2.4 2.4.7 3.2L12 15Zm0-13A10 10 0 1 0 22 12 10 10 0 0 0 12 2Zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8Z"/>
    </svg>
  );
}

function MedalStar(props: any) {
  return (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
      <path d="M12 2L15 8L22 9L17 14L18.5 21L12 17.5L5.5 21L7 14L2 9L9 8L12 2Z"/>
    </svg>
  );
}
