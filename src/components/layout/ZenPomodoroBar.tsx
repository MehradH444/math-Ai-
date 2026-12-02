'use client';

import React, { useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Sparkles, X } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { AmbientSoundType } from '@/types/core';

export const ZenPomodoroBar: React.FC = () => {
  const {
    isZenMode,
    pomodoroSecondsLeft,
    pomodoroIsBreak,
    isPomodoroRunning,
    ambientSound,
    toggleZenMode,
    togglePomodoroRunning,
    tickPomodoro,
    resetPomodoro,
    setAmbientSound,
  } = useAppStore();

  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const sourceNodeRef = useRef<AudioNode | null>(null);

  // تایمر پومودورو
  useEffect(() => {
    if (!isPomodoroRunning) return;
    const interval = setInterval(() => {
      tickPomodoro();
    }, 1000);
    return () => clearInterval(interval);
  }, [isPomodoroRunning, tickPomodoro]);

  // تولید صدای محیطی آرامش‌بخش با Web Audio API (کاملاً آفلاین و بدون نیاز به فایل صوتی خارجی)
  useEffect(() => {
    const stopCurrentAudio = () => {
      if (sourceNodeRef.current) {
        try {
          if ('stop' in sourceNodeRef.current) {
            (sourceNodeRef.current as AudioBufferSourceNode | OscillatorNode).stop();
          }
          sourceNodeRef.current.disconnect();
        } catch {
          // نادیده گرفتن خطای توقف نود قبلی
        }
        sourceNodeRef.current = null;
      }
    };

    if (ambientSound === 'none' || !isZenMode) {
      stopCurrentAudio();
      return;
    }

    stopCurrentAudio();

    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContextClass();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const gainNode = ctx.createGain();
    gainNode.gain.value = 0.06;
    gainNode.connect(ctx.destination);
    gainNodeRef.current = gainNode;

    if (ambientSound === 'rain') {
      // تولید صدای باران ملایم (Brown Noise فیلترشده)
      const bufferSize = 2 * ctx.sampleRate;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 3.5;
      }
      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 650;

      whiteNoise.connect(filter);
      filter.connect(gainNode);
      whiteNoise.start(0);
      sourceNodeRef.current = whiteNoise;
    } else if (ambientSound === 'alphaWaves') {
      // موج سینوسی آرامش‌بخش ۴۳۲ هرتز برای تمرکز عمیق ریاضی
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = 432;
      osc.connect(gainNode);
      osc.start();
      sourceNodeRef.current = osc;
    }

    return () => {
      stopCurrentAudio();
    };
  }, [ambientSound, isZenMode]);

  if (!isZenMode) return null;

  const minutes = Math.floor(pomodoroSecondsLeft / 60)
    .toString()
    .padStart(2, '0');
  const seconds = (pomodoroSecondsLeft % 60).toString().padStart(2, '0');

  return (
    <div className="sticky top-0 z-50 border-b border-indigo-500/30 bg-slate-950/95 px-4 py-2.5 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 animate-pulse text-cyan-400" />
          <span className="text-sm font-bold text-cyan-300">
            حالت تمرکز عمیق (Zen Mode)
          </span>
          <span className="rounded-full bg-indigo-500/20 px-2.5 py-0.5 text-xs text-indigo-300">
            {pomodoroIsBreak ? 'زمان استراحت (۵ دقیقه)' : 'زمان مطالعه متمرکز (۲۵ دقیقه)'}
          </span>
        </div>

        {/* کنترل‌های تایمر پومودورو */}
        <div className="flex items-center gap-3">
          <div
            dir="ltr"
            className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-1 font-mono text-lg font-extrabold text-emerald-400"
          >
            {minutes}:{seconds}
          </div>

          <button
            onClick={togglePomodoroRunning}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white transition hover:bg-indigo-500"
            title={isPomodoroRunning ? 'توقف تایمر' : 'شروع تایمر'}
          >
            {isPomodoroRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>

          <button
            onClick={resetPomodoro}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-300 transition hover:text-white"
            title="بازنشانی تایمر"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>

        {/* انتخاب صدای محیطی و خروج از حالت تمرکز */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900 px-2 py-1 text-xs">
            {ambientSound === 'none' ? (
              <VolumeX className="h-4 w-4 text-slate-400" />
            ) : (
              <Volume2 className="h-4 w-4 text-emerald-400" />
            )}
            <select
              value={ambientSound}
              onChange={(e) => setAmbientSound(e.target.value as AmbientSoundType)}
              className="bg-transparent text-xs text-slate-200 focus:outline-none"
            >
              <option value="none" className="bg-slate-900">
                بدون صدای محیطی
              </option>
              <option value="rain" className="bg-slate-900">
                صدای باران ملایم
              </option>
              <option value="alphaWaves" className="bg-slate-900">
                موج تمرکز ۴۳۲ هرتز
              </option>
            </select>
          </div>

          <button
            onClick={toggleZenMode}
            className="flex items-center gap-1 rounded-lg bg-rose-500/20 px-2.5 py-1 text-xs font-medium text-rose-300 transition hover:bg-rose-500/30"
          >
            <X className="h-4 w-4" />
            <span>خروج از Zen</span>
          </button>
        </div>
      </div>
    </div>
  );
};
