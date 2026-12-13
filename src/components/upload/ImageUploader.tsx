import { useRef, useState, useCallback } from 'react';
import {
  Upload,
  Camera,
  Leaf,
  AlertCircle,
  X,
  Sparkles,
  ImagePlus,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Cpu,
  Globe2,
  FileText,
  ScanSearch,
  CheckCircle2,
  Sun,
  Layers,
} from 'lucide-react';
import { validateImageFile, readFileAsDataUrl } from '../../utils/imageUtils';
import { CameraCapture } from './CameraCapture';
import { useLanguage } from '../../i18n';
import type { TranslationKey } from '../../i18n/types';

interface ImageUploaderProps {
  onImageSelected: (dataUrl: string, isCamera?: boolean) => void;
  disabled?: boolean;
}

const SUPPORTED_CROPS = [
  { nameKey: 'crop_Tomato',    icon: '🍅', models: '10 classes' },
  { nameKey: 'crop_Paddy',     icon: '🌾', models: '6 classes' },
  { nameKey: 'crop_Wheat',     icon: '🌾', models: '4 classes' },
  { nameKey: 'crop_Cotton',    icon: '🌿', models: '6 classes' },
  { nameKey: 'crop_Sugarcane', icon: '🎋', models: '3 classes' },
  { nameKey: 'crop_Groundnut', icon: '🥜', models: '6 classes' },
  { nameKey: 'crop_Sunflower', icon: '🌻', models: '13 classes' },
  { nameKey: 'crop_Turmeric',  icon: '🟡', models: '4 classes' },
  { nameKey: 'crop_Blackgram', icon: '🫘', models: '5 classes' },
  { nameKey: 'crop_Eggplant',  icon: '🍆', models: '7 classes' },
];

