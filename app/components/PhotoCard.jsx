'use client';
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';
import { EXIF_PICK_FIELDS, buildExifInfo } from '../photo/exifFormat';
import useIntersection from './useIntersection';

export default function PhotoCard({
  src,
  thumbnail,
  alt = '',
  exif,
  dateText,
  dateLabel,
  loading = 'lazy',
  priority = false,
  decoding = 'async',
  deferUntilVisible = false,
  enableClientExif = false,
  exifKey,
  onClick,
  onImageLoad,
  onExifResolved,
  preserveAspectRatio = false,
}) {
  const [ref, isVisible] = useIntersection({ threshold: 0.1, rootMargin: '200px' });
  const [resolvedExif, setResolvedExif] = useState(exif || null);
  const attemptedSrcRef = useRef(null);
  const shouldRenderImage = !deferUntilVisible || isVisible;

  useEffect(() => {
    if (exif) {
      setResolvedExif(exif);
    }
  }, [exif]);

  useEffect(() => {
    if (!resolvedExif || !onExifResolved) return;
    const key = exifKey || src;
    onExifResolved(key, resolvedExif);
  }, [resolvedExif, onExifResolved, src, exifKey]);

  useEffect(() => {
    if (!enableClientExif || resolvedExif || !isVisible || !src?.startsWith('/photos/')) return;
    if (attemptedSrcRef.current === src) return;
    attemptedSrcRef.current = src;
    let cancelled = false;

    const loadExif = async () => {
      try {
        const { default: exifr } = await import('exifr');
        const raw = await exifr.parse(src, { pick: EXIF_PICK_FIELDS });
        const info = buildExifInfo(raw);
        if (!cancelled) {
          setResolvedExif(info);
        }
      } catch {
        if (!cancelled) {
          setResolvedExif(null);
        }
      }
    };

    loadExif();

    return () => {
      cancelled = true;
    };
  }, [enableClientExif, resolvedExif, isVisible, src]);

  const shotDate = resolvedExif?.shotDate;
  const displayDate = dateText || shotDate;
  const displayLabel = dateText ? dateLabel : null;
  const hasExif = !!displayDate;

  const handleClick = () => {
    if (onClick) {
      onClick(resolvedExif || null);
    }
  };

  return (
    <div
      ref={ref}
      className={`motion-safe:transition-all motion-safe:duration-500 ease-out ${isVisible ? 'opacity-100' : 'opacity-0 motion-safe:translate-y-4'}`}
    >
      <button
        type="button"
        className={`relative block w-full overflow-hidden bg-black ${preserveAspectRatio ? '' : 'aspect-square'}`}
        onClick={handleClick}
      >
        {shouldRenderImage && (
          <picture className="block">
            {thumbnail && <source type="image/webp" srcSet={thumbnail} />}
            {preserveAspectRatio ? (
              <img
                src={src}
                alt={alt}
                className="block h-auto w-full [aspect-ratio:auto_3/2]"
                loading={loading}
                decoding={decoding}
                fetchPriority={priority ? 'high' : undefined}
                onLoad={onImageLoad}
                onError={onImageLoad}
              />
            ) : (
              <Image
                src={src}
                alt={alt}
                fill
                className="object-cover"
                loading={loading}
                priority={priority}
                decoding={decoding}
                onLoad={onImageLoad}
                onError={onImageLoad}
              />
            )}
          </picture>
        )}
        {hasExif && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent px-2 pb-2 pt-6">
            <div className="text-[11px] text-gray-100 tracking-[0.18em]">
              {displayLabel ? `${displayLabel}: ${displayDate}` : displayDate}
            </div>
          </div>
        )}
      </button>
    </div>
  );
}
