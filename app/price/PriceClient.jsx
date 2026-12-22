"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import AmbientBackground from "../components/AmbientBackground";
import { useLanguage } from "../components/LanguageProvider";

const PLAN_COPY = {
  ja: [
    {
      title: "写真撮影",
      price: "¥20,000〜/day",
      details: "スポーツ・イベント・ステージ撮影",
      contactLink: "/contact",
    },
    {
      title: "映像撮影・配信",
      price: "¥25,000〜/day",
      details: "学校行事・各種イベントの収録や配信",
      contactLink: "/contact",
    },
    {
      title: "映像編集",
      price: "¥20,000〜/day",
      details: "撮影データのカット編集、テロップやBGMの追加、After EffectsによるCG",
      contactLink: "/contact",
    },
  ],
  en: [
    {
      title: "Photo Shoot",
      price: "¥20,000~/day",
      details: "Sports, events, and stage photography",
      contactLink: "/contact",
    },
    {
      title: "Video Shoot / Streaming",
      price: "¥25,000~/day",
      details: "Recording and live streaming for school and events",
      contactLink: "/contact",
    },
    {
      title: "Video Editing",
      price: "¥20,000~/day",
      details: "Cuts, captions, BGM, and CGI with After Effects",
      contactLink: "/contact",
    },
  ],
};

const ESTIMATE_DETAILS = {
  ja: [
    ["適用条件", "掲載額は各プランの1日あたりの目安です。撮影・配信の規模、必要な機材や人数、編集の範囲、納品形式によって金額が変わります。"],
    ["拘束時間", "撮影当日の集合から準備・リハーサル・撤収までの予定をお知らせください。日額で対応できる時間と、延長時の料金はお見積もりの際にご確認ください。"],
    ["交通費・宿泊費", "会場の住所と最寄り駅をお知らせください。交通費や駐車料金、遠方での宿泊費が見積額に含まれるかは、案件ごとにご確認ください。"],
  ],
  en: [
    ["Daily rates", "The rates above are starting prices per day. The scope of the shoot or stream, crew, equipment, editing and delivery format affect the total."],
    ["Hours on site", "Please share the schedule from call time through setup, rehearsal and wrap. Confirm the hours covered by the daily rate and any overtime charges when requesting a quote."],
    ["Travel and lodging", "Please include the venue address and nearest station. Confirm whether the quote includes travel, parking and any accommodation needed for distant locations."],
  ],
};

const createVariants = (reduceMotion) => {
  const baseEase = [0.16, 1, 0.3, 1];
  return {
    container: {
      animate: {
        transition: { staggerChildren: reduceMotion ? 0 : 0.12, delayChildren: reduceMotion ? 0 : 0.1 },
      },
    },
    item: {
      initial: { opacity: 0, y: reduceMotion ? 0 : 20 },
      animate: {
        opacity: 1,
        y: 0,
        transition: { duration: reduceMotion ? 0 : 0.6, ease: baseEase },
      },
    },
    title: {
      initial: { opacity: 0, y: reduceMotion ? 0 : 16 },
      animate: {
        opacity: 1,
        y: 0,
        transition: { duration: reduceMotion ? 0 : 0.6, ease: baseEase },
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
};

export default function PriceClient() {
  const reduceMotion = useReducedMotion();
  const variants = useMemo(() => createVariants(reduceMotion), [reduceMotion]);
  const { isEn } = useLanguage();
  const plans = isEn ? PLAN_COPY.en : PLAN_COPY.ja;
  const estimateDetails = isEn ? ESTIMATE_DETAILS.en : ESTIMATE_DETAILS.ja;

  return (
    <div className="relative min-h-[calc(100vh-60px)] bg-black text-white">
      <AmbientBackground />
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-12">
        <motion.div variants={variants.container} initial="initial" animate="animate">
          <motion.div variants={variants.title} className="mb-10 max-w-2xl">
            <div className="flex items-center gap-4 text-gray-500">
              <span className="text-[11px] tracking-[0.45em]">PRICE</span>
              <motion.span variants={variants.rule} className="h-px w-16 origin-left bg-white/40" />
            </div>
            <h1 className="mt-4 text-4xl font-semibold md:text-5xl">{isEn ? "Price" : "料金"}</h1>
            <p className="mt-4 text-sm text-gray-300 md:text-base">
              {isEn
                ? "For a quote, please include the date, location, schedule and what you need delivered."
                : "お見積もりの際は、ご希望の日程、場所、当日の進行予定、納品内容をお知らせください。"}
            </p>
          </motion.div>

          <motion.div
            variants={variants.container}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {plans.map((plan, idx) => (
              <motion.div
                key={idx}
                variants={variants.item}
                whileHover={reduceMotion ? undefined : { y: -6 }}
                className="flex h-full flex-col rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 via-white/0 to-white/10 p-6 shadow-[0_0_40px_rgba(255,255,255,0.05)]"
              >
                <div className="text-xs tracking-[0.35em] text-gray-500">PLAN</div>
                <h2 className="mt-3 text-2xl font-semibold text-white">{plan.title}</h2>
                <p className="mt-2 text-xl text-white">{plan.price}</p>
                <p className="mt-4 text-sm text-gray-300">{plan.details}</p>
                <div className="mt-auto pt-6">
                  <Link
                    href={plan.contactLink}
                    className="inline-flex items-center gap-3 self-start rounded-full border border-white/30 px-5 py-2 text-sm tracking-[0.2em] text-white transition-colors hover:border-white hover:bg-white/10"
                  >
                    {isEn ? "Contact" : "お問い合わせ"}
                    <span className="text-xs">→</span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
          <motion.section variants={variants.item} className="mt-14">
            <h2 className="text-2xl font-semibold">{isEn ? "Planning your quote" : "お見積もりの確認事項"}</h2>
            <dl className="mt-5 divide-y divide-white/15 border-y border-white/15">
              {estimateDetails.map(([title, text]) => (
                <div key={title} className="grid gap-2 py-5 sm:grid-cols-[12rem_1fr] sm:gap-6">
                  <dt className="font-medium">{title}</dt>
                  <dd className="max-w-3xl text-sm leading-7 text-gray-300 md:text-base md:leading-7">{text}</dd>
                </div>
              ))}
            </dl>
          </motion.section>
        </motion.div>
      </div>
    </div>
  );
}
