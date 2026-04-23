import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Medal, Star, ShieldCheck, Lock } from 'lucide-react';
import { useState } from 'react';
import type { DailyRecord } from './MainLayout';

const BRAND_ICONS: Record<string, string> = {
  '喜茶': 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHU0-HfybSEcDTiltaS1vNFOS9Qf6yavxxlHP1txAvJHH2a6o_Qcsy9A8n5zI3ZoCl4wCsCXm4GKnr1aTir6NijsxZbOPw2C9PHE5Eg8Gd-VSbid8jT_0uzVh1g1TXaedvuqbQOMJdOZqfHvFNt30ULeR__WzXEd9c9aD-tVV-GoQ-h0dyVZzpjxAm0ohCfodFkVwFnR68B3HhYe3WyKEXarAMO1HpJkd95ONJEnRwRd5TjiKUVeQTt7_V0YAx3ba5ssEJqhldaiE',
  '奈雪': 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHddSg2uFnGrDgksad49vp1nvk7IgI2r_A3d2tzf5TYvmnfszZY0aGR3bRCekf_szjmlwpaUEuXD-RY4HwJ8hTjQFnT5LzClqznP5C1fqMUGo0suMAOj97Zhqonjiy37ROguCDzsLlcnN_rlSyTKF3raz4z5J0w_BhAlQcHeaFtawiudL35bumkTMoKnsbPkGqtWeAj4KrIVQG0_j9nmNItVkN5oC_84a_ZzYb61XBDsgNAADob1H6BG7pzbtTVDqFcRefP0r-9UY',
  '蜜雪冰城': '', 
  '霸王茶姬': '', 
};

interface HomeOverviewProps {
  records: Record<string, DailyRecord>;
  onCellClick?: (date: string) => void;
}

