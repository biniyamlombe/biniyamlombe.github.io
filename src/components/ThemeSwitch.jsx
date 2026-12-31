import { useEffect, useState } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';

const STORAGE_KEY = 'theme';
const OPTIONS = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'system', label: 'System', Icon: Monitor },
];

const readTheme = () => {
  const value = document.documentElement.getAttribute('data-theme');
  return value === 'dark' || value === 'system' ? value : 'light';
};

const syncThemeColor = (theme) => {
  const current = document.querySelector('meta[name="theme-color"][data-override]');
  if (theme === 'system') {
    current?.remove();
    return;
  }

  const meta = current ?? document.createElement('meta');
  meta.name = 'theme-color';
  meta.setAttribute('data-override', '');
  meta.content = theme === 'dark' ? '#0a0a0b' : '#ffffff';
  if (!current) document.head.appendChild(meta);
};

const ThemeSwitch = () => {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    const sync = (e) => {
      if (e.detail) setTheme(e.detail);
    };
    window.addEventListener('portfolio-theme-change', sync);
    return () => window.removeEventListener('portfolio-theme-change', sync);
  }, []);

  const choose = (next) => {
    setTheme(next);
    localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.setAttribute('data-theme', next);
    syncThemeColor(next);
  };

  return (
    <fieldset className="theme-switch">
      <legend className="sr-only">Color scheme</legend>
      {OPTIONS.map((option) => {
        const Icon = option.Icon;
        return (
          <label key={option.value} title={option.label}>
            <input
              type="radio"
              name="theme"
              value={option.value}
              checked={theme === option.value}
              onChange={() => choose(option.value)}
            />
            <Icon size={14} strokeWidth={1.85} aria-hidden="true" />
            <span className="sr-only">{option.label}</span>
          </label>
        );
      })}
    </fieldset>
  );
};

export default ThemeSwitch;
