"use client";

import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import AmbientBackground from "../components/AmbientBackground";
import { useLanguage } from "../components/LanguageProvider";

const ABOUT_COPY = {
  ja: {
    sectionTitles: ["経歴", "撮影歴", "所有機材", "Links"],
    careerData: [
      ["2022/3", "広尾学園高等学校 医進・サイエンスコース 卒業"],
      ["2023/4", "iT4P studio 開業"],
      ["2023/6", "ニコンプロフェッショナルサービス（NPS） 入会"],
      ["2023/10", "乙種第4類危険物取扱者 合格"],
      ["2024/7", "応用情報技術者試験 合格"],
      ["2026/3", "筑波大学 情報学群 知識情報・図書館学類 卒業"],
    ],
    historyGroups: [
      { period: "バレーボール", items: ["SV.LEAGUE"] },
      {
        period: "ロード",
        items: [
          "東京2025世界陸上",
          "東京マラソン",
          "横浜マラソン",
          "福岡マラソン",
          "その他全国のマラソン・トレイルラン",
          "ツール・ド・東北",
          "おきなわKINトライアスロン大会",
        ],
      },
      {
        period: "学校関係",
        items: [
          "全国中学校体育大会",
          "全国高等学校総合体育大会",
          "その他、イベントの公式記録、スクールなど",
        ],
      },
    ],
    equipmentCategories: [
      { category: "カメラ", items: ["Nikon Z9", "Nikon Z8", "Nikon Z6"] },
      {
        category: "レンズ",
        items: [
          "Z 24-70mm f/4 S",
          "Z 70-200mm f/2.8 VR S",
          "Z 50mm f/1.2 S",
          "Z 26mm f/2.8",
          "Z TELECONVERTER TC-2.0x",
          "AF-S Fisheye 8-15/3.5-4.5E",
        ],
      },
      { category: "自動車", items: ["GR86"] },
    ],
    repTitle: "代表",
    aboutLabel: "ABOUT",
    aboutTitle: "About",
  },
  en: {
    sectionTitles: ["Career", "Shooting Experience", "Equipment", "Links"],
    careerData: [
      ["2022/3", "Hiroo Gakuen High School, Medical Science Course — Graduated"],
      ["2023/4", "Founded iT4P studio"],
      ["2023/6", "Joined Nikon Professional Services (NPS)"],
      ["2023/10", "Hazardous Materials Handler Class 4 — Passed"],
      ["2024/7", "Applied Information Technology Engineer Exam — Passed"],
      ["2026/3", "University of Tsukuba, School of Informatics (Graduated)"],
    ],
    historyGroups: [
      { period: "Volleyball", items: ["SV.LEAGUE"] },
      {
        period: "Road",
        items: [
          "World Athletics Championships Tokyo 2025",
          "Tokyo Marathon",
          "Yokohama Marathon",
          "Fukuoka Marathon",
          "Nationwide marathons and trail runs",
          "Tour de Tohoku",
          "Okinawa KIN Triathlon",
        ],
      },
      {
        period: "School Events",
        items: [
          "National Junior High School Sports Festival",
          "National High School Sports Festival (Inter-High)",
          "Official event records, school events, and more",
        ],
      },
    ],
    equipmentCategories: [
      { category: "Camera", items: ["Nikon Z9", "Nikon Z8", "Nikon Z6"] },
      {
        category: "Lenses",
        items: [
          "Z 24-70mm f/4 S",
          "Z 70-200mm f/2.8 VR S",
          "Z 50mm f/1.2 S",
          "Z 26mm f/2.8",
          "Z TELECONVERTER TC-2.0x",
          "AF-S Fisheye 8-15/3.5-4.5E",
        ],
      },
      { category: "Vehicle", items: ["GR86"] },
    ],
    repTitle: "Representative",
    aboutLabel: "ABOUT",
    aboutTitle: "About",
  },
};

const links = [
  { href: "https://xn--19ja1fb.xn--q9jyb4c/#home", icon: "/images/icons/ふわふわ.みんな.png" },
  { href: "https://iorin.io/", icon: "/images/icons/iorin.io.png" },
  { href: "https://raspi0124.dev/", icon: "/images/icons/raspi0124.dev.png" },
  { href: "https://www.uekann.com/", icon: "/images/icons/uekann.com.png" },
  { href: "https://www.ultrabumbuku.dev/", icon: "/images/icons/ultrabumbuku.dev.png" },
  { href: "https://tsukubanyan.racing/", icon: "/images/icons/tsukubanyan.racing.png" },
  { href: "https://momee.mt/", icon: "/images/icons/momee.mt.svg" },
];

