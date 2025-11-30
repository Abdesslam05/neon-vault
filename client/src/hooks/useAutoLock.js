import { useEffect } from 'react';
import useAuth from './useAuth';

const useAutoLock = () => {
  const { user, logout } = useAuth();

  useEffect(() => {
    if (!user?.autoLockMinutes) return undefined;

    let timer;
    const resetTimer = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        logout();
        // eslint-disable-next-line no-alert
        alert('Session locked due to inactivity');
      }, user.autoLockMinutes * 60 * 1000);
    };

    const events = ['mousemove', 'keydown', 'click', 'touchstart'];
    events.forEach((event) => window.addEventListener(event, resetTimer));
    resetTimer();

    return () => {
      clearTimeout(timer);
      events.forEach((event) => window.removeEventListener(event, resetTimer));
    };
  }, [user?.autoLockMinutes, logout]);
};

export default useAutoLock;
