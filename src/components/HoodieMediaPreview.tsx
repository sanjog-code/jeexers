import React from 'react';
import type { HoodieItem } from '../data/products';
import { ProceduralHoodie } from './ProceduralHoodie';

interface HoodieMediaPreviewProps {
  hoodie: HoodieItem;
  colorKey?: string;
  view?: 'front' | 'back';
  size?: number | string;
  className?: string;
  imgClassName?: string;
  showBacklight?: boolean;
  priority?: boolean;
}

/**
 * Renders the real concrete flat-lay product photography when available,
 * falling back to ProceduralHoodie for bespoke/custom-uploaded pieces.
 */
export const HoodieMediaPreview: React.FC<HoodieMediaPreviewProps> = ({
  hoodie,
  colorKey,
  view = 'back',
  size = '100%',
  className = '',
  imgClassName = '',
  showBacklight = true,
  priority = false,
}) => {
  const useStudioPhoto =
    Boolean(hoodie.backImage) &&
    !hoodie.customArtworkUrl &&
    view === 'back' &&
    (!colorKey || colorKey === hoodie.defaultColor);

  if (useStudioPhoto && hoodie.backImage) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] ${className}`}
      >
        <img
          src={hoodie.backImage}
          alt={`${hoodie.series} ${hoodie.name} back flat-lay`}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className={`w-full h-full object-cover object-center ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <ProceduralHoodie
      colorKey={colorKey || hoodie.defaultColor}
      graphicType={hoodie.graphicType}
      customImage={hoodie.customArtworkUrl}
      silhouette={hoodie.silhouette || 'oversized'}
      customPosition={hoodie.graphicPosition}
      view={view}
      size={size}
      className={className}
      showBacklight={showBacklight}
      hasFrontDesign={hoodie.hasFrontDesign}
    />
  );
};
