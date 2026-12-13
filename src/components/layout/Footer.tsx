import { Sprout, ShieldCheck, Cpu, Globe2, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../i18n';

interface FooterProps {
  onHome: () => void;
  onChat: () => void;
  onHistory: () => void;
  onAbout: () => void;
}

export function Footer({ onHome, onChat, onHistory, onAbout }: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer className="relative z-10 border-t border-[#e2e8e1] dark:border-[#192920] bg-white/90 dark:bg-[#08100c]/95 backdrop-blur-md mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#e2e8e1] dark:border-[#192920]">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-forest-900 dark:bg-emerald-600 flex items-center justify-center text-white shadow-soft-xs">
                <Sprout size={17} />
              </div>
              <span className="text-base font-black font-display tracking-tight text-slate-900 dark:text-white">
                AgroVision <span className="text-emerald-600 dark:text-emerald-400">AI</span>
              </span>
              <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-forest-50 dark:bg-emerald-950/70 text-forest-800 dark:text-emerald-300 border border-forest-200 dark:border-emerald-800">
                v3.2
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
              {t('app_subtitle')}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-2.5">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Platform
            </p>
            <ul className="space-y-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <li>
                <button type="button" onClick={onHome} className="hover:text-forest-800 dark:hover:text-emerald-400 inline-flex items-center gap-1 transition-colors">
                  <span>{t('nav_scan')}</span>
                  <ArrowUpRight size={12} />
                </button>
              </li>
              <li>
                <button type="button" onClick={onChat} className="hover:text-forest-800 dark:hover:text-emerald-400 inline-flex items-center gap-1 transition-colors">
                  <span>{t('nav_chat')}</span>
                  <ArrowUpRight size={12} />
                </button>
              </li>
              <li>
                <button type="button" onClick={onHistory} className="hover:text-forest-800 dark:hover:text-emerald-400 inline-flex items-center gap-1 transition-colors">
                  <span>{t('nav_history')}</span>
                  <ArrowUpRight size={12} />
                </button>
              </li>
              <li>
                <button type="button" onClick={onAbout} className="hover:text-forest-800 dark:hover:text-emerald-400 inline-flex items-center gap-1 transition-colors">
                  <span>{t('nav_about')}</span>
                  <ArrowUpRight size={12} />
                </button>
              </li>
            </ul>
          </div>

          {/* Architecture Highlights */}
          <div className="md:col-span-4 space-y-2.5">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Diagnostic Stack
            </p>
            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
              <div className="flex items-center gap-2">
                <Cpu size={14} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                <span>Two-Stage TFLite Crop &amp; Disease Pipeline</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                <span>TNAU &amp; ICAR Agronomic Guidelines</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe2 size={14} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                <span>22 Scheduled Indian Languages + English</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400 dark:text-slate-500">
          <p>© {new Date().getFullYear()} AgroVision AI. Smart Crop Disease Detection Platform.</p>
          <p>Precision Agriculture Decision Support</p>
        </div>
      </div>
    </footer>
  );
}
