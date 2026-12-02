'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Eye, Sparkles, CheckCircle2 } from 'lucide-react';
import { MathStepItem } from '@/types/core';
import { MathRenderer } from './MathRenderer';

interface StepByStepMathProps {
  title?: string;
  problemLatex: string;
  steps: MathStepItem[];
}

const COLOR_STYLES: Record<
  NonNullable<MathStepItem['colorCode']>,
  { badge: string; border: string; bg: string }
> = {
  emerald: {
    badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    border: 'border-r-4 border-r-emerald-500',
    bg: 'bg-emerald-950/20',
  },
  amber: {
    badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    border: 'border-r-4 border-r-amber-500',
    bg: 'bg-amber-950/20',
  },
  rose: {
    badge: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    border: 'border-r-4 border-r-rose-500',
    bg: 'bg-rose-950/20',
  },
  indigo: {
    badge: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
    border: 'border-r-4 border-r-indigo-500',
    bg: 'bg-indigo-950/20',
  },
  cyan: {
    badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    border: 'border-r-4 border-r-cyan-500',
    bg: 'bg-cyan-950/20',
  },
};

export const StepByStepMath: React.FC<StepByStepMathProps> = ({
  title = 'حل تشریحی و رنگ‌بندی گام‌به‌گام',
  problemLatex,
  steps,
}) => {
  const [visibleStepsCount, setVisibleStepsCount] = useState<number>(1);

  const showNextStep = () => {
    if (visibleStepsCount < steps.length) {
      setVisibleStepsCount((prev) => prev + 1);
    }
  };

  const showAllSteps = () => {
    setVisibleStepsCount(steps.length);
  };

  const resetSteps = () => {
    setVisibleStepsCount(1);
  };

  return (
    <div className="rounded-2xl border border-app-border bg-app-card p-5 shadow-lg transition-all">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-app-border pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-indigo-400" />
          <h4 className="font-bold text-app-text">{title}</h4>
        </div>

        <div className="flex items-center gap-2 text-xs">
          {visibleStepsCount < steps.length ? (
            <>
              <button
                onClick={showNextStep}
                className="flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 font-medium text-white transition hover:bg-indigo-500"
              >
                <ChevronDown className="h-4 w-4" />
                <span>گام بعدی ({visibleStepsCount} از {steps.length})</span>
              </button>
              <button
                onClick={showAllSteps}
                className="flex items-center gap-1 rounded-lg border border-app-border px-3 py-1.5 text-app-muted transition hover:bg-slate-800 hover:text-white"
              >
                <Eye className="h-4 w-4" />
                <span>نمایش همه</span>
              </button>
            </>
          ) : (
            <button
              onClick={resetSteps}
              className="flex items-center gap-1 rounded-lg border border-app-border px-3 py-1.5 text-app-muted transition hover:bg-slate-800"
            >
              <ChevronUp className="h-4 w-4" />
              <span>بستن گام‌ها</span>
            </button>
          )}
        </div>
      </div>

      {/* صورت سوال اصلی */}
      <div className="mb-4 rounded-xl bg-slate-900/60 p-3 text-center">
        <span className="mb-1 block text-xs text-app-muted">صورت عبارت:</span>
        <MathRenderer math={problemLatex} block />
      </div>

      {/* لیست مراحل رنگ‌بندی شده */}
      <div className="space-y-3">
        <AnimatePresence>
          {steps.slice(0, visibleStepsCount).map((step, index) => {
            const colorKey = step.colorCode || 'indigo';
            const style = COLOR_STYLES[colorKey];

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className={`rounded-xl p-4 ${style.border} ${style.bg} border border-slate-800/80`}
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <span className="text-sm font-medium text-app-text">
                      {step.explanation}
                    </span>
                  </div>

                  {step.highlightTag && (
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${style.badge}`}
                    >
                      تغییر: {step.highlightTag}
                    </span>
                  )}
                </div>

                <div className="mt-2 overflow-x-auto rounded-lg bg-slate-950/70 px-4 py-2 text-center">
                  <MathRenderer math={step.latex} block />
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {visibleStepsCount === steps.length && (
        <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-emerald-500/10 py-2 text-xs font-medium text-emerald-400">
          <CheckCircle2 className="h-4 w-4" />
          <span>تمامی گام‌های ساده‌سازی با موفقیت نمایش داده شدند.</span>
        </div>
      )}
    </div>
  );
};
