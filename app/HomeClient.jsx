// app/HomeClient.jsx (Client Component)
'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from './components/LanguageProvider';

export default function HomeClient({ slides }) {
  const { isEn } = useLanguage();
  const phrasesWithComma = isEn
    ? ['Inspiration,', 'Passion,', 'A Moment']
    : ['感動を、', '情熱を、', '一瞬を'];
  const phrasesWithoutComma = isEn
    ? ['Inspiration', 'Passion', 'A Moment']
    : ['感動を', '情熱を', '一瞬を'];
  const [visibleCount, setVisibleCount] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const primaryLinks = [
    { href: '/photo', label: isEn ? 'Photo Works' : '写真作品', image: '/photo_image.jpg' },
    { href: '/movie', label: isEn ? 'Movie Works' : '映像作品', image: '/movie-image.jpg' },
  ];
  const renderPrimaryCard = ({ href, label, image }, className) => (
    <Link
      key={href}
      href={href}
      className={`relative group flex items-center justify-center overflow-hidden bg-black ${className}`}
    >
      <Image
        src={image}
        alt=""
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/50 transition-colors duration-300 group-hover:bg-white/80 group-focus-visible:bg-white/80" />
      <span className="relative text-2xl font-semibold tracking-wider text-white transition-colors duration-300 group-hover:text-black group-focus-visible:text-black">
        {label}
      </span>
    </Link>
  );

  // フレーズ表示タイミング
  useEffect(() => {
    if (visibleCount < phrasesWithComma.length) {
      const timer = setTimeout(() => setVisibleCount((c) => c + 1), 600);
      return () => clearTimeout(timer);
    }
  }, [visibleCount, phrasesWithComma.length]);

  // スライドショー切り替え: テキスト全表示後に開始
  useEffect(() => {
    if (visibleCount < phrasesWithComma.length || !slides.length) return;
    const id = setInterval(() => {
      setSlideIndex((i) => (i + 1) % slides.length);
    }, 4000);
    return () => clearInterval(id);
  }, [slides.length, visibleCount, phrasesWithComma.length]);

  return (
    <div className="relative flex flex-col">
      {/* イントロ＆スライドショーセクション */}
      <div className="relative h-screen w-full overflow-hidden">
        <AnimatePresence initial={false} mode="sync">
          {slides.length > 0 && (
            <motion.div
              key={slideIndex}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
            >
              <Image
                src={slides[slideIndex]}
                alt={`iT4P studio showcase ${slideIndex + 1}`}
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* オーバーレイとテキスト */}
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-white overflow-hidden">
          <motion.div className="flex flex-col items-center space-y-4 justify-center sm:flex-row sm:space-x-4 sm:space-y-0 z-10">
            {phrasesWithComma.map((_, idx) => (
              <motion.h1
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={visibleCount > idx ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: idx * 0.25 }}
                className="text-5xl sm:text-7xl font-serif inline-block whitespace-nowrap"
              >
                <span className="sm:hidden">{phrasesWithoutComma[idx]}</span>
                <span className="hidden sm:inline">{phrasesWithComma[idx]}</span>
              </motion.h1>
            ))}
          </motion.div>
          {visibleCount >= phrasesWithComma.length && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="absolute bottom-36 z-10 text-center"
            >
              <div className="text-sm tracking-[0.35em] text-gray-200 sm:text-base">
                {isEn ? 'Representative' : '代表'}　板𠩤豪士
                <span className="ml-2 text-gray-400">（板原豪士）</span>
              </div>
              <div className="mt-2 text-xs tracking-[0.45em] text-gray-400 sm:text-sm">GOSHI ITAHARA</div>
            </motion.div>
          )}

          {visibleCount >= phrasesWithComma.length && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="absolute bottom-16 z-10"
            >
              <svg className="w-16 h-16 text-white animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </motion.div>
          )}
        </div>
      </div>

      {/* Photo/Movie リンクセクション */}
      <div className="relative z-10 flex flex-col md:flex-row h-screen">
        {primaryLinks.map((link) => renderPrimaryCard(link, 'flex-1'))}
      </div>
    </div>
  );
}
