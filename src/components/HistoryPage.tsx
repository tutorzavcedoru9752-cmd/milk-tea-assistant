import { motion } from 'motion/react';
import { ChevronLeft, Coffee, CheckCircle2, CalendarDays } from 'lucide-react';
import type { DailyRecord } from './MainLayout';

interface HistoryPageProps {
  onClose: () => void;
  records: Record<string, DailyRecord>;
}

export function HistoryPage({ onClose, records }: HistoryPageProps) {
  // Sort records by date (newest first)
  const sortedRecords = Object.values(records).sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return dateB - dateA; // Descending
  });

  const drinkCount = sortedRecords.filter(r => r.status === 'drink').length;
  const noneCount = sortedRecords.filter(r => r.status === 'none').length;

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-50 bg-background flex flex-col"
    >
      <header className="flex items-center px-4 py-4 bg-white/70 backdrop-blur-lg border-b border-surface-container shrink-0">
        <button onClick={onClose} className="p-2 rounded-full text-on-surface hover:bg-surface-container transition-colors active:scale-95">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="flex-1 text-center text-lg font-bold text-on-surface pr-10">饮品历史</h1>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-8 pb-32">
        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-primary-container/30 p-5 rounded-3xl shadow-sm border border-primary-container/50 flex flex-col items-center justify-center text-center">
            <h3 className="text-3xl font-bold text-primary mb-1">{noneCount}</h3>
            <p className="text-sm font-medium text-on-surface-variant">完美达标 (天)</p>
          </div>
          <div className="bg-secondary-container/20 p-5 rounded-3xl shadow-sm border border-secondary-container/30 flex flex-col items-center justify-center text-center">
            <h3 className="text-3xl font-bold text-on-secondary-container mb-1">{drinkCount}</h3>
            <p className="text-sm font-medium text-on-surface-variant">未忍住 (杯)</p>
          </div>
        </div>

        {/* History List */}
        <section>
          <div className="flex items-center gap-2 mb-4 px-2">
            <CalendarDays className="w-5 h-5 text-on-surface-variant" />
            <h3 className="text-lg font-bold text-on-surface">所有打卡记录</h3>
          </div>
          
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-surface-container">
            {sortedRecords.length > 0 ? (
              <div className="divide-y divide-surface-container">
                {sortedRecords.map((record, idx) => {
                  const [y, m, d] = record.date.split('-');
                  const isDrink = record.status === 'drink';

                  return (
                    <div key={idx} className="flex items-center justify-between p-5 hover:bg-surface-container-low transition-colors">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${isDrink ? 'bg-secondary-container/30' : 'bg-primary-container/30'}`}>
                          {isDrink ? (
                            <Coffee className="w-6 h-6 text-on-secondary-container" />
                          ) : (
                            <CheckCircle2 className="w-6 h-6 text-primary" />
                          )}
                        </div>
                        <div>
                          <h4 className={`text-base font-bold ${isDrink ? 'text-on-surface' : 'text-primary'}`}>
                            {isDrink ? (record.brandName || '喝了奶茶') : '成功戒断 / 没喝'}
                          </h4>
                          <p className="text-xs text-on-surface-variant mt-0.5">{y}年{m}月{d}日</p>
                        </div>
                      </div>
                      
                      {isDrink && record.price !== undefined && (
                        <span className="text-sm font-bold text-error bg-error/10 px-3 py-1 rounded-full">
                          -¥{record.price}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-10 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mb-4">
                  <CalendarDays className="w-8 h-8 text-on-surface-variant/50" />
                </div>
                <p className="text-on-surface-variant font-medium">暂无打卡记录</p>
                <p className="text-xs text-on-surface-variant/70 mt-1">从今天开始你的戒除之旅吧！</p>
              </div>
            )}
          </div>
        </section>
      </main>
    </motion.div>
  );
}
