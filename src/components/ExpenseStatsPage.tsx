import { motion } from 'motion/react';
import { ChevronLeft, Coffee, TrendingDown, ArrowUpRight } from 'lucide-react';
import type { DailyRecord } from './MainLayout';

interface ExpenseStatsPageProps {
  onClose: () => void;
  records: Record<string, DailyRecord>;
}

export function ExpenseStatsPage({ onClose, records }: ExpenseStatsPageProps) {
  // Calculate expenses
  const allRecords = Object.values(records);
  const drinkRecords = allRecords.filter(r => r.status === 'drink' && (r.price || 0) > 0);
  
  const today = new Date();
  const currentMonth = today.getMonth() + 1;
  const currentYear = today.getFullYear();
  
  // Total expenses
  const totalExpense = drinkRecords.reduce((sum, r) => sum + (r.price || 0), 0);
  
  // This month's expenses
  const thisMonthRecords = drinkRecords.filter(r => {
    const [y, m, _] = r.date.split('-');
    return parseInt(y) === currentYear && parseInt(m) === currentMonth;
  });
  const thisMonthExpense = thisMonthRecords.reduce((sum, r) => sum + (r.price || 0), 0);

  // Sort detailed records (newest first)
  const detailedList = [...drinkRecords].sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return dateB - dateA;
  });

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
        <h1 className="flex-1 text-center text-lg font-bold text-on-surface pr-10">支出统计</h1>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-8 pb-32">
        {/* Top Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-secondary-container to-secondary-fixed p-5 rounded-3xl shadow-sm border border-secondary-container/50">
            <div className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center mb-4">
              <TrendingDown className="w-5 h-5 text-on-secondary-container" />
            </div>
            <p className="text-sm font-medium text-on-secondary-container/80 mb-1">本月支出</p>
            <h3 className="text-3xl font-bold text-on-secondary-container">
              <span className="text-lg mr-1 tracking-tighter">¥</span>{thisMonthExpense}
            </h3>
          </div>
          <div className="bg-surface-container-lowest p-5 rounded-3xl shadow-sm border border-surface-container">
            <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center mb-4">
              <ArrowUpRight className="w-5 h-5 text-on-surface-variant" />
            </div>
            <p className="text-sm font-medium text-on-surface-variant mb-1">历史总计</p>
            <h3 className="text-3xl font-bold text-on-surface">
              <span className="text-lg mr-1 tracking-tighter">¥</span>{totalExpense}
            </h3>
          </div>
        </div>

        {/* Details List */}
        <section>
          <div className="flex items-center justify-between mb-4 px-2">
            <h3 className="text-lg font-bold text-on-surface">花销明细</h3>
            <span className="text-xs font-medium text-on-surface-variant">共 {detailedList.length} 笔</span>
          </div>
          
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-surface-container">
            {detailedList.length > 0 ? (
              <div className="divide-y divide-surface-container">
                {detailedList.map((record, idx) => {
                  const [y, m, d] = record.date.split('-');
                  return (
                    <div key={idx} className="flex items-center justify-between p-5 hover:bg-surface-container-low transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary-container/20 flex items-center justify-center shrink-0">
                          <Coffee className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h4 className="text-base font-bold text-on-surface">{record.brandName || '记录'}</h4>
                          <p className="text-xs text-on-surface-variant mt-0.5">{m}月{d}日, {y}</p>
                        </div>
                      </div>
                      <span className="text-lg font-bold text-error">-¥{record.price}</span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-10 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mb-4">
                  <Coffee className="w-8 h-8 text-on-surface-variant/50" />
                </div>
                <p className="text-on-surface-variant font-medium">暂无支出记录</p>
                <p className="text-xs text-on-surface-variant/70 mt-1">你的钱包很安全！</p>
              </div>
            )}
          </div>
        </section>
      </main>
    </motion.div>
  );
}
