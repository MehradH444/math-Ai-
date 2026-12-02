import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  AmbientSoundType,
  AppTheme,
  BadgeItem,
  ExplanationTone,
  LeitnerCardState,
  MistakeItem,
  SchoolLevel,
  SubTopicMastery,
} from '@/types/core';

interface AppState {
  // UI & Customization
  theme: AppTheme;
  schoolLevel: SchoolLevel;
  explanationTone: ExplanationTone;
  isFloatingKeyboardOpen: boolean;
  activeMathInputValue: string;

  // Zen Mode & Pomodoro
  isZenMode: boolean;
  pomodoroSecondsLeft: number;
  pomodoroIsBreak: boolean;
  isPomodoroRunning: boolean;
  ambientSound: AmbientSoundType;

  // Gamification & Progress
  xp: number;
  streakDays: number;
  lastStudyDate: string;
  unlockedSkillNodes: string[];
  completedExercises: string[];
  badges: BadgeItem[];
  mastery: SubTopicMastery;

  // Learning Tools State
  mistakes: MistakeItem[];
  leitnerState: Record<string, LeitnerCardState>;
  socraticMode: boolean;

  // Actions
  setTheme: (theme: AppTheme) => void;
  setSchoolLevel: (level: SchoolLevel) => void;
  setExplanationTone: (tone: ExplanationTone) => void;
  toggleFloatingKeyboard: (forceState?: boolean) => void;
  appendMathSymbol: (symbol: string) => void;
  clearMathInput: () => void;
  setMathInputValue: (val: string) => void;

  // Zen & Pomodoro Actions
  toggleZenMode: () => void;
  togglePomodoroRunning: () => void;
  tickPomodoro: () => void;
  resetPomodoro: () => void;
  setAmbientSound: (sound: AmbientSoundType) => void;

  // Gamification & Mastery Actions
  addXp: (amount: number) => void;
  unlockSkillNode: (nodeId: string) => void;
  markExerciseCompleted: (exerciseId: string) => void;
  updateMastery: (subTopic: keyof SubTopicMastery, delta: number) => void;
  addMistake: (mistake: Omit<MistakeItem, 'id' | 'timestamp' | 'resolved'>) => void;
  resolveMistake: (id: string) => void;
  updateLeitnerCard: (cardId: string, remembered: boolean) => void;
  toggleSocraticMode: () => void;
}