export function HomeOverview({ records, onCellClick }: HomeOverviewProps) {
  const days = ['日', '一', '二', '三', '四', '五', '六'];
  
  const [viewDate, setViewDate] = useState(new Date());

  const today = new Date();
  const currentYear = viewDate.getFullYear();
  const currentMonth = viewDate.getMonth();

  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();

  const handlePrevMonth = () => setViewDate(new Date(currentYear, currentMonth - 1, 1));
  const handleNextMonth = () => setViewDate(new Date(currentYear, currentMonth + 1, 1));

  const baseCells: any[] = [];
  
  // Fill previous month inactive days
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    baseCells.push({ date: daysInPrevMonth - i, inactive: true });
  }
  
  // Fill current month active days
  for (let i = 1; i <= daysInMonth; i++) {
    const isToday = currentYear === today.getFullYear() && currentMonth === today.getMonth() && i === today.getDate();
    baseCells.push({ 
      date: i, 
      current: isToday,
      dateKey: `${currentYear}-${currentMonth + 1}-${i}`
    });
  }
  
  // Fill next month inactive days to complete the grid rows
  const totalCells = baseCells.length <= 35 ? 35 : 42;
  let nextMonthDay = 1;
  while (baseCells.length < totalCells) {
    baseCells.push({ date: nextMonthDay++, inactive: true });
  }

  const calendarCells = baseCells.map(cell => {
    if (cell.inactive || !cell.dateKey) return cell;
    
    const record = records[cell.dateKey];
    if (!record) return cell;
    
    return {
      ...cell,
      active: true,
      hasDrink: record.status === 'drink',
      label: record.brandName,
      icon: record.brandName ? BRAND_ICONS[record.brandName] : undefined
    };
  });

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="space-y-4 pb-6"
    >
      {/* Motivation Bar */}
      <section className="bg-surface-container-lowest rounded-2xl p-5 shadow-matcha inner-soft-stroke">
        <div className="flex justify-between items-end mb-3">
          <h3 className="text-base font-semibold text-primary">距离 7 天勋章还差 2 天！</h3>
          <span className="text-sm font-semibold text-on-primary-container">71%</span>
        </div>
        <div className="w-full bg-surface-container-highest h-3 rounded-full overflow-hidden">
          <div className="bg-primary h-full rounded-full w-[71%]"></div>
        </div>
      </section>

      {/* Calendar View */}
      <section className="bg-surface-container-lowest rounded-2xl p-6 shadow-matcha-strong inner-soft-stroke relative overflow-hidden">
        <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary-container/20 rounded-full blur-3xl -z-10"></div>
        
        <div className="flex justify-between items-center mb-6 z-10 relative">
          <h2 className="text-2xl font-bold text-on-surface">{currentYear}年 {currentMonth + 1}月</h2>
          <div className="flex gap-4">
            <button onClick={handlePrevMonth} className="text-on-surface-variant hover:text-primary transition-colors">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button onClick={handleNextMonth} className="text-on-surface-variant hover:text-primary transition-colors">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-2">
          {days.map((day, i) => (
            <div key={i} className="text-center text-xs font-semibold text-on-surface-variant opacity-60 mb-2">{day}</div>
          ))}
          
          {calendarCells.map((cell, i) => (
            <div 
              key={i} 
              onClick={() => {
                if (!cell.inactive && cell.dateKey && onCellClick) {
                  onCellClick(cell.dateKey);
                }
              }}
              className={`h-[4.5rem] flex flex-col items-center justify-start p-1.5 rounded-xl transition-all cursor-pointer hover:bg-surface-container-high active:scale-95 overflow-hidden ${
                cell.current ? 'bg-primary-container/30 ring-2 ring-primary shadow-[0_0_15px_rgba(74,101,69,0.3)]' : 
                cell.active ? 'bg-surface-container' : 
                cell.inactive ? 'opacity-30 cursor-default hover:bg-transparent active:scale-100' : ''
              }`}
            >
              <span className={`text-sm font-medium ${cell.current ? 'text-primary font-bold' : ''}`}>
                {cell.date}
              </span>
              
              {cell.active && !cell.hasDrink && (
                <div className="mt-2 w-2 h-2 rounded-full bg-primary-container"></div>
              )}
              
              {cell.current && !cell.active && (
                <div className="mt-2 w-2 h-2 rounded-full bg-primary animate-pulse"></div>
              )}

              {cell.hasDrink && (
                 cell.icon ? (
                  <>
                    <img src={cell.icon} alt={cell.label} className="w-7 h-7 rounded-full mt-1.5 border-2 border-surface-container-highest shadow-sm object-cover" />
                    <span className="text-[9px] font-medium mt-1 text-center whitespace-nowrap text-on-surface-variant max-w-full overflow-hidden text-ellipsis px-0.5">{cell.label}</span>
                  </>
                 ) : (
                  <>
                    <div className="w-7 h-7 rounded-full mt-1.5 border-2 border-surface-container-highest shadow-sm bg-primary-container flex items-center justify-center text-on-primary-container text-[12px] font-bold">
                      {cell.label?.slice(0, 1) || '茶'}
                    </div>
                    <span className="text-[9px] font-medium mt-1 text-center whitespace-nowrap text-on-surface-variant max-w-full overflow-hidden text-ellipsis px-0.5">{cell.label || '奶茶'}</span>
                  </>
                 )
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Medal Wall */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-on-surface px-2">勋章墙</h3>
        <div className="flex overflow-x-auto gap-4 pb-4 -mx-container px-container no-scrollbar">
          
          {/* Bronze */}
          <div className="min-w-[140px] bg-white rounded-2xl p-5 flex flex-col items-center text-center shadow-matcha inner-soft-stroke shrink-0">
            <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center mb-3 text-orange-500">
              <Star className="w-6 h-6 fill-current" />
            </div>
            <p className="text-sm font-bold text-on-surface mb-1">3天新星</p>
            <p className="text-[11px] text-on-surface-variant">获得于 5月15日</p>
          </div>

          {/* Silver In Progress */}
          <div className="min-w-[140px] bg-white rounded-2xl p-5 flex flex-col items-center text-center shadow-matcha inner-soft-stroke border border-primary-container shrink-0">
            <div className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center mb-3 text-zinc-500">
              <ShieldCheck className="w-6 h-6 fill-current" />
            </div>
            <p className="text-sm font-bold text-on-surface mb-1">7天自律达人</p>
            <p className="text-[11px] text-primary font-bold">还差 2 天！</p>
          </div>

          {/* Gold Locked */}
          <div className="min-w-[140px] bg-white/50 rounded-2xl p-5 flex flex-col items-center text-center inner-soft-stroke opacity-70 shrink-0">
            <div className="w-12 h-12 rounded-full bg-amber-50/50 flex items-center justify-center mb-3 grayscale">
              <Lock className="w-5 h-5 text-amber-300" />
            </div>
            <p className="text-sm font-bold text-on-surface mb-1">30天戒奶茶</p>
            <p className="text-[11px] text-on-surface-variant">继续加油！</p>
          </div>
          
        </div>
      </section>
    </motion.div>
  );
}
