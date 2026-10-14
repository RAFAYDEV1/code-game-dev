'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useAuth } from '@/lib/auth/context';
import { db } from '@/lib/db/client';
import { Quiz, Module } from '@/lib/db/types';
import { soundFX } from '@/lib/audio';
import { fireConfetti } from '@/components/gamification/ConfettiEffect';
import {
  Heart,
  Zap,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  RotateCcw,
  HelpCircle,
} from 'lucide-react';

export default function StudentQuizBossBattlePage() {
  const { quizId } = useParams() as { quizId: string };
  const { user, refreshUser } = useAuth();

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [module, setModule] = useState<Module | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [isFinished, setIsFinished] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!quizId) return;
      setLoading(true);

      const q = await db.getQuizById(quizId);
      if (q) {
        setQuiz(q);
        const m = await db.getModuleById(q.module_id);
        setModule(m);
      }
      setLoading(false);
    };

    load();
  }, [quizId]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center text-xs text-slate-400">
        Summoning Boss Battle arena...
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center text-xs text-rose-500">
        Quiz battle not found. <Link href="/student" className="underline">Back to Quest Map</Link>
      </div>
    );
  }

  const currentQ = quiz.questions[currentIndex];
  const totalQuestions = quiz.questions.length;
  const passingScore = Math.ceil((quiz.passing_percentage / 100) * totalQuestions);
  const isPassed = score >= passingScore;

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;

    setSelectedOption(idx);
    setIsAnswered(true);

    const isCorrect = idx === currentQ.correct_index;
    if (isCorrect) {
      soundFX.playSuccess();
      setScore((s) => s + 1);
    } else {
      soundFX.playError();
      setHearts((h) => Math.max(0, h - 1));
    }
  };

  const handleNext = async () => {
    soundFX.playClick();
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      // Finished
      setIsFinished(true);
      const finalPassed = score >= passingScore;
      if (finalPassed) {
        soundFX.playLevelUp();
        fireConfetti();
      }

      if (user) {
        await db.recordQuizAttempt(
          user.id,
          quiz.id,
          score,
          totalQuestions,
          finalPassed,
          quiz.xp_reward
        );
        await refreshUser();
      }
    }
  };

  const handleRetry = () => {
    soundFX.playClick();
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setHearts(3);
    setIsFinished(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <Link
          href={module ? `/student/modules/${module.id}` : '/student'}
          onClick={() => soundFX.playClick()}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-indigo-500"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Arena</span>
        </Link>

        {/* Hearts / Lives indicator */}
        <div className="flex items-center gap-1.5 bg-rose-500/10 px-3 py-1.5 rounded-full border border-rose-500/20">
          {[1, 2, 3].map((h) => (
            <Heart
              key={h}
              className={`w-4 h-4 transition-all ${
                h <= hearts ? 'text-rose-500 fill-rose-500 animate-pulse' : 'text-slate-400'
              }`}
            />
          ))}
          <span className="text-xs font-black text-rose-500 ml-1">{hearts} HP</span>
        </div>
      </div>

      {isFinished ? (
        /* Victory / Defeat Screen */
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-2xl text-center space-y-6">
          <div
            className={`w-20 h-20 rounded-3xl flex items-center justify-center mx-auto text-3xl shadow-xl ${
              isPassed
                ? 'bg-emerald-500/10 border-2 border-emerald-500/40 text-emerald-500'
                : 'bg-rose-500/10 border-2 border-rose-500/40 text-rose-500'
            }`}
          >
            {isPassed ? '🏆' : '💀'}
          </div>

          <div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                isPassed
                  ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                  : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
              }`}
            >
              {isPassed ? 'BOSS DEFEATED' : 'QUEST DEFEAT'}
            </span>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-3">
              {isPassed ? 'Boss Battle Conquered!' : 'The Boss Overwhelmed Your Defenses'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
              {isPassed
                ? `Incredible prowess! You scored ${score} out of ${totalQuestions} and earned +${quiz.xp_reward} XP.`
                : `You scored ${score} out of ${totalQuestions}. Passing requires ${passingScore} correct answers. Review the module lessons and challenge again!`}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex justify-around text-xs">
            <div>
              <div className="text-slate-400 font-bold uppercase text-[10px]">Your Score</div>
              <div className="font-black text-lg text-slate-900 dark:text-white mt-0.5">
                {score} / {totalQuestions}
              </div>
            </div>
            <div>
              <div className="text-slate-400 font-bold uppercase text-[10px]">Percentage</div>
              <div className="font-black text-lg text-slate-900 dark:text-white mt-0.5">
                {Math.round((score / totalQuestions) * 100)}%
              </div>
            </div>
            <div>
              <div className="text-slate-400 font-bold uppercase text-[10px]">XP Awarded</div>
              <div className="font-black text-lg text-amber-500 mt-0.5 flex items-center gap-1 justify-center">
                <Zap className="w-4 h-4 fill-amber-500" />
                <span>{isPassed ? `+${quiz.xp_reward}` : '0'}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <button
              onClick={handleRetry}
              className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-xs flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retry Boss Battle</span>
            </button>

            <Link
              href={module ? `/student/modules/${module.id}` : '/student'}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs shadow-md shadow-indigo-600/25 flex items-center justify-center gap-2"
            >
              <span>Return to Realm</span>
            </Link>
          </div>
        </div>
      ) : (
        /* Active Quiz Question Card */
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-purple-500/30 p-6 sm:p-8 shadow-2xl space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-purple-500/10 text-purple-500 font-black text-xs flex items-center justify-center">
                {currentIndex + 1}
              </span>
              <span className="text-xs font-bold text-slate-400">
                Question {currentIndex + 1} of {totalQuestions}
              </span>
            </div>

            <span className="text-xs font-bold text-amber-500 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 fill-amber-500" />
              +{quiz.xp_reward} Boss XP
            </span>
          </div>

          {/* Question Text */}
          <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white leading-snug">
            {currentQ.question}
          </h2>

          {/* Options */}
          <div className="grid grid-cols-1 gap-3">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQ.correct_index;

              let btnStyle =
                'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-indigo-500';

              if (isAnswered) {
                if (isCorrect) {
                  btnStyle = 'border-emerald-500 bg-emerald-500/10 text-emerald-500 font-bold';
                } else if (isSelected) {
                  btnStyle = 'border-rose-500 bg-rose-500/10 text-rose-500 font-bold';
                } else {
                  btnStyle = 'opacity-40 border-slate-200 dark:border-slate-800';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm font-semibold transition-all flex items-center justify-between gap-3 ${btnStyle} cursor-pointer`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center justify-center shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </div>

                  {isAnswered && (
                    <div>
                      {isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                      ) : isSelected ? (
                        <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                      ) : null}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation if answered */}
          {isAnswered && (
            <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/20 text-xs text-slate-700 dark:text-slate-300 space-y-1">
              <div className="font-bold flex items-center gap-1.5 text-indigo-500">
                <HelpCircle className="w-4 h-4" />
                <span>Spell Analysis:</span>
              </div>
              <p>{currentQ.explanation}</p>
            </div>
          )}

          {/* Next Button */}
          {isAnswered && (
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={handleNext}
                className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-black text-xs shadow-md shadow-purple-600/30 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>{currentIndex < totalQuestions - 1 ? 'Next Question' : 'Complete Battle'}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
