'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import PhotoCard from '../components/PhotoCard';
import PhotoFilters, { initialFilters, photoYear } from './PhotoFilters';
import { EXIF_PICK_FIELDS, buildExifInfo } from './exifFormat';
import { useLanguage } from '../components/LanguageProvider';

const formatModalDate = (date) => date?.replaceAll('/', '-');

export default function PhotoGrid({ images, highlightImageNames = [] }) {
  const { isEn } = useLanguage();
  const labels = useMemo(() => ({
    loading: isEn ? 'Loading' : '読み込み中',
    photoWork: isEn ? 'Photo work' : '写真作品',
    shotDate: isEn ? 'Date' : '撮影日',
    camera: isEn ? 'Camera' : 'カメラ',
    lens: isEn ? 'Lens' : 'レンズ',
    ss: 'SS',
    iso: 'ISO',
    iris: 'IRIS',
    highlight: 'Highlight',
    highlightDescription: isEn ? 'Featured selection' : 'ピックアップ作品',
    otherWorks: 'Other works',
    otherWorksDescription: isEn ? 'Archive and recent works' : 'その他の作品',
  }), [isEn]);

  const formatIris = (value) => {
    if (value === null || value === undefined) return null;
    const text = String(value).trim();
    if (!text) return null;
    const cleaned = text.replace(/^f\/?/i, '');
    if (!cleaned) return null;
    return `F${cleaned}`;
  };

  const reduceMotion = useReducedMotion();
  const entrance = useMemo(() => {
    const baseEase = [0.16, 1, 0.3, 1];
    return {
      initial: { opacity: 0, y: reduceMotion ? 0 : 16 },
      animate: {
        opacity: 1,
        y: 0,
        transition: { duration: reduceMotion ? 0 : 0.6, ease: baseEase },
      },
    };
  }, [reduceMotion]);

  const exifCacheRef = useRef(new Map());
  const [filters, setFilters] = useState(initialFilters);

  // モーダル表示用
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedSrc, setSelectedSrc] = useState('');
  const [selectedExif, setSelectedExif] = useState(null);
  const [modalImageReady, setModalImageReady] = useState(false);
  const [modalExifReady, setModalExifReady] = useState(false);

  const isFiltered = filters.genre !== 'all' || filters.year !== 'all';
  const results = images.filter((item) =>
    (filters.genre === 'all' || item.genre === filters.genre) &&
    (filters.year === 'all' || photoYear(item) === filters.year)
  );
  const highlightImages = isFiltered ? [] : highlightImageNames
    .map((name) => images.find((item) => item.src === `/photos/${name}`))
    .filter(Boolean);
  const tileImages = isFiltered ? results : results.filter((item) => !highlightImages.includes(item));

  const modalShotDate = selectedExif?.shotDate ? formatModalDate(selectedExif.shotDate) : null;
  const modalCamera = selectedExif?.cameraModel || selectedExif?.camera;
  const modalLens = selectedExif?.lens;
  const modalShutter = selectedExif?.shutterSpeed;
  const modalIso = selectedExif?.iso;
  const modalIris = formatIris(selectedExif?.aperture);
  const modalReady = modalImageReady && modalExifReady;

  const handleOpenModal = (src, exif) => {
    const cachedExif = exif || exifCacheRef.current.get(src) || null;
    setSelectedSrc(src);
    setSelectedExif(cachedExif);
    setModalImageReady(false);
    setModalExifReady(!!exif || exifCacheRef.current.has(src));
    setModalOpen(true);
  };
  const handleCloseModal = () => {
    setSelectedSrc('');
    setSelectedExif(null);
    setModalImageReady(false);
    setModalExifReady(false);
    setModalOpen(false);
  };

  useEffect(() => {
    if (!modalOpen || !selectedSrc || modalExifReady) return;
    let cancelled = false;

    const loadExif = async () => {
      try {
        const { default: exifr } = await import('exifr');
        const raw = await exifr.parse(selectedSrc, { pick: EXIF_PICK_FIELDS });
        const info = buildExifInfo(raw);
        if (!cancelled) {
          exifCacheRef.current.set(selectedSrc, info);
          setSelectedExif(info);
          setModalExifReady(true);
        }
      } catch {
        if (!cancelled) {
          setSelectedExif(null);
          setModalExifReady(true);
        }
      }
    };

    loadExif();

    return () => {
      cancelled = true;
    };
  }, [modalOpen, selectedSrc, modalExifReady]);

  // 外部リンク用
  const handleOpenPost = postUrl => {
    window.open(postUrl, '_blank');
  };

  const getAltText = (item) => {
    if (!item) return labels.photoWork;
    if (item.isLocal) {
      const label = item.exif?.shotDate || item.src?.split('/').pop();
      return label ? `${labels.photoWork} ${label}` : labels.photoWork;
    }
    const label = item.publishedDate;
    return label ? `${labels.photoWork} ${label}` : labels.photoWork;
  };

  const renderGridItem = (item, { cardClassName = '', preserveAspectRatio = false } = {}) => (
    <div key={item.src} className={cardClassName}>
      <PhotoCard
        src={item.src}
        thumbnail={item.thumbnail}
        alt={getAltText(item)}
        exif={item.exif}
        dateText={item.publishedDate}
        loading={preserveAspectRatio ? 'eager' : 'lazy'}
        preserveAspectRatio={preserveAspectRatio}
        onClick={item.isLocal
          ? (resolvedExif) => handleOpenModal(item.src, resolvedExif || item.exif)
          : () => handleOpenPost(item.postUrl)}
      />
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <PhotoFilters images={images} filters={filters} isFiltered={isFiltered} onChange={setFilters} count={results.length} isEn={isEn} />
      <motion.div initial={entrance.initial} animate={entrance.animate}>
        {highlightImages.length > 0 && (
          <section className="mb-14">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-2xl font-semibold md:text-3xl">{labels.highlight}</h2>
              <p className="text-sm text-gray-400">{labels.highlightDescription}</p>
            </div>
            <div className={`grid items-start gap-4 md:grid-cols-2 ${highlightImages.length === 5 ? 'lg:grid-cols-4' : ''}`}>
              {highlightImages.map((item, index) => renderGridItem(item, {
                cardClassName: index === 0 && highlightImages.length === 5 ? 'md:col-span-2 lg:row-span-2' : '',
                preserveAspectRatio: true,
              }))}
            </div>
          </section>
        )}

        {tileImages.length > 0 && (
          <section>
            {highlightImages.length > 0 && (
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-2xl font-semibold md:text-3xl">{labels.otherWorks}</h2>
                <p className="text-sm text-gray-400">{labels.otherWorksDescription}</p>
              </div>
            )}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {tileImages.map((item) => renderGridItem(item))}
            </div>
          </section>
        )}

        {results.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-gray-300">
              {isEn ? 'No photos match these filters.' : '条件に合う写真がありません。'}
            </p>
            <button type="button" className="mt-4 min-h-11 underline underline-offset-4" onClick={() => setFilters(initialFilters)}>
              {isEn ? 'Show all photos' : 'すべての写真を表示'}
            </button>
          </div>
        )}
      </motion.div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70" onClick={handleCloseModal}>
          <figure className="relative flex max-h-[90dvh] w-[90vw] flex-col lg:w-auto lg:max-w-[90vw]" onClick={e => e.stopPropagation()}>
            <button
              onClick={handleCloseModal}
              aria-label="Close"
              className={`absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded bg-gray-700/80 text-white text-2xl leading-none transition-opacity duration-300 ${modalReady ? 'opacity-100' : 'opacity-0 pointer-events-none'} hover:bg-gray-600`}
            >
              &times;
            </button>
            <img
              src={selectedSrc}
              alt=""
              className={`min-h-0 max-h-[90dvh] object-contain transition-opacity duration-300 ${modalReady ? 'opacity-100' : 'opacity-0'}`}
              onLoad={() => setModalImageReady(true)}
              onError={() => setModalImageReady(true)}
            />
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center gap-3 transition-opacity duration-300 ${
                modalReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
              aria-hidden={modalReady}
            >
              <div className="text-[11px] uppercase tracking-[0.45em] text-gray-200">{labels.loading}</div>
              <div className="h-px w-28 overflow-hidden bg-white/25">
                <div className="h-px w-1/2 bg-white/80 animate-pulse" />
              </div>
            </div>
            {selectedExif && modalReady && (
              <figcaption className="flex shrink-0 flex-wrap gap-x-4 gap-y-1 bg-black/90 px-4 py-3 text-xs leading-relaxed text-gray-100 [overflow-wrap:anywhere] lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:gap-y-2 lg:bg-transparent lg:bg-gradient-to-t lg:from-black/80 lg:via-black/50 lg:to-transparent lg:pb-4 lg:pt-10">
                {modalShotDate && <span>{labels.shotDate}：{modalShotDate}</span>}
                {modalCamera && <span>{labels.camera}：{modalCamera}</span>}
                {modalLens && <span>{labels.lens}：{modalLens}</span>}
                {modalShutter && <span>{labels.ss}：{modalShutter}</span>}
                {modalIso && <span>{labels.iso}：{modalIso}</span>}
                {modalIris && <span>{labels.iris}：{modalIris}</span>}
              </figcaption>
            )}
          </figure>
        </div>
      )}
    </div>
  );
}
