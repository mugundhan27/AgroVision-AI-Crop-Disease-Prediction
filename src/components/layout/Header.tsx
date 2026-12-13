import { useState } from 'react';
import { Moon, Sun, ChevronLeft, History, Menu, X, Info, Camera, Home, Bot } from 'lucide-react';
import { Translator } from '../Translator';
import { useLanguage } from '../../i18n';

interface HeaderProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  showBack?: boolean;
  onBack?: () => void;
  onHistory?: () => void;
  onChat?: () => void;
  onHome?: () => void;
  onScan?: () => void;
  onAbout?: () => void;
  currentView?: string;
  subtitle?: string;
  backendOnline?: boolean;
}

function BrandMark() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className="w-5 h-5" aria-hidden="true">
      <path
        d="M7 25C7 14 14 7 25 7C25 18 18 25 7 25Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 25L18.5 13.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="20.5" cy="11.5" r="2" fill="currentColor" />
    </svg>
  );
}

export function Header({
  darkMode,
  onToggleDarkMode,
  showBack,
  onBack,
  onHistory,
  onChat,
  onHome,
  onScan,
  onAbout,
  currentView,
  subtitle,
  backendOnline,
}: HeaderProps) {
  const { t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (action?: () => void) => {
    setMobileMenuOpen(false);
    if (action) action();
  };

  const navItems = [
    {
      key: 'home',
      label: t('nav_home'),
      icon: Home,
      active: currentView === 'upload' && !showBack,
      onClick: onHome,
    },
    {
      key: 'scan',
      label: t('nav_scan'),
      icon: Camera,
      active: currentView === 'prediction' || currentView === 'analyzing',
      onClick: onScan,
    },
    {
      key: 'chat',
      label: t('nav_chat'),
      icon: Bot,
      active: currentView === 'chat',
      onClick: onChat,
    },
    {
      key: 'history',
      label: t('nav_history'),
      icon: History,
      active: currentView === 'history',
      onClick: onHistory,
    },
    {
      key: 'about',
      label: t('nav_about'),
      icon: Info,
      active: false,
      onClick: onAbout,
    },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/85 dark:bg-[#08100c]/85 backdrop-blur-xl border-b border-[#e2e8e1] dark:border-[#192920] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Left: Back + Brand */}
          <div className="flex items-center gap-3 min-w-0">
            {showBack && (
              <button
                type="button"
                onClick={onBack}
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-[#111e17] hover:bg-slate-200 dark:hover:bg-[#192c22] text-slate-700 dark:text-slate-200 border border-[#e2e8e1] dark:border-[#1f3328] active:scale-95 transition-all flex-shrink-0"
                aria-label={t('back')}
              >
                <ChevronLeft size={18} />
              </button>
            )}

            <button
              type="button"
              onClick={onHome}
              className="flex items-center gap-2.5 text-left group transition-transform active:scale-95"
            >
              <div className="w-9 h-9 rounded-xl bg-forest-900 dark:bg-emerald-600 flex items-center justify-center text-white shadow-soft-sm flex-shrink-0 group-hover:bg-forest-800 dark:group-hover:bg-emerald-500 transition-colors">
                <BrandMark />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-base sm:text-lg font-black font-display tracking-tight text-slate-900 dark:text-white leading-none">
                    AgroVision
                  </span>
                  <span className="px-1.5 py-0.5 rounded-md bg-forest-50 dark:bg-emerald-950/80 text-forest-800 dark:text-emerald-300 border border-forest-200 dark:border-emerald-800/80 text-[10px] font-extrabold tracking-wider uppercase leading-none">
                    AI
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium truncate hidden sm:block mt-0.5">
                  {subtitle ?? t('app_subtitle')}
                </p>
              </div>
            </button>
          </div>

          {/* Center: Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={item.onClick}
                  className={`relative flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    item.active
                      ? 'bg-forest-900 dark:bg-emerald-600 text-white shadow-soft-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-[#111e17]'
                  }`}
                >
                  <Icon size={14} className="flex-shrink-0" />
                  <span className="whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Telemetry, Language, Theme, Mobile Menu */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {typeof backendOnline === 'boolean' && (
              <div
                className={`hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-colors ${
                  backendOnline
                    ? 'bg-emerald-50/80 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border-emerald-200/90 dark:border-emerald-800/70'
                    : 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800'
                }`}
                title={backendOnline ? t('online') : t('offline')}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    backendOnline ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'
                  }`}
                />
                <span>{backendOnline ? t('online') : t('offline')}</span>
              </div>
            )}

            <div className="flex-shrink-0">
              <Translator />
            </div>

            <button
              type="button"
              onClick={onToggleDarkMode}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#111e17] hover:bg-slate-200 dark:hover:bg-[#192c22] text-slate-700 dark:text-slate-200 border border-[#e2e8e1] dark:border-[#1f3328] transition-all active:scale-95"
              aria-label={darkMode ? t('light_mode') : t('dark_mode')}
              title={darkMode ? t('light_mode') : t('dark_mode')}
              id="header-dark-mode-btn"
            >
              {darkMode ? (
                <Sun size={16} className="text-amber-400" />
              ) : (
                <Moon size={16} className="text-slate-700" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="md:hidden p-2.5 rounded-xl bg-slate-100 dark:bg-[#111e17] text-slate-700 dark:text-slate-200 border border-[#e2e8e1] dark:border-[#1f3328] transition-colors"
              aria-label={t('a11y_toggle_menu')}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#e2e8e1] dark:border-[#192920] bg-white dark:bg-[#0c1510] px-4 py-3 space-y-1.5 animate-fade-in">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleNav(item.onClick)}
                className={`w-full min-h-[44px] flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-xs font-bold transition-colors ${
                  item.active
                    ? 'bg-forest-900 dark:bg-emerald-600 text-white'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#14231b]'
                }`}
              >
                <Icon size={16} className={item.active ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
