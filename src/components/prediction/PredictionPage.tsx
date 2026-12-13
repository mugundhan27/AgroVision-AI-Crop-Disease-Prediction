import { useMemo } from 'react';
import { FlaskConical } from 'lucide-react';
import type { PredictionResult, FertilizerRecommendation, DiseaseInfo } from '../../types';
import { CropDiseaseCard } from './CropDiseaseCard';
import { FertilizerCard } from './FertilizerCard';
import { DiseaseInfoCard } from './DiseaseInfoCard';
import { RecoveryCard } from './RecoveryCard';
import { ActionBar } from './ActionBar';
import { saveRating } from '../../services/supabaseService';
import { getFertilizerRecommendations } from '../../services/fertilizerService';
import { useLanguage } from '../../i18n';

interface PredictionPageProps {
  prediction: PredictionResult;
  fertilizers: FertilizerRecommendation[];
  diseaseInfo: DiseaseInfo | null;
  imageDataUrl: string;
  sessionId: string;
  onStartChat: () => void;
  onReset: () => void;
  onDownload: () => void;
}

export function PredictionPage({
  prediction,
  diseaseInfo,
  imageDataUrl,
  sessionId,
  onStartChat,
  onReset,
  onDownload,
}: PredictionPageProps) {
  const { t, language } = useLanguage();

  const activeFertilizers = useMemo(() => {
    return getFertilizerRecommendations(prediction.crop, prediction.disease, language);
  }, [prediction.crop, prediction.disease, language]);

  const handleRate = async (rating: number) => {
    const primaryFertilizer =
      prediction.fertilizer ?? activeFertilizers[0]?.name ?? 'General Bio Fertilizer';
    await saveRating(sessionId, prediction.crop, prediction.disease, primaryFertilizer, rating);
  };

  return (
    <div className="relative z-10 pb-36 pt-6 sm:pt-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
        {/* 1. Full-Width Diagnostic Identity Banner */}
        <CropDiseaseCard prediction={prediction} imageDataUrl={imageDataUrl} />

        {/* 2. 12-Column Bento Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Main Column (7 cols): Disease Intelligence + Treatment */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <DiseaseInfoCard
              diseaseInfo={diseaseInfo}
              isLoading={!diseaseInfo}
              crop={prediction.crop}
              disease={prediction.disease}
            />

            {activeFertilizers.length > 0 && (
              <div className="bento-card-elevated overflow-hidden animate-fade-in-up">
                <div className="p-6 sm:p-7 pb-4 border-b border-[#e2e8e1] dark:border-[#192920] bg-[#f8faf8] dark:bg-[#08100c] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-forest-900 dark:bg-emerald-600 flex items-center justify-center text-white shadow-soft-xs">
                      <FlaskConical size={18} />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-black font-display text-slate-900 dark:text-white leading-tight">
                        {t('treatment_recommendations')}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        {t('fertilizer_section_subtitle')}
                      </p>
                    </div>
                  </div>

                  <span className="text-[11px] font-bold text-forest-800 dark:text-emerald-300 bg-forest-50 dark:bg-emerald-950/80 px-3 py-1 rounded-full border border-forest-200 dark:border-emerald-800">
                    {activeFertilizers.length} {t('options_count')}
                  </span>
                </div>

                <div className="p-5 sm:p-7 space-y-4">
                  {activeFertilizers.map((f, i) => (
                    <FertilizerCard key={`${f.name}-${i}`} fertilizer={f} index={i} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar Column (5 cols): Recovery & Preventive Protocol */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            {diseaseInfo && (
              <RecoveryCard
                diseaseInfo={diseaseInfo}
                severity={prediction.severity}
                disease={prediction.disease}
              />
            )}
          </div>
        </div>
      </div>

      {/* Sticky Action Dock */}
      <ActionBar
        onChat={onStartChat}
        onReset={onReset}
        onDownload={onDownload}
        onRate={handleRate}
      />
    </div>
  );
}