const createVariants = (reduceMotion) => {
  const baseEase = [0.16, 1, 0.3, 1];
  return {
    section: {
      initial: {
        opacity: 0,
        y: reduceMotion ? 0 : 28,
        filter: reduceMotion ? "blur(0px)" : "blur(8px)",
      },
      animate: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: reduceMotion ? 0 : 0.7, ease: baseEase },
      },
    },
    title: {
      initial: { opacity: 0, y: reduceMotion ? 0 : 12 },
      animate: {
        opacity: 1,
        y: 0,
        transition: { duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : 0.05 },
      },
    },
    rule: {
      initial: { scaleX: 0 },
      animate: {
        scaleX: 1,
        transition: { duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.1 },
      },
    },
    list: {
      animate: {
        transition: { staggerChildren: reduceMotion ? 0 : 0.06, delayChildren: reduceMotion ? 0 : 0.12 },
      },
    },
    item: {
      initial: { opacity: 0, y: reduceMotion ? 0 : 12 },
      animate: {
        opacity: 1,
        y: 0,
        transition: { duration: reduceMotion ? 0 : 0.4, ease: baseEase },
      },
    },
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: reduceMotion ? 0 : 0.4 } },
    },
  };
};

function ProfileBackdrop() {
  const maskStyle = {
    WebkitMaskImage: "radial-gradient(circle, rgba(0,0,0,1) 62%, rgba(0,0,0,0) 100%)",
    maskImage: "radial-gradient(circle, rgba(0,0,0,1) 62%, rgba(0,0,0,0) 100%)",
  };
  return (
    <div className="pointer-events-none absolute right-6 top-0 lg:right-16">
      <div className="relative aspect-square w-[60vw] max-w-[260px] overflow-hidden opacity-[0.16] lg:w-[38vw] lg:max-w-[420px] lg:opacity-[0.22]" style={maskStyle}>
        <Image
          src="/icons/Z6ii_260212_1.jpg"
          alt=""
          fill
          sizes="(max-width: 640px) 60vw, 38vw"
          className="object-cover shadow-[0_0_80px_rgba(255,255,255,0.08)]"
        />
      </div>
    </div>
  );
}

function SectionShell({ index, title, variants, children }) {
  return (
    <div className="w-full max-w-3xl">
      <div className="mb-8">
        <div className="flex items-center gap-4">
          <motion.span variants={variants.fade} className="text-[11px] tracking-[0.45em] text-gray-500">
            {String(index + 1).padStart(2, "0")}
          </motion.span>
          <motion.h2 variants={variants.title} className="text-3xl font-semibold md:text-4xl">
            {title}
          </motion.h2>
        </div>
        <motion.div variants={variants.rule} className="mt-4 h-px w-24 origin-left bg-white/40" />
      </div>
      {children}
    </div>
  );
}

