'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { DASHBOARD_LOCALE_KEY, dashboardMessage, dashboardText, validLocale } from './messages.js';

const DashboardLanguage = createContext(null);
export const useDashboardLanguage = () => useContext(DashboardLanguage);

export function DashboardLanguageProvider({ children }) {
  const [locale, updateLocale] = useState('es');
  useEffect(() => {
    try { updateLocale(validLocale(localStorage.getItem(DASHBOARD_LOCALE_KEY))); } catch { /* Use Spanish. */ }
    const sync = event => { if (event.key === DASHBOARD_LOCALE_KEY) updateLocale(validLocale(event.newValue)); };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);
  const setLocale = value => {
    const next = validLocale(value);
    updateLocale(next);
    try { localStorage.setItem(DASHBOARD_LOCALE_KEY, next); } catch { /* Selection still works for this visit. */ }
  };
  return <DashboardLanguage.Provider value={{ locale, setLocale, t: (key, values) => dashboardText(locale, key, values), translateMessage: message => dashboardMessage(locale, message) }}>{children}</DashboardLanguage.Provider>;
}
