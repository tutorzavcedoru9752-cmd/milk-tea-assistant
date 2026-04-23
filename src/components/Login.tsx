import { motion, AnimatePresence } from 'motion/react';
import { Sprout, Smartphone, Lock, EyeOff, Eye, ArrowRight, Check, HeartPulse, UserCircle, KeyRound } from 'lucide-react';
import { useState } from 'react';

interface LoginProps {
  onLogin: (payload: { phone: string; password: string; nickname?: string; isRegister: boolean }) => Promise<void>;
}

export function Login({ onLogin }: LoginProps) {
  const [isLoginBlock, setIsLoginBlock] = useState(true);
  
  // Field States
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [verifyCode, setVerifyCode] = useState('');
  const [isAgreed, setIsAgreed] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Validation
  const isFormValid = isLoginBlock 
    ? (phone.trim() !== '' && password.trim() !== '' && isAgreed)
    : (phone.trim() !== '' && password.trim() !== '' && nickname.trim() !== '' && verifyCode.trim() !== '' && isAgreed);

  const handleSubmit = async () => {
    if (!isFormValid || submitting) return;
    setErrorMessage('');
    setSubmitting(true);
    try {
      await onLogin({
        phone: phone.trim(),
        password: password.trim(),
        nickname: nickname.trim(),
        isRegister: !isLoginBlock,
      });
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : '操作失败，请稍后再试。');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen flex flex-col items-center overflow-x-hidden relative bg-background"
    >
      {/* Top Decorative Blobs */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary-fixed-dim/20 rounded-full blur-3xl transition-all duration-700"></div>
        <div className="absolute top-1/4 -right-20 w-80 h-80 bg-tertiary-fixed/30 rounded-full blur-3xl transition-all duration-700"></div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 w-full max-w-md px-container pt-16 flex flex-col items-center h-full">
        {/* Brand Identity */}
        <div className="flex flex-col items-center mb-10">
          <motion.div layout className="relative w-28 h-28 mb-6">
            <div className="absolute inset-0 bg-primary-container rounded-full opacity-20 animate-pulse"></div>
            <div className="relative flex items-center justify-center w-full h-full bg-white rounded-xl shadow-matcha inner-soft-stroke">
              <Sprout className="text-primary w-14 h-14" strokeWidth={1.5} />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-tertiary-container rounded-xl flex items-center justify-center shadow-matcha">
              <HeartPulse className="text-white w-5 h-5" />
            </div>
          </motion.div>
          <motion.h1 layout className="text-3xl font-bold text-primary tracking-tight mb-2">奶茶戒断助手</motion.h1>
          <motion.p layout className="text-base text-outline">
            {isLoginBlock ? '开启你的清爽健康之旅' : '加入我们，拥抱自律生活'}
          </motion.p>
        </div>

        {/* Form Container */}
        <div className="w-full relative">
          <AnimatePresence mode="wait">
            {isLoginBlock ? (
              <motion.div
                key="login-form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="w-full space-y-4"
              >
                {/* Mobile Number Input */}
                <div className="relative group">
                  <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                    <Smartphone className="text-outline w-5 h-5" />
                  </div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-14 pl-14 pr-6 bg-surface-container-low border-none rounded-full text-base text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary-container focus:outline-none transition-all shadow-sm"
                    placeholder="请输入手机号码"
                  />
                </div>

                {/* Password Input */}
                <div className="relative group">
                  <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                    <Lock className="text-outline w-5 h-5" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-14 pl-14 pr-14 bg-surface-container-low border-none rounded-full text-base text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary-container focus:outline-none transition-all shadow-sm"
                    placeholder="请输入登录密码"
                  />
                  <div 
                    className="absolute inset-y-0 right-5 flex items-center cursor-pointer text-outline hover:text-primary transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                  </div>
                </div>

                {/* Secondary Actions */}
                <div className="flex justify-between px-4 pt-2">
                  <button className="text-sm text-outline hover:text-primary transition-colors">忘记密码？</button>
                  <button onClick={() => setIsLoginBlock(false)} className="text-sm text-primary font-bold hover:opacity-80 transition-opacity">新用户注册</button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="register-form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="w-full space-y-4"
              >
                {/* Nickname Input */}
                <div className="relative group">
                  <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                    <UserCircle className="text-outline w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    className="w-full h-14 pl-14 pr-6 bg-surface-container-low border-none rounded-full text-base text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary-container focus:outline-none transition-all shadow-sm"
                    placeholder="给自己起个好听的昵称"
                  />
                </div>

                {/* Mobile Number Input */}
                <div className="relative group">
                  <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                    <Smartphone className="text-outline w-5 h-5" />
                  </div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-14 pl-14 pr-6 bg-surface-container-low border-none rounded-full text-base text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary-container focus:outline-none transition-all shadow-sm"
                    placeholder="请输入手机号码"
                  />
                </div>

                {/* Verification Code */}
                <div className="relative group flex gap-2">
                  <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                      <KeyRound className="text-outline w-5 h-5" />
                    </div>
                    <input
                      type="text"
                      value={verifyCode}
                      onChange={(e) => setVerifyCode(e.target.value)}
                      className="w-full h-14 pl-14 pr-4 bg-surface-container-low border-none rounded-full text-base text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary-container focus:outline-none transition-all shadow-sm"
                      placeholder="验证码"
                    />
                  </div>
                  <button className="h-14 px-5 bg-tertiary-container/30 text-tertiary rounded-full font-bold text-sm whitespace-nowrap active:scale-95 transition-transform">
                    获取验证码
                  </button>
                </div>

                {/* Password Input */}
                <div className="relative group">
                  <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                    <Lock className="text-outline w-5 h-5" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-14 pl-14 pr-14 bg-surface-container-low border-none rounded-full text-base text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary-container focus:outline-none transition-all shadow-sm"
                    placeholder="设置登录密码"
                  />
                  <div 
                    className="absolute inset-y-0 right-5 flex items-center cursor-pointer text-outline hover:text-primary transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                  </div>
                </div>

                <div className="flex justify-end px-4 pt-2">
                  <button onClick={() => setIsLoginBlock(true)} className="text-sm text-primary font-bold hover:opacity-80 transition-opacity">已有账号，去登录</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Button */}
        <div className="w-full mt-6 mb-8">
          <button
            onClick={handleSubmit}
            disabled={!isFormValid || submitting}
            className={`w-full h-14 text-on-primary text-lg font-semibold rounded-full flex items-center justify-center overflow-hidden relative transition-all duration-300
              ${isFormValid && !submitting
                ? 'bg-primary shadow-matcha active:scale-[0.98]' 
                : 'bg-outline-variant cursor-not-allowed opacity-60'}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={isLoginBlock ? 'login' : 'register'}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center"
              >
                <span>{submitting ? '提交中...' : isLoginBlock ? '登录' : '注册并登录'}</span>
                <ArrowRight className={`w-5 h-5 ml-2 ${!isFormValid || submitting ? 'opacity-50' : ''}`} />
              </motion.div>
            </AnimatePresence>
          </button>
        </div>
        {errorMessage && (
          <p className="mb-4 text-sm text-error font-medium">{errorMessage}</p>
        )}

        {/* Social Login Section (Only show on login) */}
        <AnimatePresence>
          {isLoginBlock && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="w-full flex flex-col items-center space-y-6 overflow-hidden"
            >
              <div className="flex items-center w-full space-x-4">
                <div className="h-[1px] flex-1 bg-outline-variant"></div>
                <span className="text-sm text-outline">其他登录方式</span>
                <div className="h-[1px] flex-1 bg-outline-variant"></div>
              </div>
              <div className="flex space-x-8">
                <button className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-matcha inner-soft-stroke active:scale-90 transition-all">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCusAMWa-JsiXulzDVo0WG3BMnNBK1gTK-81-5uaDzZwQRM6m4vaPB6ise1QqWXzRXzGGvayM6u-PouhS6Qx5f0gDUx0cXijnekW1rO-ZoUieb0enpcelI2y4xqjT7tCv-zXQPp2tHBo5tOytSpUGIzvddE7lLYqiTubCyJNitIc5bARbXpFBlXeJwTzNX2TaimJrU-O3Ri5-c7NZJ7ztpCJ7zm1n6Zuoj_EasYoseaeB5LNwidt0DdnjdNm32jCXexTT2Hnolv7BU"
                    alt="WeChat Login"
                    className="w-8 h-8 opacity-80"
                  />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* User Agreement Checkbox */}
        <div className="mt-8 mb-8 flex items-start space-x-3 w-[280px]">
          <label className="relative flex items-center cursor-pointer mt-1 shrink-0">
            <input 
              type="checkbox" 
              checked={isAgreed}
              onChange={(e) => setIsAgreed(e.target.checked)}
              className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-outline-variant bg-white transition-all checked:border-primary checked:bg-primary" 
            />
            <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <Check className="w-3.5 h-3.5" strokeWidth={3} />
            </span>
          </label>
          <p className="text-[13px] text-outline leading-relaxed">
            已阅读并同意 <a href="#" className="text-primary font-bold">用户协议</a> 和 <a href="#" className="text-primary font-bold">隐私政策</a>，我们将保护您的隐私安全。
          </p>
        </div>
      </main>
    </motion.div>
  );
}