const INITIAL_BADGES: BadgeItem[] = [
  {
    id: 'power_pioneer',
    title: 'فاتح توان‌های منفی',
    description: 'تکمیل تمام تمرین‌های بخش توان صحیح و نماد علمی',
    iconName: 'Zap',
    unlocked: false,
  },
  {
    id: 'radical_ninja',
    title: 'نینجای رادیکال',
    description: 'کسب امتیاز کامل در ساده‌سازی و گویا کردن مخرج رادیکال‌ها',
    iconName: 'Award',
    unlocked: false,
  },
  {
    id: 'socratic_thinker',
    title: 'متفکر سقراطی',
    description: 'حل ۵ مسئله با راهنمایی سقراطی معلم هوشمند بدون دریافت جواب مستقیم',
    iconName: 'Brain',
    unlocked: false,
  },
  {
    id: 'battle_champion',
    title: 'قهرمان دوئل سرعتی',
    description: 'پیروزی در مسابقه ۶۰ ثانیه‌ای توان و جذر در برابر ربات هوشمند',
    iconName: 'Swords',
    unlocked: false,
  },
];

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: 'dark',
      schoolLevel: 'normal',
      explanationTone: 'simple',
      isFloatingKeyboardOpen: false,
      activeMathInputValue: '',

      isZenMode: false,
      pomodoroSecondsLeft: 25 * 60,
      pomodoroIsBreak: false,
      isPomodoroRunning: false,
      ambientSound: 'none',

      xp: 120,
      streakDays: 3,
      lastStudyDate: new Date().toISOString().split('T')[0],
      unlockedSkillNodes: ['node_integer_power', 'node_scientific'],
      completedExercises: [],
      badges: INITIAL_BADGES,
      mastery: {
        integer_powers: 65,
        scientific_notation: 55,
        nth_roots: 40,
        radical_ops: 30,
        rationalizing: 25,
      },

      mistakes: [],
      leitnerState: {},
      socraticMode: true,

      setTheme: (theme) => set({ theme }),
      setSchoolLevel: (schoolLevel) => set({ schoolLevel }),
      setExplanationTone: (explanationTone) => set({ explanationTone }),

      toggleFloatingKeyboard: (forceState) =>
        set((state) => ({
          isFloatingKeyboardOpen:
            typeof forceState === 'boolean' ? forceState : !state.isFloatingKeyboardOpen,
        })),

      appendMathSymbol: (symbol) =>
        set((state) => ({
          activeMathInputValue: state.activeMathInputValue + symbol,
        })),

      clearMathInput: () => set({ activeMathInputValue: '' }),
      setMathInputValue: (val) => set({ activeMathInputValue: val }),

      toggleZenMode: () =>
        set((state) => ({
          isZenMode: !state.isZenMode,
          isPomodoroRunning: !state.isZenMode ? true : false,
        })),

      togglePomodoroRunning: () =>
        set((state) => ({ isPomodoroRunning: !state.isPomodoroRunning })),

      tickPomodoro: () => {
        const { pomodoroSecondsLeft, pomodoroIsBreak, addXp } = get();
        if (pomodoroSecondsLeft > 1) {
          set({ pomodoroSecondsLeft: pomodoroSecondsLeft - 1 });
        } else {
          if (!pomodoroIsBreak) {
            addXp(50);
          }
          const nextIsBreak = !pomodoroIsBreak;
          set({
            pomodoroIsBreak: nextIsBreak,
            pomodoroSecondsLeft: nextIsBreak ? 5 * 60 : 25 * 60,
          });
        }
      },

      resetPomodoro: () =>
        set({
          pomodoroSecondsLeft: 25 * 60,
          pomodoroIsBreak: false,
          isPomodoroRunning: false,
        }),

      setAmbientSound: (ambientSound) => set({ ambientSound }),

      addXp: (amount) =>
        set((state) => {
          const today = new Date().toISOString().split('T')[0];
          const isNewDay = state.lastStudyDate !== today;
          const newXp = state.xp + amount;

          const updatedBadges = state.badges.map((badge) => {
            if (badge.id === 'power_pioneer' && newXp >= 300) {
              return { ...badge, unlocked: true, unlockedAt: Date.now() };
            }
            return badge;
          });

          return {
            xp: newXp,
            streakDays: isNewDay ? state.streakDays + 1 : state.streakDays,
            lastStudyDate: today,
            badges: updatedBadges,
          };
        }),

      unlockSkillNode: (nodeId) =>
        set((state) => ({
          unlockedSkillNodes: state.unlockedSkillNodes.includes(nodeId)
            ? state.unlockedSkillNodes
            : [...state.unlockedSkillNodes, nodeId],
        })),

      markExerciseCompleted: (exerciseId) =>
        set((state) => ({
          completedExercises: state.completedExercises.includes(exerciseId)
            ? state.completedExercises
            : [...state.completedExercises, exerciseId],
        })),

      updateMastery: (subTopic, delta) =>
        set((state) => {
          const currentVal = state.mastery[subTopic];
          const updatedVal = Math.max(0, Math.min(100, currentVal + delta));
          return {
            mastery: {
              ...state.mastery,
              [subTopic]: updatedVal,
            },
          };
        }),

      addMistake: (mistake) =>
        set((state) => ({
          mistakes: [
            {
              ...mistake,
              id: `mistake_${Date.now()}`,
              timestamp: Date.now(),
              resolved: false,
            },
            ...state.mistakes,
          ],
        })),

      resolveMistake: (id) =>
        set((state) => ({
          mistakes: state.mistakes.map((m) =>
            m.id === id ? { ...m, resolved: true } : m
          ),
        })),

      updateLeitnerCard: (cardId, remembered) =>
        set((state) => {
          const current = state.leitnerState[cardId] || {
            cardId,
            boxNumber: 1,
            nextReviewTime: Date.now(),
            lastReviewedTime: Date.now(),
          };

          const nextBox = remembered
            ? (Math.min(5, current.boxNumber + 1) as 1 | 2 | 3 | 4 | 5)
            : 1;

          const dayIntervals: Record<number, number> = {
            1: 1,
            2: 2,
            3: 4,
            4: 8,
            5: 16,
          };

          const nextReviewTime =
            Date.now() + dayIntervals[nextBox] * 24 * 60 * 60 * 1000;

          return {
            leitnerState: {
              ...state.leitnerState,
              [cardId]: {
                cardId,
                boxNumber: nextBox,
                lastReviewedTime: Date.now(),
                nextReviewTime,
              },
            },
          };
        }),

      toggleSocraticMode: () =>
        set((state) => ({ socraticMode: !state.socraticMode })),
    }),
    {
      name: 'math9-power-root-storage',
    }
  )
);
