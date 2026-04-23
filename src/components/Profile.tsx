import { motion, AnimatePresence } from 'motion/react';
import { History, Bell, Palette, MessageSquare, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { FeedbackPage } from './FeedbackPage';
import { ExpenseStatsPage } from './ExpenseStatsPage';
import { HistoryPage } from './HistoryPage';
import type { DailyRecord } from './MainLayout';

interface ProfileProps {
  onLogout: () => void;
  records: Record<string, DailyRecord>;
  nickname: string;
}

export function Profile({ onLogout, records, nickname }: ProfileProps) {
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [isExpenseStatsOpen, setIsExpenseStatsOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  const today = new Date();
  const currentMonth = today.getMonth() + 1;
  const currentYear = today.getFullYear();

  const allRecords = Object.values(records);
  const drinkRecords = allRecords.filter(r => r.status === 'drink' && (r.price || 0) > 0);
  const thisMonthExpense = drinkRecords
    .filter(r => {
      const [y, m, _] = r.date.split('-');
      return parseInt(y) === currentYear && parseInt(m) === currentMonth;
    })
    .reduce((sum, r) => sum + (r.price || 0), 0);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        className="space-y-4 pb-10"
      >
      {/* Profile Card */}
      <section className="relative overflow-hidden bg-white rounded-3xl p-8 shadow-matcha border border-surface-container">
        <div className="absolute -top-12 -right-12 w-40 h-40 bg-primary-container/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-tertiary-fixed/30 rounded-full blur-2xl"></div>
        
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-primary-container to-tertiary-fixed mb-4 shadow-sm">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJtt34HC7JBP63198QRrU0suSqKOUPxYfJd743bXFMe32RL97RTNKBxN5UgPlBlZSL00eO8I37Uc3GcGr3gaA-oQRs0OVxaX7LPmQ_P5a_AQkoBowPnq9ZvtUI56mQkwDYA4iAM_-EDVAltEl17uKmA4QBcQvCY46C3RK444hJVe_aa4qgcNVvcBnsI2jb156tOuEqRVFMKMwPjoa8WZTf8aY3LidDLxUqKLYpNMIc1XUuKyzDsnILUpzqGXr3eP4fULoxOr5eBDQ" 
              alt="Jamie Chen" 
              className="w-full h-full object-cover rounded-full border-4 border-white" 
            />
          </div>
          <h2 className="text-2xl font-bold text-on-surface mb-1 tracking-tight">{nickname}</h2>
          <p className="text-sm text-on-surface-variant mb-6">茶饮爱好者 & 健康追求者</p>
          
          <div className="grid grid-cols-3 gap-3 w-full">
            <div className="flex-1 bg-surface-container-low rounded-2xl py-4 px-1 text-center border border-surface-container">
              <span className="block text-2xl font-bold text-primary">124</span>
              <span className="text-xs text-on-surface-variant mt-1 block">天未饮茶</span>
            </div>
            <div className="flex-1 bg-surface-container-low rounded-2xl py-4 px-1 text-center border border-surface-container">
              <span className="block text-2xl font-bold text-tertiary">12</span>
              <span className="text-xs text-on-surface-variant mt-1 block">成就里程碑</span>
            </div>
            <button 
              onClick={() => setIsExpenseStatsOpen(true)}
              className="flex-1 bg-surface-container-low rounded-2xl py-4 px-1 text-center border border-surface-container hover:bg-surface-container transition-colors active:scale-95"
            >
              <span className="block text-2xl font-bold text-secondary">¥{thisMonthExpense}</span>
              <span className="text-xs text-on-surface-variant mt-1 block">本月支出</span>
            </button>
          </div>
        </div>
      </section>

      {/* Account Section */}
      <section className="space-y-4">
        <h3 className="text-base font-bold text-on-surface-variant px-2">账户与活动</h3>
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-surface-container">
          
          <button 
            onClick={() => setIsHistoryOpen(true)}
            className="w-full flex items-center justify-between p-5 hover:bg-surface-container-low transition-colors active:scale-95 origin-center"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-container/20 flex items-center justify-center">
                <History className="w-6 h-6 text-primary" />
              </div>
              <span className="text-base font-bold text-on-surface">饮品历史</span>
            </div>
            <ChevronRight className="w-5 h-5 text-outline-variant" />
          </button>
          
          <div className="h-px bg-surface-container mx-5"></div>
          
          <div className="w-full flex items-center justify-between p-5 hover:bg-surface-container-low transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-container/20 flex items-center justify-center">
                <Bell className="w-6 h-6 text-primary" />
              </div>
              <div className="text-left">
                <span className="block text-base font-bold text-on-surface">饮茶提醒</span>
                <span className="block text-xs text-on-surface-variant mt-1">远离诱惑，坚持目标</span>
              </div>
            </div>
            
            {/* Custom Toggle Switch */}
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-12 h-7 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary shadow-inner"></div>
            </label>
          </div>
        </div>
      </section>

      {/* Customization Section */}
      <section className="space-y-4">
        <h3 className="text-base font-bold text-on-surface-variant px-2">应用自定义</h3>
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-surface-container">
          <button 
            onClick={() => setIsFeedbackOpen(true)}
            className="w-full flex items-center justify-between p-5 hover:bg-surface-container-low transition-colors active:scale-95"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-container/20 flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <span className="text-base font-bold text-on-surface">反馈</span>
            </div>
            <ChevronRight className="w-5 h-5 text-outline-variant" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <div className="text-center pt-6">
        <button onClick={onLogout} className="text-error text-base font-bold opacity-80 hover:opacity-100 transition-opacity active:scale-95 px-6 py-2">
          退出登录
        </button>
        <p className="mt-4 text-xs text-on-surface-variant/60">版本 2.4.0 (Matcha Spark)</p>
      </div>
    </motion.div>
    
    <AnimatePresence>
      {isFeedbackOpen && (
        <FeedbackPage onClose={() => setIsFeedbackOpen(false)} />
      )}
      {isExpenseStatsOpen && (
        <ExpenseStatsPage onClose={() => setIsExpenseStatsOpen(false)} records={records} />
      )}
      {isHistoryOpen && (
        <HistoryPage onClose={() => setIsHistoryOpen(false)} records={records} />
      )}
    </AnimatePresence>
    </>
  );
}
