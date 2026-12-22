"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import AmbientBackground from "../components/AmbientBackground";
import { useLanguage } from "../components/LanguageProvider";

// Formspree のエンドポイント
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xvgapaag";

const EMPTY_FORM = { name: "", email: "", message: "" };

const createVariants = (reduceMotion) => {
  const baseEase = [0.16, 1, 0.3, 1];
  return {
    container: {
      animate: {
        transition: { staggerChildren: reduceMotion ? 0 : 0.12, delayChildren: reduceMotion ? 0 : 0.1 },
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
    panel: {
      initial: { opacity: 0, y: reduceMotion ? 0 : 20 },
      animate: {
        opacity: 1,
        y: 0,
        transition: { duration: reduceMotion ? 0 : 0.6, ease: baseEase },
      },
      exit: { opacity: 0, y: reduceMotion ? 0 : -16, transition: { duration: reduceMotion ? 0 : 0.3 } },
    },
  };
};

export default function ContactClient() {
  const reduceMotion = useReducedMotion();
  const variants = useMemo(() => createVariants(reduceMotion), [reduceMotion]);
  const { isEn } = useLanguage();
  const [formValues, setFormValues] = useState(EMPTY_FORM);
  const [step, setStep] = useState("edit");
  const sending = step === "sending";
  const inFlight = useRef(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    event.target.setCustomValidity("");
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handlePreview = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (form.elements.company.value) return;

    const values = {};
    for (const field of Object.keys(EMPTY_FORM)) {
      const input = form.elements.namedItem(field);
      values[field] = input.value.trim();
      if (!values[field]) {
        input.setCustomValidity(isEn ? "Please enter more than whitespace." : "空白以外の文字を入力してください。");
        input.reportValidity();
        return;
      }
    }
    setFormValues(values);
    setStep("review");
  };

  const handleSubmit = async () => {
    if (inFlight.current || (step !== "review" && step !== "error")) return;
    inFlight.current = true;
    setStep("sending");

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const data = new FormData();
      for (const [key, value] of Object.entries(formValues)) data.append(key, value);
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("Form submission failed");
      setFormValues(EMPTY_FORM);
      setStep("success");
    } catch {
      setStep("error");
    } finally {
      clearTimeout(timer);
      inFlight.current = false;
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-60px)] bg-black text-white">
      <AmbientBackground />
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-12">
        <motion.div variants={variants.container} initial="initial" animate="animate" className="grid gap-10 lg:grid-cols-[1.05fr_1fr]">
          <motion.div variants={variants.title} className="max-w-lg">
            <div className="flex items-center gap-4 text-gray-500">
              <span className="text-[11px] tracking-[0.45em]">CONTACT</span>
              <motion.span variants={variants.rule} className="h-px w-16 origin-left bg-white/40" />
            </div>
            <h1 className="mt-4 text-4xl font-semibold md:text-5xl">{isEn ? "Contact" : "お問い合わせ"}</h1>
            <p className="mt-4 text-sm text-gray-300 md:text-base">
              {isEn
                ? "For bookings, editing, and schedule inquiries, feel free to contact me."
                : "撮影や編集のご相談、スケジュールの確認など、お気軽にご連絡ください。"}
            </p>
          </motion.div>

          <motion.div variants={variants.panel} className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_0_40px_rgba(255,255,255,0.05)]">
            <AnimatePresence mode="wait">
              {step === "success" ? (
                <motion.div key="success" variants={variants.panel} initial="initial" animate="animate" exit="exit">
                  <p role="status" className="text-emerald-300">
                    {isEn ? "Your message has been sent. Thank you!" : "送信しました。ありがとうございました。"}
                  </p>
                  <button type="button" className="mt-6 text-sm underline underline-offset-4" onClick={() => setStep("edit")}>
                    {isEn ? "Start a new message" : "新しくお問い合わせする"}
                  </button>
                </motion.div>
              ) : step !== "edit" ? (
                <motion.div
                  key="preview"
                  variants={variants.panel}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="space-y-4 text-sm text-gray-100 [overflow-wrap:anywhere]"
                >
                  <div className="text-xs tracking-[0.35em] text-gray-400">PREVIEW</div>
                  <h2 className="text-xl font-semibold text-white">{isEn ? "Review" : "内容確認"}</h2>
                  <div><span className="text-gray-400">{isEn ? "Name: " : "お名前："}</span>{formValues.name}</div>
                  <div><span className="text-gray-400">{isEn ? "Email: " : "メールアドレス："}</span>{formValues.email}</div>
                  <div className="text-gray-400">{isEn ? "Message:" : "お問い合わせ内容："}</div>
                  <p className="whitespace-pre-wrap text-gray-100">{formValues.message}</p>
                  {step === "error" && (
                    <p role="alert" className="text-rose-300">
                      {isEn
                        ? "We couldn't confirm delivery. Your message is still here. Check your connection and try again."
                        : "送信を確認できませんでした。入力内容は保持しています。通信環境を確認し、再度お試しください。"}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-3 pt-2" aria-busy={sending}>
                    <button
                      type="button"
                      disabled={sending}
                      onClick={() => setStep("edit")}
                      className="disabled:cursor-wait disabled:opacity-50 rounded-full border border-white/20 px-5 py-2 text-sm text-white transition-colors hover:border-white/60 hover:bg-white/10"
                    >
                      {isEn ? "Back" : "戻る"}
                    </button>
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="disabled:cursor-wait disabled:opacity-50 rounded-full bg-white px-5 py-2 text-sm text-black transition-colors hover:bg-gray-200"
                      disabled={sending}
                    >
                      {sending ? (isEn ? "Sending..." : "送信中…") : (isEn ? "Send" : "送信")}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handlePreview}
                  method="post"
                  variants={variants.panel}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="space-y-4 text-sm text-white"
                >
                  <div className="text-xs tracking-[0.35em] text-gray-400">FORM</div>
                  {/* honeypot */}
                  <input type="text" name="company" className="hidden" tabIndex="-1" autoComplete="off" />

                  <label className="block">
                    <span className="mb-2 block text-xs tracking-[0.25em] text-gray-400">{isEn ? "NAME" : "お名前"}</span>
                    <input
                      name="name"
                      autoComplete="name"
                      value={formValues.name}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-white/25 bg-white/5 px-3 py-2 text-white outline-none transition-colors focus:border-white/60 focus:ring-1 focus:ring-white/30"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-xs tracking-[0.25em] text-gray-400">{isEn ? "EMAIL" : "メールアドレス"}</span>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={formValues.email}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-white/25 bg-white/5 px-3 py-2 text-white outline-none transition-colors focus:border-white/60 focus:ring-1 focus:ring-white/30"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-xs tracking-[0.25em] text-gray-400">{isEn ? "MESSAGE" : "お問い合わせ内容"}</span>
                    <textarea
                      rows={6}
                      name="message"
                      value={formValues.message}
                      onChange={handleChange}
                      required
                      className="w-full resize-y rounded-lg border border-white/25 bg-white/5 px-3 py-2 text-white outline-none transition-colors focus:border-white/60 focus:ring-1 focus:ring-white/30"
                    />
                  </label>

                  <button
                    type="submit"
                    className="disabled:cursor-wait disabled:opacity-50 rounded-full border border-white/30 px-5 py-2 text-sm text-white transition-colors hover:border-white hover:bg-white/10"
                  >
                    {isEn ? "Preview" : "内容確認"}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
