"use client";

import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "../components/LanguageProvider";
import useIntersection from "../components/useIntersection";

/**
 * MovieWorksページ
 * - 一覧は区切り線で分ける
 * - 余裕がある場合は2段組で表示
 * - 日付を「タイトルの上」に表示 (小文字)
 */

export default function MovieClient() {
  const { isEn } = useLanguage();
  const featured = isEn
    ? {
        date: "2025/06/11",
        title: "UNIKP 2025 Vol.12 Kanto Qualifier",
        embedUrl: "https://player.vimeo.com/video/1092752130?h=d5733889f3&title=0&byline=0&portrait=0",
        caption: "Digest video of UNIKP 2025 Vol.12 Kanto Qualifier (2025/6/11). Filming and editing by iT4P studio.",
      }
    : {
        date: "2025/06/11",
        title: "UNIKP 2025 Vol.12 関東予選",
        embedUrl: "https://player.vimeo.com/video/1092752130?h=d5733889f3&title=0&byline=0&portrait=0",
        caption: "2025/6/11に行われた「UNIKP 2025 Vol.12 関東予選」のダイジェスト映像です。撮影と編集を担当しています。",
      };

  // タイトル + 日付 + 埋め込み(動画/画像) + caption
  const items = isEn
    ? [
        {
          date: "2025/09/21",
          title: "UNIDOL 2025 Summer — Repêchage Digest",
          type: "video",
          embedUrl: "https://www.youtube.com/embed/P5tR6ST3dR4?si=3nkruc-4jUoRjokO",
          caption: "Filming, recording, and editing for the UNIDOL 2025 Summer repêchage.",
        },
        {
          date: "2025/09/20",
          title: "UNIDOL 2025 Summer — Finals Digest",
          type: "video",
          embedUrl: "https://www.youtube.com/embed/pTAHd5M2i48?si=BFFTlwuUIpR2LnYV",
          caption: "Filming, recording, and editing for the finals digest.",
        },
        {
          date: "2025/03/19",
          title: "Dance Performance Recording",
          type: "image",
          embedUrl: "/images/mw/mw2.JPG",
          caption: "Direction, filming, switching, and editing.",
        },
        {
          date: "2025/02",
          title: "Medical Facility Intro Video",
          type: "image",
          embedUrl: "/images/mw/mw1.JPG",
          caption: "Planning, filming, audio, and editing.",
        },
        {
          date: "2024/09/14",
          title: "A Cappella Concert Streaming",
          type: "image",
          embedUrl: "/images/mw/mw3.JPG",
          caption: "Direction, filming, switching, and stream management.",
        },
        {
          date: "2024/08/03",
          title: "Sports Event Recording",
          type: "image",
          embedUrl: "/images/mw/mw6.JPG",
          caption: "Direction, filming, and switching.",
        },
        {
          date: "2024/06/06",
          title: "Sports Event Recording",
          type: "image",
          embedUrl: "/images/mw/mw7.JPG",
          caption: "Direction, filming, and switching.",
        },
        {
          date: "2024/03/18",
          title: "Dance Performance Recording",
          type: "image",
          embedUrl: "/images/mw/mw4.JPG",
          caption: "Direction, filming, switching, and editing.",
        },
        {
          date: "2024/01/14",
          title: "Karate Dojo Demonstration",
          type: "image",
          embedUrl: "/images/mw/mw5.JPG",
          caption: "Filming and editing.",
        },
        {
          date: "2022/11/05",
          title: "Sohosai Festival Digest (University of Tsukuba)",
          type: "video",
          embedUrl: "https://www.youtube.com/embed/P9fxQRrqruE?si=BnHQEcHvkJzbSXzq",
          caption: "Filming, CG, and animation.",
        },
      ]
    : [
        {
          date: "2025/09/21",
          title: "UNIDOL25夏 敗者復活戦 Digest",
          type: "video",
          embedUrl: "https://www.youtube.com/embed/P5tR6ST3dR4?si=3nkruc-4jUoRjokO",
          caption: "UNIDOL25夏の敗者復活戦を撮影・収録・編集",
        },
        {
          date: "2025/09/20",
          title: "UNIDOL25夏 決勝戦 Digest",
          type: "video",
          embedUrl: "https://www.youtube.com/embed/pTAHd5M2i48?si=BFFTlwuUIpR2LnYV",
          caption: "UNIDOL25夏 決勝戦映像を撮影・収録・編集",
        },
        {
          date: "2025/03/19",
          title: "ダンス公演 収録",
          type: "image",
          embedUrl: "/images/mw/mw2.JPG",
          caption: "ディレクション・撮影・SW・編集を担当",
        },
        {
          date: "2025/02",
          title: "医療関連施設 紹介動画制作",
          type: "image",
          embedUrl: "/images/mw/mw1.JPG",
          caption: "構成・撮影・音響・編集を担当",
        },
        {
          date: "2024/09/14",
          title: "アカペラ公演 配信・収録",
          type: "image",
          embedUrl: "/images/mw/mw3.JPG",
          caption: "ディレクション・撮影・SW・配信管理を担当",
        },
        {
          date: "2024/08/03",
          title: "スポーツイベント 収録",
          type: "image",
          embedUrl: "/images/mw/mw6.JPG",
          caption: "ディレクション・撮影・SWを担当",
        },
        {
          date: "2024/06/06",
          title: "スポーツイベント 収録",
          type: "image",
          embedUrl: "/images/mw/mw7.JPG",
          caption: "ディレクション・撮影・SWを担当",
        },
        {
          date: "2024/03/18",
          title: "ダンス公演 収録",
          type: "image",
          embedUrl: "/images/mw/mw4.JPG",
          caption: "ディレクション・撮影・SW・編集を担当",
        },
        {
          date: "2024/01/14",
          title: "空手道場 演武会 収録",
          type: "image",
          embedUrl: "/images/mw/mw5.JPG",
          caption: "撮影・編集を担当",
        },
        {
          date: "2022/11/05",
          title: "第49回雙峰祭ダイジェスト【筑波大学学園祭】",
          type: "video",
          embedUrl: "https://www.youtube.com/embed/P9fxQRrqruE?si=BnHQEcHvkJzbSXzq",
          caption: "撮影・CG・アニメーションを担当",
        },
      ];

  const reduceMotion = useReducedMotion();
  const variants = useMemo(() => {
    const baseEase = [0.16, 1, 0.3, 1];
    return {
      container: {
        initial: { opacity: 0, y: reduceMotion ? 0 : 12 },
        animate: {
          opacity: 1,
          y: 0,
          transition: { duration: reduceMotion ? 0 : 0.6, ease: baseEase },
        },
      },
      list: {
        animate: {
          transition: { staggerChildren: reduceMotion ? 0 : 0.08, delayChildren: reduceMotion ? 0 : 0.1 },
        },
      },
      item: {
        initial: { opacity: 0, y: reduceMotion ? 0 : 16 },
        animate: {
          opacity: 1,
          y: 0,
          transition: { duration: reduceMotion ? 0 : 0.55, ease: baseEase },
        },
      },
      rule: {
        initial: { scaleX: 0 },
        animate: {
          scaleX: 1,
          transition: { duration: reduceMotion ? 0 : 0.6, ease: baseEase, delay: reduceMotion ? 0 : 0.1 },
        },
      },
    };
  }, [reduceMotion]);

  return (
    <motion.div
      className="mx-auto max-w-6xl px-6 py-12 text-white"
      variants={variants.container}
      initial="initial"
      animate="animate"
    >
      <motion.div variants={variants.item} className="mb-10 max-w-3xl">
        <div className="flex items-center gap-4 text-gray-500">
          <span className="text-[11px] tracking-[0.45em]">MOVIE WORKS</span>
          <motion.span variants={variants.rule} className="h-px w-16 origin-left bg-white/40" />
        </div>
        <h1 className="mt-4 text-4xl font-semibold md:text-5xl">{isEn ? "Movie Works" : "映像作品"}</h1>
        <p className="mt-4 text-sm text-gray-300 md:text-base">
          {isEn
            ? "This page features projects directly commissioned by clients."
            : "本ページではクライアント様より直接ご依頼をいただいた案件のみを掲載しております。"}
        </p>
      </motion.div>

      <motion.div variants={variants.list} className="border-t border-white/10">
        <motion.div variants={variants.item} className="border-b border-white/10 py-10">
          <FeaturedItem
            date={featured.date}
            title={featured.title}
            embedUrl={featured.embedUrl}
            caption={featured.caption}
          />
        </motion.div>

        <motion.div variants={variants.list} className="lg:grid lg:grid-cols-2">
          {items.map((item, idx) => {
            const isRight = idx % 2 === 1;
            const hasTopBorder = idx > 0;
            const topBorderClass = hasTopBorder ? "border-t" : "";
            const lgTopBorderReset = idx === 1 ? "lg:border-t-0" : "";
            const columnBorderClass = isRight ? "lg:border-l lg:pl-8" : "lg:pr-8";

            return (
              <motion.div
                key={idx}
                variants={variants.item}
                className={`py-8 border-white/10 ${topBorderClass} ${lgTopBorderReset} ${columnBorderClass}`}
              >
                <MediaItem
                  date={item.date}
                  title={item.title}
                  type={item.type}
                  embedUrl={item.embedUrl}
                  caption={item.caption}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/** 各作品カード */
function MediaItem({ date, title, type, embedUrl, caption }) {
  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      {/* 日付をタイトルの上に表示 (小文字) */}
      <div>
        <div className="text-xs text-gray-500 tracking-[0.35em] whitespace-nowrap overflow-hidden text-ellipsis">
          {date}
        </div>

        <h2 className="mt-1 text-balance text-2xl font-semibold leading-snug tracking-tight [overflow-wrap:anywhere] sm:text-3xl">
          {title}
        </h2>
      </div>

      {/* 左: メディア(幅300×高さ169) + 右: キャプション */}
      <div className="flex flex-col sm:flex-row items-start gap-4">
        <div className="w-full sm:max-w-[300px] aspect-video relative overflow-hidden rounded-lg shrink-0">
          {type === "video" ? (
            <VideoEmbed embedUrl={embedUrl} title={title} />
          ) : (
            <ImageEmbed imageUrl={embedUrl} title={title} />
          )}
        </div>
        <div className="flex-1">
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            {caption}
          </p>
        </div>
      </div>
    </div>
  );
}

/** 先頭の注目作品カード（大きめ表示） */
function FeaturedItem({ date, title, embedUrl, caption }) {
  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      <div>
        <div className="text-xs text-gray-500 tracking-[0.35em] whitespace-nowrap overflow-hidden text-ellipsis">
          {date}
        </div>
        <h2 className="mt-1 text-balance text-3xl font-semibold tracking-tight [overflow-wrap:anywhere] sm:text-4xl">
          {title}
        </h2>
      </div>
      <div className="w-full aspect-video relative overflow-hidden rounded-lg mb-4">
        <VideoEmbed embedUrl={embedUrl} title={title} />
      </div>
      <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
        {caption}
      </p>
    </div>
  );
}

/** 動画埋め込み(iframe) */
function VideoEmbed({ embedUrl, title }) {
  const [ref, isNear] = useIntersection({ rootMargin: "300px", threshold: 0 });
  return (
    <div ref={ref} className="absolute inset-0 bg-white/5">
      {isNear && (
        <iframe
          src={embedUrl}
          title={title}
          className="h-full w-full"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )}
    </div>
  );
}

/** 画像埋め込み - 300×169 */
function ImageEmbed({ imageUrl, title }) {
  return (
    <img
      src={imageUrl}
      alt={title}
      loading="lazy"
      className="absolute top-0 left-0 w-full h-full object-cover"
    />
  );
}
