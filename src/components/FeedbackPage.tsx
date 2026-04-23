import { motion } from 'motion/react';
import { ChevronLeft, Send, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

interface FeedbackPageProps {
  onClose: () => void;
}

export function FeedbackPage({ onClose }: FeedbackPageProps) {
  const [feedback, setFeedback] = useState('');
  const [contact, setContact] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!feedback.trim()) return;
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className="fixed inset-0 z-50 bg-background flex flex-col items-center justify-center px-6"
      >
        <div className="w-20 h-20 bg-primary-container rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10 text-primary" strokeWidth={2.5} />
        </div>
        <h2 className="text-2xl font-bold text-on-surface mb-2">提交成功</h2>
        <p className="text-on-surface-variant text-center mb-10 leading-relaxed">
          感谢您的宝贵建议！<br />我们将认真阅读并不断改进体验。
        </p>
        <button
          onClick={onClose}
          className="w-full max-w-sm py-4 bg-primary text-white rounded-full font-bold text-lg active:scale-95 transition-transform shadow-matcha"
        >
          返回个人中心
        </button>
      </motion.div>
    );
  }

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
        <h1 className="flex-1 text-center text-lg font-bold text-on-surface pr-10">意见反馈</h1>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-6 pb-32">
        <div className="space-y-3">
          <label className="block text-sm font-bold text-on-surface-variant ml-1">
            问题与建议 <span className="text-error">*</span>
          </label>
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="请详细描述您遇到的问题或您的想法，帮助我们做得更好..."
            className="w-full h-40 bg-white border border-outline-variant/30 rounded-3xl p-5 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none shadow-sm text-base text-on-surface placeholder:text-on-surface-variant/50"
          ></textarea>
        </div>

        <div className="space-y-3">
          <label className="block text-sm font-bold text-on-surface-variant ml-1">
            联系方式 <span className="text-xs font-normal opacity-70">(选填)</span>
          </label>
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="留下微信号、QQ或邮箱..."
            className="w-full bg-white border border-outline-variant/30 rounded-full px-6 py-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-sm text-base text-on-surface placeholder:text-on-surface-variant/50"
          />
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background to-transparent pt-12 pb-[max(env(safe-area-inset-bottom),24px)]">
        <button
          onClick={handleSubmit}
          disabled={!feedback.trim()}
          className="w-full py-4 bg-primary text-white rounded-full font-bold text-lg active:scale-95 transition-all shadow-matcha flex items-center justify-center gap-2 disabled:opacity-50 disabled:active:scale-100 disabled:shadow-none"
        >
          <Send className="w-5 h-5 -scale-x-100 rotate-90" />
          提交反馈
        </button>
      </footer>
    </motion.div>
  );
}
