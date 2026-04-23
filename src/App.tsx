import { useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Login } from './components/Login';
import { MainLayout } from './components/MainLayout';
import { login, register } from './api';

type SessionUser = {
  id: string;
  phone: string;
  nickname: string;
};

const TOKEN_KEY = 'milk-tea-token';
const USER_KEY = 'milk-tea-user';

export default function App() {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<SessionUser | null>(null);

  useEffect(() => {
    const localToken = localStorage.getItem(TOKEN_KEY);
    const localUser = localStorage.getItem(USER_KEY);
    if (localToken && localUser) {
      setToken(localToken);
      setUser(JSON.parse(localUser));
    }
  }, []);

  const handleLogin = async (payload: { phone: string; password: string; nickname?: string; isRegister: boolean }) => {
    const response = payload.isRegister
      ? await register(payload.phone, payload.password, payload.nickname || payload.phone)
      : await login(payload.phone, payload.password);

    setToken(response.token);
    setUser(response.user);
    localStorage.setItem(TOKEN_KEY, response.token);
    localStorage.setItem(USER_KEY, JSON.stringify(response.user));
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  };

  return (
    <div className="app-container">
      <AnimatePresence mode="wait">
        {!token || !user ? (
          <Login onLogin={handleLogin} />
        ) : (
          <MainLayout onLogout={handleLogout} token={token} user={user} />
        )}
      </AnimatePresence>
    </div>
  );
}
