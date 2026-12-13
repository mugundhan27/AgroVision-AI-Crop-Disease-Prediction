import { useEffect, useState, useMemo } from 'react';
import { History, RefreshCw, Leaf, Search, Microscope, TrendingUp, AlertTriangle, X } from 'lucide-react';
import { getSessionHistory } from '../../services/supabaseService';
import type { PredictionHistoryEntry } from '../../types';
import { HistoryCard } from './HistoryCard';
import { useLanguage } from '../../i18n';

interface HistoryPageProps {
  sessionId: string;
  onBack: () => void;
}

type StatusFilter = 'all' | 'diseased' | 'healthy';

function HistorySkeleton() {
  return (
    <div className="space-y-3">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="bg-white dark:bg-[#111c16] rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 flex items-start gap-4 animate-pulse shadow-soft-xs"
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <div className="w-12 h-12 rounded-2xl bg-slate-200 dark:bg-slate-800 flex-shrink-0" />
          <div className="flex-1 space-y-2.5">
            <div className="h-4 rounded-xl bg-slate-200 dark:bg-slate-800 w-1/3" />
            <div className="h-3 rounded-xl bg-slate-200 dark:bg-slate-800 w-1/2" />
            <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyState({ onBack }: { onBack: () => void }) {
  const { t } = useLanguage();
  return (
    <div className="bg-white dark:bg-[#111c16] rounded-3xl border border-slate-200/90 dark:border-slate-800 p-10 text-center flex flex-col items-center justify-center shadow-soft-xl animate-fade-in-up">
      <div className="w-16 h-16 bg-forest-50 dark:bg-emerald-950/60 border border-forest-200 dark:border-emerald-800 rounded-2xl flex items-center justify-center mb-5 text-forest-800 dark:text-emerald-400 shadow-soft-xs">
        <Leaf size={30} />
      </div>
      <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white mb-2">
        {t('history_empty_title')}
      </h3>
      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-8 max-w-xs leading-relaxed font-medium">
        {t('history_empty_desc')}
      </p>
      <button
        type="button"
        onClick={onBack}
        className="h-11 px-6 bg-forest-800 hover:bg-forest-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white rounded-xl font-bold text-xs sm:text-sm shadow-soft-sm active:scale-95 transition-all flex items-center gap-2"
        id="history-scan-now-btn"
      >
        <Leaf size={16} />
        <span>{t('history_scan_now')}</span>
      </button>
    </div>
  );
}

export function HistoryPage({ sessionId, onBack }: HistoryPageProps) {
  const { t, translateCrop, translateDisease } = useLanguage();
  const [entries, setEntries] = useState<PredictionHistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getSessionHistory(sessionId, 50);
      setEntries(data);
    } catch {
      setError(t('history_failed_load'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [sessionId]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((entry) => {
      const isHealthy = entry.disease_name.toLowerCase() === 'healthy';
      if (statusFilter === 'healthy' && !isHealthy) return false;
      if (statusFilter === 'diseased' && isHealthy) return false;
      if (!q) return true;
      const cropMatch =
        entry.crop_name.toLowerCase().includes(q) ||
        translateCrop(entry.crop_name).toLowerCase().includes(q);
      const diseaseMatch =
        entry.disease_name.toLowerCase().includes(q) ||
        translateDisease(entry.disease_name).toLowerCase().includes(q);
      return cropMatch || diseaseMatch;
    });
  }, [entries, searchQuery, statusFilter, translateCrop, translateDisease]);

  const avgConfidence =
    entries.length > 0
      ? (
          entries.reduce((s, e) => s + (e.disease_confidence || e.crop_confidence || 0), 0) /
          entries.length
        ).toFixed(0)
      : '0';

  const diseasesFound = entries.filter((e) => e.disease_name.toLowerCase() !== 'healthy').length;

  return (
    <div className="relative z-10 pb-16 pt-6 sm:pt-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between gap-3 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-forest-800 dark:bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-soft-sm flex-shrink-0">
              <History size={21} />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black font-display text-slate-900 dark:text-white leading-tight">
                {t('history_title')}
              </h2>
              {!loading && entries.length > 0 && (
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  {entries.length} {t('history_scans')}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={load}
            disabled={loading}
            className="p-2.5 rounded-xl bg-white dark:bg-[#111c16] border border-slate-200/90 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all shadow-soft-xs disabled:opacity-50 active:scale-95"
            aria-label={t('a11y_refresh_history')}
            id="history-refresh-btn"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>

        {/* Aggregate Stats Cards */}
        {!loading && entries.length > 0 && (
          <div className="grid grid-cols-3 gap-3 sm:gap-4 animate-fade-in-up">
            <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111c16] border border-slate-200/90 dark:border-slate-800 shadow-soft-xs flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-forest-50 dark:bg-emerald-950/60 border border-forest-200/70 dark:border-emerald-800/70 flex items-center justify-center text-forest-800 dark:text-emerald-400 flex-shrink-0">
                <Microscope size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-lg sm:text-xl font-black font-display tabular-nums text-slate-900 dark:text-white leading-none">
                  {entries.length}
                </p>
                <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-1 truncate">
                  {t('history_scans')}
                </p>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111c16] border border-slate-200/90 dark:border-slate-800 shadow-soft-xs flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/70 dark:border-emerald-800/70 flex items-center justify-center text-emerald-600 dark:text-emerald-400 flex-shrink-0">
                <TrendingUp size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-lg sm:text-xl font-black font-display tabular-nums text-emerald-600 dark:text-emerald-400 leading-none">
                  {avgConfidence}%
                </p>
                <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-1 truncate">
                  {t('history_avg_confidence')}
                </p>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111c16] border border-slate-200/90 dark:border-slate-800 shadow-soft-xs flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200/70 dark:border-amber-800/70 flex items-center justify-center text-amber-600 dark:text-amber-400 flex-shrink-0">
                <AlertTriangle size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-lg sm:text-xl font-black font-display tabular-nums text-amber-600 dark:text-amber-400 leading-none">
                  {diseasesFound}
                </p>
                <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-1 truncate">
                  {t('history_diseases_found')}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Search & Filter Bar */}
        {!loading && entries.length > 0 && (
          <div className="flex flex-col sm:flex-row gap-3 animate-fade-in">
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by crop or disease..."
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white dark:bg-[#111c16] border border-slate-200/90 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  aria-label={t('close')}
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 bg-white dark:bg-[#111c16] p-1 rounded-xl border border-slate-200/90 dark:border-slate-800">
              {(['all', 'diseased', 'healthy'] as StatusFilter[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setStatusFilter(f)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                    statusFilter === f
                      ? 'bg-forest-800 dark:bg-emerald-600 text-white shadow-soft-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Content States */}
        {loading && <HistorySkeleton />}

        {!loading && error && (
          <div className="p-6 rounded-3xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-center animate-fade-in">
            <AlertTriangle size={28} className="mx-auto text-rose-500 mb-2" />
            <p className="text-sm font-bold text-rose-800 dark:text-rose-200 mb-1">{t('error')}</p>
            <p className="text-xs text-rose-600 dark:text-rose-400 mb-4">{error}</p>
            <button
              type="button"
              onClick={load}
              className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-soft-sm"
              id="history-retry-btn"
            >
              {t('retry')}
            </button>
          </div>
        )}

        {!loading && !error && entries.length === 0 && <EmptyState onBack={onBack} />}

        {!loading && !error && entries.length > 0 && (
          <div className="space-y-4">
            {filteredEntries.length === 0 ? (
              <div className="bento-card p-8 text-center">
                <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                  No matching scans found
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Try clearing your search query or switching the filter.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredEntries.map((entry, i) => (
                  <HistoryCard key={entry.id} entry={entry} index={i} />
                ))}
              </div>
            )}

            <p className="text-center text-xs text-slate-400 dark:text-slate-500 pt-2 font-medium">
              {t('history_showing_last')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
