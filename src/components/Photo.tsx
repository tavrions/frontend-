import type { PhotoSet } from '../data/images';

/** Responsive photo: AVIF first, WebP fallback. */
export function Photo({
  photo,
  sizes,
  alt,
  priority = false,
}: {
  photo: PhotoSet;
  sizes: string;
  alt: string;
  /** true for the main image above the fold (loads first, not lazily). */
  priority?: boolean;
}) {
  return (
    <picture>
      <source type="image/avif" srcSet={photo.avifSrcSet} sizes={sizes} />
      <img
        src={photo.src}
        srcSet={photo.srcSet}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </picture>
  );
}