export function ImageUploader({ onImageSelected, disabled }: ImageUploaderProps) {
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const [isCamera, setIsCamera] = useState(false);

  const handleFile = useCallback(
    async (file: File) => {
      setError(null);
      const errKey = validateImageFile(file);
      if (errKey) {
        setError(t(errKey as TranslationKey) || errKey);
        return;
      }
      try {
        const dataUrl = await readFileAsDataUrl(file);
        setPreview(dataUrl);
        setIsCamera(false);
      } catch {
        setError(t('err_unexpected'));
      }
    },
    [t]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
      e.target.value = '';
    },
    [handleFile]
  );

  const handleCameraCapture = (dataUrl: string) => {
    setShowCamera(false);
    setPreview(dataUrl);
    setIsCamera(true);
    setError(null);
  };

  const clearPreview = () => {
    setPreview(null);
    setError(null);
  };

  if (showCamera) {
    return (
      <CameraCapture
        onCapture={handleCameraCapture}
        onClose={() => setShowCamera(false)}
      />
    );
  }

  return (
    <div className="relative z-10 py-8 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* ── 1. Asymmetric 12-Column Hero & Diagnostic Studio ── */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column (7 cols): Editorial Value Prop + Telemetry + Pipeline */}
          <div className="lg:col-span-7 space-y-7 animate-fade-in-up">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 bg-white dark:bg-[#0c1510] text-forest-800 dark:text-emerald-300 px-3.5 py-1.5 rounded-full text-xs font-bold border border-[#dce4db] dark:border-[#1f3328] shadow-soft-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{t('hero_badge')}</span>
            </div>

            {/* Display Headline */}
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-black font-display text-slate-900 dark:text-white tracking-tight leading-[1.08]">
                {t('hero_main_heading')}
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed font-medium">
                {t('hero_subtitle_master')}
              </p>
            </div>

            {/* 3-Card Telemetry Strip */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-xl">
              <div className="bento-card p-3.5 sm:p-4">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 mb-1">
                  <Layers size={15} />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Crops
                  </span>
                </div>
                <p className="text-xl sm:text-2xl font-black font-display tabular-nums text-slate-900 dark:text-white">
                  10+
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium truncate">
                  Dedicated Models
                </p>
              </div>

              <div className="bento-card p-3.5 sm:p-4">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 mb-1">
                  <Cpu size={15} />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Pipeline
                  </span>
                </div>
                <p className="text-xl sm:text-2xl font-black font-display text-slate-900 dark:text-white">
                  2-Stage
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium truncate">
                  Crop → Pathology
                </p>
              </div>

              <div className="bento-card p-3.5 sm:p-4">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 mb-1">
                  <Globe2 size={15} />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Locales
                  </span>
                </div>
                <p className="text-xl sm:text-2xl font-black font-display tabular-nums text-slate-900 dark:text-white">
                  23
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium truncate">
                  Indian Languages
                </p>
              </div>
            </div>

            {/* 3-Step Pipeline Strip */}
            <div className="pt-2">
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3">
                Diagnostic Workflow
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/80 dark:bg-[#0c1510]/80 border border-[#e2e8e1] dark:border-[#192920]">
                  <span className="w-7 h-7 rounded-lg bg-forest-50 dark:bg-emerald-950/70 text-forest-800 dark:text-emerald-300 text-xs font-black flex items-center justify-center flex-shrink-0">
                    01
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                      {t('about_feat_quality')}
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                      Blur &amp; leaf OOD check
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/80 dark:bg-[#0c1510]/80 border border-[#e2e8e1] dark:border-[#192920]">
                  <span className="w-7 h-7 rounded-lg bg-forest-50 dark:bg-emerald-950/70 text-forest-800 dark:text-emerald-300 text-xs font-black flex items-center justify-center flex-shrink-0">
                    02
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                      TFLite Inference
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                      Crop &amp; disease score
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/80 dark:bg-[#0c1510]/80 border border-[#e2e8e1] dark:border-[#192920]">
                  <span className="w-7 h-7 rounded-lg bg-forest-50 dark:bg-emerald-950/70 text-forest-800 dark:text-emerald-300 text-xs font-black flex items-center justify-center flex-shrink-0">
                    03
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                      {t('about_feat_pdf')}
                    </p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                      Dosage &amp; AI advisory
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Interactive Diagnostic Dropzone Studio */}
          <div className="lg:col-span-5 animate-fade-in">
            {!preview ? (
              <div
                onDrop={handleDrop}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                className={`bento-card-elevated p-3 sm:p-4 transition-all duration-200 ${
                  isDragging
                    ? 'ring-4 ring-emerald-500/20 border-emerald-500 scale-[1.01]'
                    : 'hover:border-emerald-500/40 dark:hover:border-emerald-600/40'
                } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {/* Studio Top Bar */}
                <div className="flex items-center justify-between px-2 pb-3 mb-3 border-b border-[#e2e8e1] dark:border-[#192920]">
                  <div className="flex items-center gap-2">
                    <ScanSearch size={15} className="text-emerald-600 dark:text-emerald-400" />
                    <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                      {t('upload_card_title')}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-forest-50 dark:bg-emerald-950/70 text-forest-800 dark:text-emerald-300 border border-forest-200/70 dark:border-emerald-800/70">
                    Ready
                  </span>
                </div>

                {/* Calibrated Viewfinder Dropzone */}
                <div
                  className={`relative rounded-2xl border-2 border-dashed p-6 sm:p-8 text-center flex flex-col items-center transition-colors ${
                    isDragging
                      ? 'border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/30'
                      : 'border-slate-200 dark:border-[#1f3328] bg-[#f8faf8] dark:bg-[#08100c]'
                  }`}
                >
                  {/* Viewfinder Corner Reticles */}
                  <span className="absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t-2 border-l-2 border-emerald-500/50 rounded-tl-md pointer-events-none" />
                  <span className="absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t-2 border-r-2 border-emerald-500/50 rounded-tr-md pointer-events-none" />
                  <span className="absolute bottom-2.5 left-2.5 w-3.5 h-3.5 border-b-2 border-l-2 border-emerald-500/50 rounded-bl-md pointer-events-none" />
                  <span className="absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b-2 border-r-2 border-emerald-500/50 rounded-br-md pointer-events-none" />

                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-all duration-200 ${
                      isDragging
                        ? 'bg-emerald-600 text-white scale-105 shadow-glow-green'
                        : 'bg-forest-900 dark:bg-emerald-600 text-white shadow-soft-sm'
                    }`}
                  >
                    {isDragging ? <Leaf size={28} /> : <Upload size={26} />}
                  </div>

                  <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                    {isDragging ? t('drag_drop_title') : t('upload_card_subtitle')}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 font-medium">
                    {t('upload_card_secondary')}
                  </p>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-2.5 w-full mb-5">
                    <button
                      type="button"
                      onClick={() => !disabled && fileInputRef.current?.click()}
                      disabled={disabled}
                      className="w-full h-12 flex items-center justify-center gap-2 px-5 bg-forest-900 hover:bg-forest-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white rounded-xl font-bold text-sm shadow-soft-sm active:scale-[0.98] transition-all disabled:opacity-50"
                      id="upload-image-btn"
                    >
                      <ImagePlus size={17} />
                      <span>{t('btn_upload_image')}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowCamera(true)}
                      disabled={disabled}
                      className="w-full h-11 flex items-center justify-center gap-2 px-5 bg-white dark:bg-[#111e17] hover:bg-slate-100 dark:hover:bg-[#182920] text-slate-800 dark:text-slate-100 border border-[#dce4db] dark:border-[#1f3328] rounded-xl font-bold text-xs sm:text-sm shadow-soft-xs active:scale-[0.98] transition-all disabled:opacity-50"
                      id="take-photo-btn"
                    >
                      <Camera size={16} className="text-emerald-600 dark:text-emerald-400" />
                      <span>{t('btn_take_photo')}</span>
                    </button>
                  </div>

                  {/* Guidelines */}
                  <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 pt-3.5 border-t border-slate-200/70 dark:border-[#192920] w-full">
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 size={12} className="text-emerald-600 dark:text-emerald-400" />
                      JPG, PNG, WEBP ({t('max_size')})
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Sun size={12} className="text-amber-500" />
                      {t('tip_natural_lighting')}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              /* Specimen Preview Confirmation Card */
              <div className="bento-card-elevated overflow-hidden animate-fade-in-up">
                <div className="relative aspect-[4/3] bg-slate-950 overflow-hidden">
                  <img
                    src={preview}
                    alt={t('preview_leaf_ready')}
                    className="w-full h-full object-contain"
                  />

                  <button
                    type="button"
                    onClick={clearPreview}
                    className="absolute top-3 right-3 p-2 rounded-full bg-black/65 hover:bg-rose-600 text-white backdrop-blur-md transition-colors"
                    title={t('cancel')}
                    aria-label={t('cancel')}
                  >
                    <X size={16} />
                  </button>

                  <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-white text-xs font-semibold flex items-center gap-1.5">
                    <Leaf size={12} className="text-emerald-400" />
                    <span>
                      {isCamera ? t('preview_captured_photo') : t('preview_uploaded_file')}
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-forest-800 dark:text-emerald-300 bg-forest-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-forest-200 dark:border-emerald-800">
                      <ShieldCheck size={14} className="text-emerald-600 dark:text-emerald-400" />
                      <span>{t('preview_leaf_ready')}</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mb-5">
                    {t('preview_confirm_desc')}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => onImageSelected(preview, isCamera)}
                      disabled={disabled}
                      className="flex-1 h-12 flex items-center justify-center gap-2 px-5 bg-forest-900 hover:bg-forest-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white rounded-xl font-bold text-sm transition-all shadow-soft-sm active:scale-[0.98] disabled:opacity-50"
                      id="analyze-leaf-btn"
                    >
                      <Sparkles size={16} className="flex-shrink-0" />
                      <span>{t('btn_analyze_leaf')}</span>
                      <ArrowRight size={15} className="flex-shrink-0" />
                    </button>

                    <button
                      type="button"
                      onClick={clearPreview}
                      className="h-12 px-4 bg-slate-100 dark:bg-[#111e17] hover:bg-slate-200 dark:hover:bg-[#182920] text-slate-700 dark:text-slate-200 rounded-xl font-bold text-xs sm:text-sm transition-all active:scale-[0.98] flex items-center justify-center gap-1.5 border border-[#dce4db] dark:border-[#1f3328]"
                    >
                      <RefreshCw size={14} className="flex-shrink-0" />
                      <span>{t('btn_replace_image')}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Error Alert */}
            {error && (
              <div className="mt-4 flex items-center gap-3 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 rounded-2xl p-4 text-rose-700 dark:text-rose-300 animate-fade-in">
                <AlertCircle size={18} className="flex-shrink-0 text-rose-500" />
                <p className="text-xs sm:text-sm font-semibold">{error}</p>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleInputChange}
              className="hidden"
              disabled={disabled}
            />
          </div>
        </section>

        {/* ── 2. Supported Crop Models Bento Grid ── */}
        <section className="space-y-4 animate-fade-in-up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest">
                Model Registry
              </p>
              <h2 className="text-lg sm:text-xl font-black font-display text-slate-900 dark:text-white">
                {t('supported_crops_label')}
              </h2>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <FileText size={14} className="text-emerald-600 dark:text-emerald-400" />
              <span>64+ Disease Classes Covered</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {SUPPORTED_CROPS.map((crop) => (
              <div
                key={crop.nameKey}
                className="bento-card p-3.5 flex items-center gap-3 hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition-all hover:-translate-y-0.5"
              >
                <div className="w-10 h-10 rounded-xl bg-forest-50 dark:bg-emerald-950/60 border border-forest-100 dark:border-emerald-900/60 flex items-center justify-center text-xl flex-shrink-0">
                  {crop.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {t(crop.nameKey as TranslationKey)}
                  </p>
                  <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                    {crop.models}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
