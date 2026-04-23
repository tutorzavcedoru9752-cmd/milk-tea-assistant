import { motion } from 'motion/react';
import { Coffee, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import type { DailyRecord } from './MainLayout';

interface RecordModalProps {
  onClose: () => void;
  onRecord: (record: DailyRecord) => void | Promise<void>;
  todayDate: string;
  initialRecord?: DailyRecord;
}

export function RecordModal({ onClose, onRecord, todayDate, initialRecord }: RecordModalProps) {
  const [hasDrink, setHasDrink] = useState<boolean | null>(
    initialRecord ? initialRecord.status === 'drink' : null
  );
  const [selectedBrand, setSelectedBrand] = useState<string>(
    initialRecord?.brandName || ''
  );
  const [price, setPrice] = useState<string>(
    initialRecord?.price?.toString() || ''
  );

  const handleConfirm = () => {
    if (hasDrink === null) return;
    
    onRecord({
      date: todayDate,
      status: hasDrink ? 'drink' : 'none',
      brandName: hasDrink ? selectedBrand : undefined,
      price: hasDrink && price ? parseFloat(price) : undefined
    });
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-on-surface/30 backdrop-blur-sm"
      ></motion.div>

      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed bottom-0 left-0 right-0 z-50 max-w-2xl mx-auto rounded-t-[32px] 
                 bg-gradient-to-b from-[rgba(245,251,241,0.95)] to-[#f5fbf1] 
                 shadow-[0_-8px_40px_rgba(168,198,159,0.3)] border-t border-primary-container/30
                 max-h-[85vh] overflow-y-auto no-scrollbar pb-[env(safe-area-inset-bottom)]"
      >
        {/* Handle */}
        <div className="flex justify-center py-5 sticky top-0 bg-transparent z-10" onClick={onClose}>
          <div className="w-12 h-1.5 bg-outline-variant/60 rounded-full cursor-pointer hover:bg-outline-variant transition-colors"></div>
        </div>

        <div className="px-container pb-12 pt-2">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-on-primary-container tracking-tight">
              {todayDate.split('-')[2] === new Date().getDate().toString() && todayDate.split('-')[1] === (new Date().getMonth() + 1).toString()
                ? '今天过得怎么样？' 
                : `${todayDate.split('-')[1]}月${todayDate.split('-')[2]}日过得怎么样？`}
            </h3>
            <p className="text-base text-on-surface-variant mt-2">记录这一天的奶茶饮用情况。</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {/* Option 1: No drink */}
            <button 
              onClick={() => setHasDrink(false)}
              className={`group relative bg-surface-container-lowest p-6 rounded-3xl border-2 transition-all text-left flex flex-col gap-4 active:scale-[0.98] ${hasDrink === false ? 'border-primary shadow-matcha bg-primary-container/5' : 'border-primary-container/20 hover:border-primary-container/50'}`}
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${hasDrink === false ? 'bg-primary' : 'bg-primary-container/20 group-hover:bg-primary-container/30'}`}>
                <CheckCircle2 className={`w-7 h-7 ${hasDrink === false ? 'text-white' : 'text-primary'}`} strokeWidth={2.5} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-on-primary-container leading-tight">今天没喝奶茶</h4>
                <p className="text-sm text-on-surface-variant mt-1 font-medium">太棒了，请继续保持！</p>
              </div>
            </button>

            {/* Option 2: Had drink */}
            <button 
              onClick={() => setHasDrink(true)}
              className={`group bg-surface-container-lowest p-6 rounded-3xl border-2 transition-all text-left flex flex-col gap-4 active:scale-[0.98] ${hasDrink === true ? 'border-on-secondary-container shadow-sm bg-secondary-container/10' : 'border-secondary-container hover:border-outline-variant'}`}
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${hasDrink === true ? 'bg-on-secondary-container' : 'bg-secondary-container/40 group-hover:bg-secondary-container/60'}`}>
                <Coffee className={`w-7 h-7 ${hasDrink === true ? 'text-white' : 'text-on-secondary-container'}`} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-on-secondary-container leading-tight">今天喝了奶茶</h4>
                <p className="text-sm text-on-surface-variant mt-1 font-medium">选择品牌和热量</p>
              </div>
            </button>
          </div>

          <motion.div animate={{ opacity: hasDrink === true ? 1 : 0.5 }} className="space-y-8" style={{ pointerEvents: hasDrink === true ? 'auto' : 'none' }}>
            {/* Brands */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h5 className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">热门品牌</h5>
                <button className="text-primary text-xs font-bold">查看全部</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {[
                  { name: '喜茶', color: 'bg-tertiary' },
                  { name: '蜜雪冰城', color: 'bg-red-400' },
                  { name: '霸王茶姬', color: 'bg-primary' },
                  { name: '奈雪', color: 'bg-orange-400' }
                ].map(brand => (
                  <button 
                    key={brand.name}
                    onClick={() => setSelectedBrand(brand.name)}
                    className={`px-5 py-2.5 rounded-full border transition-colors flex items-center gap-2 shadow-sm ${selectedBrand === brand.name ? 'bg-primary-container/20 border-2 border-primary text-on-primary-container font-bold' : 'bg-white border-outline-variant hover:bg-primary-container/10 text-on-surface'}`}
                  >
                    <div className={`w-2.5 h-2.5 rounded-full ${brand.color}`}></div>
                    <span className="text-sm">{brand.name}</span>
                  </button>
                ))}
              </div>

              <div className="relative mt-2">
                <input 
                  type="text" 
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full bg-white/70 border-none rounded-full px-6 py-4 focus:ring-2 focus:ring-primary-container focus:outline-none text-base placeholder:text-on-surface-variant/50 shadow-sm"
                  placeholder="其他品牌或自定义记录..." 
                  disabled={hasDrink !== true}
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white active:scale-95 transition-transform" disabled={hasDrink !== true}>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Price section as seen in add record screen */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest block">价格 (元)</label>
              <div className="relative">
                <input 
                  type="number" 
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full bg-white/70 border-none rounded-full px-6 py-4 focus:ring-2 focus:ring-primary-container focus:outline-none text-base placeholder:text-on-surface-variant/50 shadow-sm"
                  placeholder="输入金额" 
                  disabled={hasDrink !== true}
                />
                <div className="absolute right-6 top-1/2 -translate-y-1/2 text-on-surface-variant/50 text-base font-bold">
                  ¥
                </div>
              </div>
            </div>
          </motion.div>

          <div className="mt-10">
            <button 
              onClick={handleConfirm}
              disabled={hasDrink === null}
              className="w-full py-5 bg-primary text-white rounded-2xl text-xl font-bold shadow-matcha-strong hover:opacity-90 active:scale-95 transition-all disabled:opacity-50 disabled:active:scale-100 disabled:shadow-none"
            >
              确认记录
            </button>
          </div>
        </div>
      </motion.div>
    </>
  );
}
