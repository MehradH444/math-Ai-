'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Bot,
  Compass,
  Flame,
  GraduationCap,
  Home,
  Keyboard,
  Moon,
  Sparkles,
  Sun,
  Swords,
  Zap,
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { AppTheme, SchoolLevel } from '@/types/core';
import { ZenPomodoroBar } from './ZenPomodoroBar';

interface AppShellProps {
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { href: '/', label: 'داشبورد و درخت مهارت', icon: Home },
  { href: '/learn', label: 'درس‌نامه، لایتنر و نقشه ذهنی', icon: BookOpen },
  { href: '/tools', label: 'تخته هوشمند و شبیه‌ساز', icon: Compass },
  { href: '/tutor', label: 'معلم هوشمند و عیب‌یاب دست‌خط', icon: Bot },
  { href: '/battle', label: 'دوئل سرعتی ۱ به ۱', icon: Swords },
  { href: '/exam', label: 'آزمون‌ساز و کارنامه راداری', icon: GraduationCap },
];

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const pathname = usePathname();
  const {
    theme,
    schoolLevel,
    xp,
    streakDays,
    isZenMode,
    isFloatingKeyboardOpen,
    setTheme,
    setSchoolLevel,
    toggleZenMode,
    toggleFloatingKeyboard,
  } = useAppStore();

  // ثبت Service Worker برای قابلیت PWA آفلاین
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // در محیط توسعه نادیده گرفته شود
      });
    }
  }, []);

  return (
    <div
      data-theme={theme}
      className="min-h-screen bg-app-bg text-app-text transition-colors duration-300"
    >
      <ZenPomodoroBar />

      {/* هدر اصلی برنامه - در حالت Zen مخفی می‌شود تا حواس‌پرتی به صفر برسد */}
      {!isZenMode && (
        <header className="sticky top-0 z-40 border-b border-app-border bg-app-card/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
            {/* لوگو و عنوان */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white shadow-md">
                <span className="font-math text-lg font-bold">√xⁿ</span>
              </div>
              <div>
                <h1 className="text-base font-extrabold md:text-lg">
                  ریاضی‌یار هوشمند نهم
                </h1>
                <p className="text-xs text-app-muted">
                  فصل ۴: توان و ریشه (منطبق بر کتاب درسی ایران)
                </p>
              </div>
            </div>

            {/* انتخاب سطح مدرسه (عادی / نمونه دولتی / تیزهوشان) */}
            <div className="flex items-center gap-1 rounded-xl border border-app-border bg-app-bg p-1 text-xs">
              {(
                [
                  { id: 'normal', label: 'مدارس عادی' },
                  { id: 'nemoneh', label: 'نمونه دولتی' },
                  { id: 'tizhooshan', label: 'تیزهوشان (سمپاد)' },
                ] as { id: SchoolLevel; label: string }[]
              ).map((lvl) => (
                <button
                  key={lvl.id}
                  onClick={() => setSchoolLevel(lvl.id)}
                  className={`rounded-lg px-2.5 py-1.5 font-semibold transition ${
                    schoolLevel === lvl.id
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-app-muted hover:text-app-text'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>

            {/* امتیاز، استریک، کیبورد ریاضی، حالت Zen و تغییر تم */}
            <div className="flex items-center gap-2">
              <div
                className="flex items-center gap-1 rounded-xl border border-amber-500/30 bg-amber-500/10 px-2.5 py-1.5 text-xs font-bold text-amber-400"
                title="زنجیره مطالعه روزانه"
              >
                <Flame className="h-4 w-4 fill-amber-400" />
                <span>{streakDays} روز</span>
              </div>

              <div
                className="flex items-center gap-1 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1.5 text-xs font-bold text-indigo-400"
                title="امتیاز تجربه (XP)"
              >
                <Zap className="h-4 w-4 fill-indigo-400" />
                <span>{xp} XP</span>
              </div>

              <button
                onClick={() => toggleFloatingKeyboard()}
                className={`flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition ${
                  isFloatingKeyboardOpen
                    ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300'
                    : 'border-app-border bg-app-bg text-app-muted hover:text-app-text'
                }`}
                title="کیبورد ریاضی شناور"
              >
                <Keyboard className="h-4 w-4" />
                <span className="hidden sm:inline">کیبورد ریاضی</span>
              </button>

              <button
                onClick={toggleZenMode}
                className="flex items-center gap-1 rounded-xl border border-app-border bg-app-bg px-2.5 py-1.5 text-xs font-semibold text-app-muted transition hover:border-indigo-500 hover:text-indigo-400"
                title="حالت مطالعه بدون حواس‌پرتی + پومودورو"
              >
                <Sparkles className="h-4 w-4" />
                <span className="hidden md:inline">حالت تمرکز</span>
              </button>

              {/* دکمه تغییر تم (روشن، تاریک، نئونی) */}
              <div className="flex items-center rounded-xl border border-app-border bg-app-bg p-1">
                {(
                  [
                    { id: 'light', icon: Sun, title: 'تم روشن' },
                    { id: 'dark', icon: Moon, title: 'تم تاریک' },
                    { id: 'neon', icon: Sparkles, title: 'تم نئونی' },
                  ] as { id: AppTheme; icon: typeof Sun; title: string }[]
                ).map((t) => {
                  const IconComponent = t.icon;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setTheme(t.id)}
                      title={t.title}
                      className={`rounded-lg p-1.5 transition ${
                        theme === t.id
                          ? 'bg-indigo-600 text-white'
                          : 'text-app-muted hover:text-app-text'
                      }`}
                    >
                      <IconComponent className="h-3.5 w-3.5" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* منوی ناوبری بین ماژول‌ها */}
          <nav className="border-t border-app-border bg-app-bg/60">
            <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-2">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition md:text-sm ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-app-muted hover:bg-app-card hover:text-app-text'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>
        </header>
      )}

      {/* محتوای صفحه */}
      <main className="mx-auto max-w-7xl px-4 py-6">{children}</main>
    </div>
  );
};
