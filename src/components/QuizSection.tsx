import React, { useState } from 'react';
import { Award, CheckCircle2, XCircle, RotateCcw, Sparkles, Flame, HelpCircle } from 'lucide-react';
import { Question } from '../types';
import { royalAudio } from '../utils/audio';

interface QuizSectionProps {
  questions: Question[];
}

export const QuizSection: React.FC<QuizSectionProps> = ({ questions }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = questions[currentIndex] || questions[0];

  const handleSelectAnswer = (option: string) => {
    if (isAnswered) return;

    setSelectedAnswer(option);
    setIsAnswered(true);

    const isCorrect = option === currentQ.correctAnswer;
    if (isCorrect) {
      royalAudio.playChime('triumph');
      setScore((s) => s + 1);
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > bestStreak) setBestStreak(newStreak);
    } else {
      royalAudio.playChime('wrong');
      setStreak(0);
    }
  };

  const handleNextQuestion = () => {
    royalAudio.playChime('click');
    if (currentIndex + 1 >= questions.length) {
      royalAudio.playChime('fanfare');
      setIsFinished(true);
    } else {
      setCurrentIndex((idx) => idx + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    }
  };

  const handleRestart = () => {
    royalAudio.playChime('click');
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setIsFinished(false);
  };

  const getRankBadge = () => {
    if (score === 10) return { title: 'Royal Archon of the Archives', emoji: '👑', desc: 'Flawless imperial erudition. You possess the wisdom of a crowned sovereign!' };
    if (score >= 8) return { title: 'Grand Imperial Scholar', emoji: '⚔️', desc: 'Exceptional mastery of world crowns, battles, and dynastic successions.' };
    if (score >= 5) return { title: 'Court Chronicler', emoji: '📜', desc: 'Solid historical grounding. A few more visits to the archives will elevate your crown.' };
    return { title: 'Novice of the Realm', emoji: '🛡️', desc: 'Every great conqueror began as a pupil. Re-read the dossiers and test your mettle again!' };
  };

  const progressPercent = ((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100;

  return (
    <section id="quiz" className="py-20 border-b border-[#2b2a36]/60">
      <div className="w-[min(900px,94%)] mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="text-xs uppercase tracking-widest font-bold text-[#e8bd5b] mb-2 flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Trial of Sovereignty</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#f5f1e7]">
            The Royal Quiz
          </h2>
          <p className="text-sm text-[#aaa6a0] mt-1.5">
            Ten questions. One crown. Test how well you know the monarchs of history.
          </p>
        </div>

        {/* Quiz Box */}
        <div className="rounded-3xl border border-[#4a3b20] bg-gradient-to-br from-[#1b1710] via-[#15141a] to-[#100f14] p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          {/* Progress bar */}
          <div className="w-full h-1.5 bg-[#23202b] rounded-full overflow-hidden mb-6">
            <div
              className="h-full bg-gradient-to-r from-[#d6a83d] to-[#ffe39a] transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {!isFinished ? (
            <div>
              {/* Question Meta Header */}
              <div className="flex items-center justify-between text-xs font-mono text-[#aaa6a0] mb-4">
                <span className="text-[#e8bd5b] font-bold">
                  QUESTION {currentIndex + 1} OF {questions.length}
                </span>

                <div className="flex items-center gap-4">
                  {streak >= 2 && (
                    <span className="flex items-center gap-1 text-[#f97316] font-bold animate-pulse">
                      <Flame className="w-4 h-4 fill-current" />
                      {streak} streak!
                    </span>
                  )}
                  <span>
                    Score: <b className="text-[#ffe39a] text-sm tabular-nums">{score}</b>
                  </span>
                </div>
              </div>

              {/* Question Text */}
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#f5f1e7] leading-snug mb-6">
                {currentQ.question}
              </h3>

              {/* Answer Choices */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {currentQ.options.map((option, idx) => {
                  const isSelected = selectedAnswer === option;
                  const isCorrect = option === currentQ.correctAnswer;

                  let buttonStyles =
                    'border-[#3a3742] bg-[#171622] text-[#f5f1e7] hover:border-[#e8bd5b] hover:bg-[#1f1e2c]';

                  if (isAnswered) {
                    if (isCorrect) {
                      buttonStyles = 'border-[#5fa477] bg-[#17251c] text-[#9ae6b4] font-semibold';
                    } else if (isSelected && !isCorrect) {
                      buttonStyles = 'border-[#b74a48] bg-[#291717] text-[#feb2b2]';
                    } else {
                      buttonStyles = 'border-[#282633] bg-[#121219]/60 text-[#777] opacity-60';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectAnswer(option)}
                      disabled={isAnswered}
                      className={`p-4 rounded-xl border text-left text-sm transition-all flex items-center justify-between gap-3 ${buttonStyles}`}
                    >
                      <span>{option}</span>
                      {isAnswered && (
                        <span>
                          {isCorrect ? (
                            <CheckCircle2 className="w-5 h-5 text-[#5fa477] shrink-0" />
                          ) : isSelected ? (
                            <XCircle className="w-5 h-5 text-[#b74a48] shrink-0" />
                          ) : null}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Educational Explanation Box */}
              {isAnswered && (
                <div className="p-4 rounded-2xl border border-[#3d3849] bg-[#12111a] animate-in fade-in duration-300 mb-6 flex items-start gap-4">
                  {currentQ.rulerPhoto && (
                    <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border-2 border-[#d6a83d]/70 bg-[#1f1a14] shrink-0 shadow-lg">
                      <img
                        src={currentQ.rulerPhoto}
                        alt={currentQ.rulerName || 'Monarch'}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#e8bd5b] mb-1">
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>Archival Context {currentQ.rulerName ? `· ${currentQ.rulerName}` : ''}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#cfcac2] leading-relaxed">
                      {currentQ.explanation}
                    </p>
                  </div>
                </div>
              )}

              {/* Bottom Nav / Next button */}
              <div className="flex items-center justify-between pt-2 border-t border-[#23202b]">
                <span className="text-xs text-[#888]">
                  {isAnswered ? 'Review the historical note and proceed.' : 'Choose your answer above.'}
                </span>

                {isAnswered && (
                  <button
                    onClick={handleNextQuestion}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#d6a83d] to-[#f3d479] text-[#1a1409] font-bold text-sm shadow-md hover:shadow-lg hover:shadow-[#d6a83d]/20 transition-all active:scale-95"
                  >
                    {currentIndex + 1 === questions.length ? 'View Royal Verdict →' : 'Next Question →'}
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Finished Verdict Screen */
            <div className="text-center py-6 animate-in zoom-in-95 duration-300">
              <div className="text-7xl mb-4 animate-bounce select-none">
                {getRankBadge().emoji}
              </div>

              <div className="text-xs uppercase tracking-widest font-mono text-[#e8bd5b] mb-1 font-bold">
                ROYAL VERDICT
              </div>

              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#f5f1e7] mb-2">
                {getRankBadge().title}
              </h3>

              <div className="inline-block px-4 py-1.5 rounded-full bg-[#292215] border border-[#e8bd5b]/40 text-[#ffe39a] font-serif font-bold text-lg mb-4">
                Score: {score} / {questions.length}
              </div>

              <p className="text-sm text-[#c8c3ba] max-w-md mx-auto leading-relaxed mb-8">
                {getRankBadge().desc}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={handleRestart}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#d6a83d] to-[#f3d479] text-[#1a1409] font-bold text-sm shadow-lg hover:shadow-[#d6a83d]/30 transition-all flex items-center gap-2 active:scale-95"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Play Again</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
