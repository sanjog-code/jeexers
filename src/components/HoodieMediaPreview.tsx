import React from 'react';
import type { HoodieItem } from '../data/products';
import { ProceduralHoodie } from './ProceduralHoodie';

interface HoodieMediaPreviewProps {
  hoodie: HoodieItem;
  colorKey?: string;
  view?: 'front' | 'back' | 'model';
  size?: number | string;
  className?: string;
  imgClassName?: string;
  showBacklight?: boolean;
  priority?: boolean;
}

/**
 * Renders the real concrete flat-lay / model studio photography when available,
 * falling back to ProceduralHoodie for bespoke/custom-uploaded pieces or alternate colorways.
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
  const isDefaultColor = !colorKey || colorKey === hoodie.defaultColor;
  const studioSrc =
    view === 'front'
      ? hoodie.frontImage
      : view === 'model'
      ? hoodie.modelImage
      : hoodie.backImage;

  const useStudioPhoto = Boolean(studioSrc) && !hoodie.customArtworkUrl && isDefaultColor;

  if (useStudioPhoto && studioSrc) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] ${className}`}
      >
        <img
          src={studioSrc}
          alt={`${hoodie.series} ${hoodie.name} ${view} view`}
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
      view={view === 'front' ? 'front' : 'back'}
      size={size}
      className={className}
      showBacklight={showBacklight}
      hasFrontDesign={hoodie.hasFrontDesign}
    />
  );
};
