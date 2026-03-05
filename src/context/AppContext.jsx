import { createContext, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [attempts, setAttempts] = useLocalStorage('km_attempts', []);
  const [settings, setSettings] = useLocalStorage('km_settings', { anthropicApiKey: '' });

  const saveAttempt = useCallback((attempt) => {
    setAttempts(prev => [attempt, ...prev]);
  }, [setAttempts]);

  const saveSettings = useCallback((newSettings) => {
    setSettings(newSettings);
  }, [setSettings]);

  return (
    <AppContext.Provider value={{ attempts, settings, saveAttempt, saveSettings }}>
      {children}
    </AppContext.Provider>
  );
}
