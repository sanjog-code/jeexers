import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface StudioPageProps {
  onNavigateToCustom?: () => void;
}

export const StudioPage: React.FC<StudioPageProps> = ({ onNavigateToCustom }) => {
  const pillars = [
    {
      index: '01',
      title: 'HEAVYWEIGHT COTTON FLEECE',
      detail: 'Constructed from pure 100% cotton fleece across oversized drop-shoulder, tailored slim-fit, and high-waist cropped blocks with a structured double-layer hood.',
    },
    {
      index: '02',
      title: 'SOFT DISCHARGE SCREEN PRINTING',
      detail: 'Artwork binds directly into the cotton grain with breathable discharge and high-density pigment inks — zero stiff plastic vinyl transfers that crack or peel.',
    },
    {
      index: '03',
      title: '1-OF-1 CUSTOM COMMISSIONS',
      detail: 'Use the Custom Hoodies workspace to specify your garment color, silhouette placement, and custom artwork alongside curated anime releases.',
    },
  ];

  return (
    <div className="w-full min-h-[calc(100vh-5rem)] px-4 sm:px-6 py-12 sm:py-20 max-w-5xl mx-auto flex flex-col font-sans space-y-14 sm:space-y-20">
      {/* Editorial Intro */}
      <div className="space-y-4 max-w-2xl">
        <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--text-muted)] block">
          THE JEEXERS STUDIO
        </span>
        <h1 className="text-3xl sm:text-5xl font-hero font-bold tracking-[-0.03em] text-[var(--text-primary)] uppercase leading-[1.06]">
          ANIME APPAREL BUILT TO ARCHIVAL STANDARDS.
        </h1>
        <p className="text-sm text-[var(--text-secondary)] font-sans leading-relaxed max-w-[60ch] pt-1">
          Independent garment engineering pairing heavyweight cotton construction with direct-to-fiber anime illustration.
        </p>
      </div>

      {/* Indexed Specification Rows (No decorative icon boxes / symmetrical card grid) */}
      <div className="border-t border-[var(--border-subtle)] divide-y divide-[var(--border-hairline)]">
        {pillars.map((pillar) => (
          <div
            key={pillar.index}
            className="py-6 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-6 items-baseline"
          >
            <div className="md:col-span-2 font-mono text-xs text-[var(--accent)] tabular-nums font-bold">
              {pillar.index}
            </div>
            <h2 className="md:col-span-4 text-sm font-mono font-bold uppercase tracking-wider text-[var(--text-primary)]">
              {pillar.title}
            </h2>
            <p className="md:col-span-6 text-xs sm:text-sm text-[var(--text-secondary)] font-sans leading-relaxed max-w-[62ch]">
              {pillar.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Studio Visual Specimens */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <img
            src="/images/products/jjk-01-front.jpg"
            alt="Heavyweight washed onyx cotton fleece flat-lay"
            className="w-full h-full object-cover object-center atelier-editorial-img"
          />
        </div>
        <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <img
            src="/images/products/arch-04-model.jpg"
            alt="Custom atelier printed hoodie worn on concrete studio floor"
            className="w-full h-full object-cover object-top atelier-editorial-img"
          />
        </div>
      </div>

      {/* Practical Garment Care & Sizing */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-5">
        <h3 className="text-xs font-mono tracking-[0.2em] uppercase text-[var(--text-primary)] font-bold">
          GARMENT CARE & SIZING
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs sm:text-sm text-[var(--text-secondary)] font-sans leading-relaxed">
          <div className="space-y-1.5">
            <div className="font-mono text-[11px] text-[var(--text-primary)] uppercase font-semibold">
              WASH PROTOCOL
            </div>
            <p>
              Machine wash cold inside-out with mild detergent. Hang dry in shade and avoid high-heat tumble drying to preserve dye tone and print detail.
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="font-mono text-[11px] text-[var(--text-primary)] uppercase font-semibold">
              SILHOUETTE FIT
            </div>
            <p>
              Order your true size for the intended drape across Oversized, Slim Fit, and Cropped silhouettes; size down once on Oversized cuts for a closer shoulder line.
            </p>
          </div>
        </div>
      </div>

      {/* Custom Commission Action */}
      {onNavigateToCustom && (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 sm:p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] gap-4">
          <div className="space-y-1">
            <h4 className="text-base font-hero font-bold uppercase text-[var(--text-primary)]">
              COMMISSION A CUSTOM 1-OF-1 HOODIE
            </h4>
            <p className="text-xs text-[var(--text-secondary)] font-sans">
              Upload custom artwork and lock in your exact palette and placement.
            </p>
          </div>
          <button
            type="button"
            onClick={onNavigateToCustom}
            className="py-3 px-6 text-xs font-mono uppercase font-bold rounded-xl bg-[var(--text-primary)] text-[var(--bg-canvas)] hover:opacity-90 transition-opacity flex items-center gap-1.5 shrink-0"
          >
            <span>OPEN CUSTOM STUDIO</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Contact */}
      <div className="pt-6 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
        <span className="uppercase tracking-widest">DIRECT SUPPORT</span>
        <span className="text-[var(--text-primary)]">support@thejeexers.com • bespoke@thejeexers.com</span>
      </div>
    </div>
  );
};
