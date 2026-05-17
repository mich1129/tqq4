import React, { useState } from 'react';
import { Practice as PracticeType } from '../../data/projectsData';

interface PracticeModuleProps {
  practices: PracticeType[];
  onComplete?: (score: number, total: number) => void;
}

export const PracticeModule: React.FC<PracticeModuleProps> = ({ practices, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = practices[currentIndex];

  const handleSelectAnswer = (option: string) => {
    if (showResult) return;
    
    if (currentQuestion.type === 'multiple') {
      setSelectedAnswers(prev => 
        prev.includes(option) 
          ? prev.filter(o => o !== option)
          : [...prev, option]
      );
    } else {
      setSelectedAnswers([option]);
    }
  };

  const handleSubmit = () => {
    if (selectedAnswers.length === 0) return;

    const correct = Array.isArray(currentQuestion.correctAnswer) 
      ? currentQuestion.correctAnswer 
      : [currentQuestion.correctAnswer];
    
    const selected = selectedAnswers.sort();
    const correctSorted = correct.sort();
    const correctAnswer = JSON.stringify(selected) === JSON.stringify(correctSorted);
    
    setIsCorrect(correctAnswer);
    setShowResult(true);
    
    if (correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < practices.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswers([]);
      setShowResult(false);
      setIsCorrect(false);
    } else {
      onComplete?.(score + (isCorrect ? 0 : 0), practices.length);
    }
  };

  const getOptionClass = (option: string) => {
    const baseClass = 'p-4 rounded-xl border-2 cursor-pointer transition-all duration-200';
    const correct = Array.isArray(currentQuestion.correctAnswer) 
      ? currentQuestion.correctAnswer 
      : [currentQuestion.correctAnswer];
    
    if (showResult) {
      const isCorrectOption = correct.includes(option);
      const isSelectedOption = selectedAnswers.includes(option);
      
      if (isCorrectOption) {
        return `${baseClass} border-green-500 bg-green-50`;
      }
      if (isSelectedOption && !isCorrectOption) {
        return `${baseClass} border-red-500 bg-red-50`;
      }
      return `${baseClass} border-slate-200 bg-slate-50 opacity-50`;
    }
    
    if (selectedAnswers.includes(option)) {
      return `${baseClass} border-blue-500 bg-blue-50`;
    }
    return `${baseClass} border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50`;
  };

  const progress = ((currentIndex + 1) / practices.length) * 100;

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-4">
        <div className="flex items-center justify-between text-white">
          <span className="font-semibold">📝 章节练习</span>
          <span className="text-sm">第 {currentIndex + 1} / {practices.length} 题</span>
        </div>
        <div className="mt-3 bg-white/20 rounded-full h-2">
          <div 
            className="bg-white rounded-full h-2 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
              currentQuestion.type === 'multiple' 
                ? 'bg-purple-100 text-purple-700' 
                : 'bg-blue-100 text-blue-700'
            }`}>
              {currentQuestion.type === 'multiple' ? '多选题' : '单选题'}
            </span>
          </div>
          <h3 className="text-lg font-medium text-slate-800">{currentQuestion.question}</h3>
        </div>

        <div className="space-y-3 mb-6">
          {currentQuestion.options?.map((option, idx) => (
            <div
              key={idx}
              onClick={() => handleSelectAnswer(option)}
              className={getOptionClass(option)}
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-semibold text-sm">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="text-slate-700">{option}</span>
                {showResult && currentQuestion.correctAnswer && 
                  (Array.isArray(currentQuestion.correctAnswer) 
                    ? currentQuestion.correctAnswer 
                    : [currentQuestion.correctAnswer]
                  ).includes(option) && (
                  <span className="ml-auto text-green-500">✓</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {showResult && (
          <div className={`p-4 rounded-xl mb-6 ${
            isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
          }`}>
            <div className="flex items-start gap-3">
              <span className={`text-2xl`}>{isCorrect ? '✅' : '❌'}</span>
              <div>
                <p className={`font-semibold ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                  {isCorrect ? '回答正确！' : '回答错误'}
                </p>
                <p className="text-sm text-slate-600 mt-1">{currentQuestion.explanation}</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end gap-3">
          {!showResult ? (
            <button
              onClick={handleSubmit}
              disabled={selectedAnswers.length === 0}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                selectedAnswers.length > 0
                  ? 'bg-blue-500 text-white hover:bg-blue-600 active:scale-95'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              提交答案
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-6 py-2 rounded-full font-semibold bg-blue-500 text-white hover:bg-blue-600 active:scale-95 transition-all"
            >
              {currentIndex < practices.length - 1 ? '下一题' : '完成练习'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
