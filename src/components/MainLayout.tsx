import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Home, Medal, User, Plus } from 'lucide-react';
import { HomeOverview } from './HomeOverview';
import { Medals } from './Medals';
import { Profile } from './Profile';
import { RecordModal } from './RecordModal';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { fetchRecords, saveRecord } from '../api';

type Tab = 'home' | 'medals' | 'profile';

export type DailyRecord = {
  date: string;
  status: 'none' | 'drink';
  brandName?: string;
  price?: number;
};

interface MainLayoutProps {
  onLogout: () => void;
  token: string;
  user: {
    id: string;
    phone: string;
    nickname: string;
  };
}

export function MainLayout({ onLogout, token, user }: MainLayoutProps) {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [recordModalDate, setRecordModalDate] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  
  const todayObj = new Date();
  const todayMonth = todayObj.getMonth() + 1;
  const todayDateNum = todayObj.getDate();
  const todayYear = todayObj.getFullYear();
  const todayKey = `${todayYear}-${todayMonth}-${todayDateNum}`;

  const [records, setRecords] = useState<Record<string, DailyRecord>>({});

  useEffect(() => {
    let mounted = true;
    const loadRecords = async () => {
      setLoading(true);
      setErrorMessage('');
      try {
        const data = await fetchRecords(token);
        if (mounted) {
          setRecords(data);
        }
      } catch (error) {
        if (mounted) {
          setErrorMessage(error instanceof Error ? error.message : '记录加载失败。');
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };
    loadRecords();
    return () => {
      mounted = false;
    };
  }, [token]);

  const handleAddRecord = async (record: DailyRecord) => {
    const previous = records[record.date];
    const nextRecords = {
      ...records,
      [record.date]: record,
    };
    setRecords(nextRecords);
    setRecordModalDate(null);
    try {
      await saveRecord(token, record);
      setErrorMessage('');
    } catch (error) {
      setRecords((prev) => {
        const rollback = { ...prev };
        if (previous) {
          rollback[record.date] = previous;
        } else {
          delete rollback[record.date];
        }
        return rollback;
      });
      setErrorMessage(error instanceof Error ? error.message : '保存记录失败。');
    }
  };

  const renderTab = () => {
    switch (activeTab) {
      case 'home': return <HomeOverview records={records} onCellClick={(date) => setRecordModalDate(date)} />;
      case 'medals': return <Medals />;
      case 'profile': return <Profile onLogout={onLogout} records={records} nickname={user.nickname} />;
    }
  };

  const getTitle = () => {
    switch (activeTab) {
      case 'home': return '奶茶小助手';
      case 'medals': return '勋章收藏馆';
      case 'profile': return '奶茶助手';
    }
  };

  return (
    <div className="min-h-screen bg-background relative selection:bg-primary-container selection:text-on-primary-container">
      {/* Top App Bar */}
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-lg border-b border-surface-container shadow-sm flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container shrink-0">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCs48eREcmMN9QWaXXfT20mfP2CnbiLSnvKvBrvXHYywDnPsBhBu7TYFD7XaJkozoqZQDQxk0wY45LCtIOJRlEE5tx-kLtLB8w4mOrMAQGpClGAaNUFGAAiFuFG2nrlx8_lJvugso1b_7-rrOlWiKm37wj0NHXf6k3N2x4Y3fhUdq5NR61pdaRldAlq5lM3ZMmPRTot9QsSWfmoS0V2GF0aDjb9lZ0GdrZYthEzrENEXE9MUWEPT65odJFoiQ5bau16mpTyA5p_9NQ" 
              alt="Avatar" 
              className="w-full h-full object-cover"
            />
          </div>
          {activeTab === 'home' && (
            <div>
              <p className="text-[11px] font-bold text-on-surface-variant">今天是 {todayMonth}月{todayDateNum}日</p>
              <div className="flex items-center gap-1">
                <Medal className="w-4 h-4 text-primary" />
                <span className="text-xs font-bold text-primary">已连续 5 天</span>
              </div>
            </div>
          )}
          <h1 className="text-xl font-bold text-primary tracking-tight ml-1">{getTitle()}</h1>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full text-primary hover:bg-primary-container/20 transition-colors active:scale-95">
          <Calendar className="w-5 h-5" />
        </button>
      </header>

      {/* Main Content Area */}
      <main className="px-container pt-8 pb-32 max-w-2xl mx-auto">
        {loading && <p className="text-sm text-on-surface-variant mb-3">正在加载记录...</p>}
        {errorMessage && <p className="text-sm text-error mb-3">{errorMessage}</p>}
        <AnimatePresence mode="wait">
          {renderTab()}
        </AnimatePresence>
      </main>

      {/* Floating Action Button (Only on Home) */}
      <AnimatePresence>
        {activeTab === 'home' && (
          <motion.button 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setRecordModalDate(todayKey)}
            className="fixed bottom-[136px] right-6 w-16 h-16 bg-primary text-white rounded-full 
                       shadow-matcha-strong flex items-center justify-center z-40 
                       hover:scale-105 active:scale-95 transition-transform"
          >
            <div className="relative">
              {/* Cup shape icon replacement for bubbles string */}
              <div className="w-8 h-8 relative">
                 <div className="absolute bottom-0 left-1 right-1 h-6 bg-white/90 rounded-b-xl border-2 border-primary-container overflow-hidden">
                    {/* Liquid fill */}
                    <div className="absolute bottom-0 w-full h-1/2 bg-yellow-900/40"></div>
                 </div>
                 {/* Straw */}
                 <div className="absolute top-0 right-2 w-1.5 h-6 bg-white/90 rounded-full rotate-12 origin-bottom"></div>
              </div>
              <div className="absolute -top-1 -right-2 bg-error rounded-full w-6 h-6 flex items-center justify-center border-2 border-primary shadow-sm">
                <Plus className="w-4 h-4" strokeWidth={3} />
              </div>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full z-40 flex justify-around items-center px-4 pt-3 pb-8 
                      bg-white/80 backdrop-blur-xl border-t border-surface-container 
                      shadow-[0_-8px_30px_rgba(168,198,159,0.2)] rounded-t-[32px]">
        <NavButton 
          icon={<Home />} 
          label="首页" 
          isActive={activeTab === 'home'} 
          onClick={() => setActiveTab('home')} 
        />
        <NavButton 
          icon={<Medal />} 
          label="勋章" 
          isActive={activeTab === 'medals'} 
          onClick={() => setActiveTab('medals')} 
        />
        <NavButton 
          icon={<User />} 
          label="个人" 
          isActive={activeTab === 'profile'} 
          onClick={() => setActiveTab('profile')} 
        />
      </nav>

      {/* Record Modal */}
      <AnimatePresence>
        {recordModalDate !== null && (
          <RecordModal 
            onClose={() => setRecordModalDate(null)} 
            onRecord={handleAddRecord}
            todayDate={recordModalDate}
            initialRecord={records[recordModalDate]}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function NavButton({ icon, label, isActive, onClick }: { icon: ReactNode, label: string, isActive: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center px-6 py-2 transition-all active:scale-95 ${
        isActive 
          ? 'bg-primary-container/30 text-on-primary-container rounded-full ring-1 ring-primary-container/50 shadow-sm' 
          : 'text-on-surface-variant/60 hover:text-on-surface-variant/80 hover:bg-surface-container rounded-full'
      }`}
    >
      <div className={`w-6 h-6 mb-1 ${isActive ? 'fill-current' : ''}`}>
        {icon}
      </div>
      <span className="text-[11px] font-bold">{label}</span>
    </button>
  );
}
