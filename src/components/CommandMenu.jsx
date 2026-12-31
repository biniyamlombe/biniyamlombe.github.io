import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Coffee,
  Copy,
  FileText,
  Github,
  GraduationCap,
  Hash,
  Linkedin,
  Monitor,
  Moon,
  Search,
  Sun,
  Twitter,
} from 'lucide-react';
import { site } from '../data/site';

const SECTION_ITEMS = [
  { id: 'sec-work', group: 'Sections', label: 'Selected work', href: '#work', Icon: Hash },
  { id: 'sec-oss', group: 'Sections', label: 'Open source', href: '#open-source', Icon: Hash },
  { id: 'sec-exp', group: 'Sections', label: 'Experience', href: '#experience', Icon: Hash },
  { id: 'sec-int', group: 'Sections', label: 'Interests', href: '#interests', Icon: Hash },
  { id: 'sec-edu', group: 'Sections', label: 'Education', href: '#education', Icon: Hash },
  { id: 'sec-hon', group: 'Sections', label: 'Honors & certifications', href: '#honors', Icon: Hash },
  { id: 'sec-lead', group: 'Sections', label: 'Leadership & volunteering', href: '#leadership', Icon: Hash },
  { id: 'sec-news', group: 'Sections', label: 'News', href: '#news', Icon: Hash },
  { id: 'sec-teach', group: 'Sections', label: 'Teaching', href: '#teaching', Icon: Hash },
  { id: 'sec-serv', group: 'Sections', label: 'Service', href: '#service', Icon: Hash },
  { id: 'sec-beyond', group: 'Sections', label: 'Beyond work', href: '#beyond-work', Icon: Hash },
];

const PROFILE_ICONS = {
  github: Github,
  linkedin: Linkedin,
  scholar: GraduationCap,
  twitter: Twitter,
};

function applyTheme(next) {
  localStorage.setItem('theme', next);
  document.documentElement.setAttribute('data-theme', next);
  const current = document.querySelector('meta[name="theme-color"][data-override]');
  if (next === 'system') {
    current?.remove();
  } else {
    const meta = current ?? document.createElement('meta');
    meta.name = 'theme-color';
    meta.setAttribute('data-override', '');
    meta.content = next === 'dark' ? '#0a0a0b' : '#ffffff';
    if (!current) document.head.appendChild(meta);
  }
  window.dispatchEvent(new CustomEvent('portfolio-theme-change', { detail: next }));
}

/**
 * Accessible keyboard-first Command Palette (⌘K / Ctrl+K) with
 * focus restoration, focus trap, and aria-activedescendant support.
 */
const CommandMenu = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const items = useMemo(() => {
    const cv = site.contacts.find((c) => c.icon === 'cv');
    const coffee = site.contacts.find((c) => c.icon === 'coffee');
    const profiles = site.contacts
      .filter((c) => Object.prototype.hasOwnProperty.call(PROFILE_ICONS, c.icon))
      .map((c) => ({
        id: `prof-${c.icon}`,
        group: 'Profiles',
        label: c.name,
        href: c.href,
        external: true,
        Icon: PROFILE_ICONS[c.icon],
      }));

    const actions = [
      {
        id: 'act-email',
        group: 'Actions',
        label: copied ? 'Email copied' : `Copy email (${site.email})`,
        Icon: copied ? Check : Copy,
        action: async () => {
          try {
            await navigator.clipboard.writeText(site.email);
            setCopied(true);
            setTimeout(() => {
              setCopied(false);
              onClose();
            }, 650);
          } catch {
            window.location.href = `mailto:${site.email}`;
            onClose();
          }
        },
      },
      ...(cv
        ? [
            {
              id: 'act-cv',
              group: 'Actions',
              label: 'Open Resume / CV',
              href: cv.href,
              external: true,
              Icon: FileText,
            },
          ]
        : []),
      ...(coffee
        ? [
            {
              id: 'act-coffee',
              group: 'Actions',
              label: 'Book a coffee chat',
              href: coffee.href,
              external: true,
              Icon: Coffee,
            },
          ]
        : []),
      {
        id: 'theme-light',
        group: 'Theme',
        label: 'Switch to Light theme',
        Icon: Sun,
        action: () => {
          applyTheme('light');
          onClose();
        },
      },
      {
        id: 'theme-dark',
        group: 'Theme',
        label: 'Switch to Dark theme',
        Icon: Moon,
        action: () => {
          applyTheme('dark');
          onClose();
        },
      },
      {
        id: 'theme-system',
        group: 'Theme',
        label: 'Use System theme',
        Icon: Monitor,
        action: () => {
          applyTheme('system');
          onClose();
        },
      },
    ];

    return [...actions, ...SECTION_ITEMS, ...profiles];
  }, [copied, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  const safeIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;
  const activeOptionId = filtered[safeIndex] ? `cmd-opt-${filtered[safeIndex].id}` : undefined;

  useEffect(() => {
    if (!open) return undefined;
    const previouslyFocused = document.activeElement;
    inputRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevOverflow;
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      }
    };
  }, [open]);

  useEffect(() => {
    if (!open || !activeOptionId || !listRef.current) return;
    const el = listRef.current.querySelector(`#${activeOptionId}`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [open, activeOptionId]);

  if (!open) return null;

  const runItem = (item) => {
    if (!item) return;
    if (item.action) {
      item.action();
      return;
    }
    if (item.external) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
      onClose();
      return;
    }
    if (item.href?.startsWith('#')) {
      const target = document.querySelector(item.href);
      onClose();
      target?.scrollIntoView();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'Tab') {
      // Keep focus trapped inside the dialog while open.
      e.preventDefault();
      inputRef.current?.focus();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0,
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      runItem(filtered[safeIndex]);
    }
  };

  return (
    <div
      className="cmd-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="cmd-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Quick navigation"
        onKeyDown={handleKeyDown}
      >
        <div className="cmd-input-row">
          <Search size={15} strokeWidth={1.85} className="cmd-search-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-listbox"
            aria-activedescendant={activeOptionId}
            aria-autocomplete="list"
            className="cmd-input"
            placeholder="Jump to section, copy email, switch theme..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            aria-label="Search commands"
          />
          <kbd className="cmd-kbd">Esc</kbd>
        </div>

        <ul
          id="cmd-listbox"
          ref={listRef}
          className="cmd-list"
          role="listbox"
          aria-label="Commands"
        >
          {filtered.length === 0 ? (
            <li className="cmd-empty" role="status">
              No matching commands.
            </li>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.Icon;
              const isSelected = idx === safeIndex;
              return (
                <li
                  key={item.id}
                  id={`cmd-opt-${item.id}`}
                  role="option"
                  aria-selected={isSelected}
                  className={`cmd-item${isSelected ? ' is-selected' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => runItem(item)}
                >
                  <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span className="cmd-item-label">{item.label}</span>
                  <span className="cmd-item-group">{item.group}</span>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
};

export default CommandMenu;