function CareerSection({ variants, items }) {
  return (
    <div className="relative pl-5">
      <div className="absolute left-1 top-2 h-[calc(100%-8px)] w-px bg-white/10" />
      <motion.ul variants={variants.list} className="space-y-4">
        {items.map(([t, e], i) => (
          <motion.li key={i} variants={variants.item} className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-6">
            <span className="text-xs tracking-[0.2em] text-gray-400 md:w-24 md:shrink-0">{t}</span>
            <span className="text-base text-gray-100">{e}</span>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}

function HistorySection({ variants, groups }) {
  return (
    <motion.div variants={variants.list} className="flex flex-col">
      {groups.map((group, i) => (
        <motion.div
          key={i}
          variants={variants.item}
          className="border-b border-white/10 py-4 last:border-b-0 last:pb-0"
        >
          <div className="text-xs tracking-[0.35em] text-gray-400">{group.period}</div>
          <ul className="mt-3 space-y-1 text-sm text-gray-100 md:text-base">
            {group.items.map((item, j) => (
              <li key={j}>{item}</li>
            ))}
          </ul>
        </motion.div>
      ))}
    </motion.div>
  );
}

function EquipmentSection({ variants, categories }) {
  return (
    <motion.div variants={variants.list} className="flex flex-col">
      {categories.map((category, i) => (
        <motion.div
          key={i}
          variants={variants.item}
          className="border-b border-white/10 py-4 last:border-b-0 last:pb-0"
        >
          <div className="text-xs tracking-[0.35em] text-gray-400">{category.category}</div>
          <ul className="mt-3 space-y-1 text-sm text-gray-100 md:text-base">
            {category.items.map((item, j) => (
              <li key={j}>{item}</li>
            ))}
          </ul>
        </motion.div>
      ))}
    </motion.div>
  );
}

function LinksSection({ variants }) {
  return (
    <motion.div
      variants={variants.list}
      className="grid grid-cols-2 justify-items-center gap-x-6 gap-y-8 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5"
    >
      {links.map((link, i) => {
        const filename = link.icon.split("/").pop().replace(/\.[^/.]+$/, "");
        return (
          <motion.a
            key={i}
            variants={variants.item}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full min-w-0 flex-col items-center gap-3 text-center"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-colors duration-300 group-hover:border-white/40 group-hover:bg-white/10">
              <div className="relative h-12 w-12 overflow-hidden rounded-full bg-black/20">
                <Image src={link.icon} alt={filename} fill className="object-cover" sizes="48px" />
              </div>
            </div>
            <span className="max-w-full text-xs tracking-wider text-gray-300 [overflow-wrap:anywhere]">{filename}</span>
          </motion.a>
        );
      })}
    </motion.div>
  );
}

export default function AboutClient() {
  const { isEn } = useLanguage();
  const copy = isEn ? ABOUT_COPY.en : ABOUT_COPY.ja;
  const reduceMotion = useReducedMotion();
  const variants = useMemo(() => createVariants(reduceMotion), [reduceMotion]);
  const sections = [
    { key: "career", title: copy.sectionTitles[0], content: <CareerSection variants={variants} items={copy.careerData} /> },
    { key: "history", title: copy.sectionTitles[1], content: <HistorySection variants={variants} groups={copy.historyGroups} /> },
    { key: "equipment", title: copy.sectionTitles[2], content: <EquipmentSection variants={variants} categories={copy.equipmentCategories} /> },
    { key: "links", title: "Links", content: <LinksSection variants={variants} /> },
  ];

  return (
    <div className="relative bg-black text-white">
      <AmbientBackground />
      <ProfileBackdrop />
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-12">
        <motion.div initial="initial" animate="animate" className="mb-2">
          <div className="flex items-center gap-4 text-gray-500">
            <span className="text-[11px] tracking-[0.45em]">{copy.aboutLabel}</span>
            <motion.span variants={variants.rule} className="h-px w-16 origin-left bg-white/40" />
          </div>
          <motion.h1 variants={variants.title} className="mt-3 text-4xl font-semibold md:text-5xl">
            {copy.aboutTitle}
          </motion.h1>
          <motion.p
            variants={variants.fade}
            className="mt-3 text-sm tracking-[0.2em] text-gray-400 md:text-base"
          >
            {copy.repTitle}　板𠩤豪士<span className="ml-2 text-gray-500">（板原豪士）</span>
          </motion.p>
          <motion.p variants={variants.fade} className="mt-1 text-xs tracking-[0.35em] text-gray-500 md:text-sm">
            GOSHI ITAHARA
          </motion.p>
        </motion.div>
        <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-16">
          <nav
            aria-label={isEn ? "About sections" : "概要の目次"}
            className="flex flex-wrap gap-x-6 border-y border-white/15 py-2 lg:sticky lg:top-10 lg:col-start-2 lg:row-start-1 lg:flex-col lg:self-start lg:border-y-0 lg:border-l lg:py-0 lg:pl-5"
          >
            {sections.map(({ key, title }, index) => (
              <a key={key} href={`#${key}`} className="flex min-h-11 items-center gap-3 text-sm text-gray-300 hover:text-white">
                <span className="text-[11px] tracking-widest text-gray-500">0{index + 1}</span>
                {title}
              </a>
            ))}
          </nav>
          <div className="min-w-0 space-y-16 lg:col-start-1 lg:row-start-1 lg:space-y-24">
            {sections.map((section, index) => (
              <motion.section
                id={section.key}
                key={section.key}
                tabIndex={-1}
                className="scroll-mt-10"
                variants={variants.section}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, margin: "0px 0px 100px 0px" }}
              >
                <SectionShell index={index} title={section.title} variants={variants}>
                  {section.content}
                </SectionShell>
              </motion.section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
