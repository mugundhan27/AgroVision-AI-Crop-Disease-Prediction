import { memo } from 'react';

/**
 * AgricultureBackground.tsx
 * Clean editorial agritech canvas:
 * - Warm alabaster-sage (#f5f7f4) / deep obsidian-forest (#060b08) base
 * - Subtle precision grid lines for clinical agritech feel
 * - Restrained top canopy radial glow
 */
export const AgricultureBackground = memo(function AgricultureBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden select-none z-0"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[#f5f7f4] dark:bg-[#060b08] transition-colors duration-300" />

      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.45] dark:opacity-[0.16]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(6, 78, 59, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(6, 78, 59, 0.04) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Top canopy ambient glow */}
      <div className="absolute -top-48 left-1/2 -translate-x-1/2 w-[1000px] h-[440px] rounded-full bg-gradient-to-b from-emerald-500/[0.09] via-forest-700/[0.04] to-transparent dark:from-emerald-500/[0.10] dark:via-forest-800/[0.06] dark:to-transparent blur-3xl" />

      {/* Bottom right subtle botanical accent */}
      <div className="absolute -bottom-48 -right-32 w-[560px] h-[560px] rounded-full bg-gradient-to-tl from-forest-800/[0.06] via-emerald-400/[0.04] to-transparent dark:from-forest-800/[0.14] dark:to-transparent blur-3xl" />
    </div>
  );
});
