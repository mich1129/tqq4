import React, { useState, useEffect } from 'react';
import { Exam } from '../../data/projectsData';

interface ExamModuleProps {
  examQuestions: Exam[];
  onComplete?: (result: ExamResult) => void;
}

interface ExamResult {
  totalPoints: number;
  earnedPoints: number;
  correctCount: number;
  wrongCount: number;
  answers: { questionId: number; correct: boolean; earnedPoints: number }[];
}

export const ExamModule: React.FC<ExamModuleProps> = ({ examQuestions, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);
  const [marked, setMarked] = useState<Set<number>>(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600);
  const [result, setResult] = useState<ExamResult | null>(null);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);

  useEffect(() => {
    if (submitted || timeLeft <= 0) return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [submitted, timeLeft]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && !submitted) {
        alert('检测到您切换了页面，考试中请勿离开页面！');
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [submitted]);

  const currentQuestion = examQuestions[currentIndex];

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectAnswer = (option: string) => {
    if (submitted) return;
    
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

  const toggleMark = () => {
    if (submitted) return;
    setMarked(prev => {
      const newSet = new Set(prev);
      if (newSet.has(currentIndex)) {
        newSet.delete(currentIndex);
      } else {
        newSet.add(currentIndex);
      }
      return newSet;
    });
  };

  const handleSubmit = () => {
    setShowConfirmSubmit(false);
    setSubmitted(true);

    const answers: ExamResult['answers'] = [];
    let totalEarned = 0;
    let correctCount = 0;

    examQuestions.forEach((question, idx) => {
      const userAnswer = idx === currentIndex ? selectedAnswers : [];
      const correct = Array.isArray(question.correctAnswer) 
        ? question.correctAnswer 
        : [question.correctAnswer];
      
      const selected = userAnswer.sort();
      const correctSorted = correct.sort();
      const isCorrect = JSON.stringify(selected) === JSON.stringify(correctSorted);
      
      const earnedPoints = isCorrect ? question.points : 0;
      totalEarned += earnedPoints;
      if (isCorrect) correctCount++;

      answers.push({ questionId: question.id, correct: isCorrect, earnedPoints });
    });

    const examResult: ExamResult = {
      totalPoints: examQuestions.reduce((sum, q) => sum + q.points, 0),
      earnedPoints: totalEarned,
      correctCount,
      wrongCount: examQuestions.length - correctCount,
      answers,
    };

    setResult(examResult);
    onComplete?.(examResult);
  };

  const getOptionClass = (option: string) => {
    const baseClass = 'p-4 rounded-xl border-2 cursor-pointer transition-all duration-200';
    const correct = Array.isArray(currentQuestion.correctAnswer) 
      ? currentQuestion.correctAnswer 
      : [currentQuestion.correctAnswer];
    
    if (submitted) {
      const isCorrectOption = correct.includes(option);
      const isSelectedOption = selectedAnswers.includes(option);
      
      if (isCorrectOption) {
        return `${baseClass} border-green-500 bg-green-50`;
      }
      if (isSelectedOption && !isCorrectOption) {
        return `${baseClass} border-red-500 bg-red-50`;
      }
      return `${baseClass} border-slate-200 bg-slate-50 opacity-60`;
    }
    
    if (selectedAnswers.includes(option)) {
      return `${baseClass} border-blue-500 bg-blue-50`;
    }
    return `${baseClass} border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50`;
  };

  const answeredCount = examQuestions.filter((_, idx) => {
    if (idx === currentIndex) return selectedAnswers.length > 0;
    return false;
  }).length + (currentIndex > 0 ? currentIndex : 0);

  if (submitted && result) {
    const percentage = Math.round((result.earnedPoints / result.totalPoints) * 100);
    const grade = percentage >= 90 ? 'A' : percentage >= 80 ? 'B' : percentage >= 70 ? 'C' : percentage >= 60 ? 'D' : 'F';
    
    return (
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 text-center text-white">
          <h2 className="text-2xl font-bold mb-2">考试完成！</h2>
          <div className="text-5xl font-bold mb-2">{grade}</div>
          <div className="text-2xl">{result.earnedPoints} / {result.totalPoints}</div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 bg-green-50 rounded-xl">
              <div className="text-3xl font-bold text-green-600">{result.correctCount}</div>
              <div className="text-sm text-slate-600">答对题数</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-xl">
              <div className="text-3xl font-bold text-red-600">{result.wrongCount}</div>
              <div className="text-sm text-slate-600">答错题数</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-xl">
              <div className="text-3xl font-bold text-blue-600">{percentage}%</div>
              <div className="text-sm text-slate-600">正确率</div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-slate-800">题目解析</h3>
            {examQuestions.map((question, idx) => {
              const answer = result.answers[idx];
              return (
                <div key={question.id} className={`p-4 rounded-xl border ${
                  answer.correct ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
                }`}>
                  <div className="flex items-start gap-2 mb-2">
                    <span className={answer.correct ? 'text-green-500' : 'text-red-500'}>
                      {answer.correct ? '✅' : '❌'}
                    </span>
                    <span className="font-medium text-slate-800">Q{idx + 1}: {question.question}</span>
                  </div>
                  <p className="text-sm text-slate-600 ml-6">{question.explanation}</p>
                  <div className="text-xs text-slate-500 mt-2 ml-6">
                    得分: {answer.earnedPoints} / {question.points} 分
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-4">
        <div className="flex items-center justify-between text-white">
          <div className="flex items-center gap-4">
            <span className="font-semibold">📋 章节测验</span>
            <span className="text-sm opacity-80">共 {examQuestions.length} 题</span>
          </div>
          <div className="flex items-center gap-4">
            <div className={`px-3 py-1 rounded-full text-sm font-mono ${
              timeLeft < 60 ? 'bg-red-500 animate-pulse' : 'bg-white/20'
            }`}>
              ⏱️ {formatTime(timeLeft)}
            </div>
          </div>
        </div>
        <div className="mt-3 bg-white/20 rounded-full h-2">
          <div 
            className="bg-white rounded-full h-2 transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / examQuestions.length) * 100}%` }}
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
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-700">
              {currentQuestion.points}分
            </span>
            <button
              onClick={toggleMark}
              className={`ml-auto px-3 py-1 rounded-full text-xs font-medium transition-all ${
                marked.has(currentIndex) 
                  ? 'bg-amber-500 text-white' 
                  : 'bg-slate-100 text-slate-600 hover:bg-amber-100'
              }`}
            >
              {marked.has(currentIndex) ? '📌 已标记' : '📌 标记此题'}
            </button>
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
                {submitted && currentQuestion.correctAnswer && 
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

        <div className="flex justify-between items-center pt-4 border-t border-slate-200">
          <button
            onClick={() => {
              if (currentIndex > 0) {
                setCurrentIndex(prev => prev - 1);
                setSelectedAnswers([]);
              }
            }}
            disabled={currentIndex === 0}
            className={`px-4 py-2 rounded-full font-medium ${
              currentIndex > 0 
                ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' 
                : 'bg-slate-50 text-slate-400 cursor-not-allowed'
            }`}
          >
            ← 上一题
          </button>

          <div className="flex items-center gap-2">
            {examQuestions.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCurrentIndex(idx);
                  setSelectedAnswers([]);
                }}
                className={`w-8 h-8 rounded-full text-xs font-medium transition-all ${
                  idx === currentIndex 
                    ? 'bg-blue-500 text-white' 
                    : marked.has(idx)
                      ? 'bg-amber-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          {currentIndex < examQuestions.length - 1 ? (
            <button
              onClick={() => {
                setCurrentIndex(prev => prev + 1);
                setSelectedAnswers([]);
              }}
              className="px-4 py-2 rounded-full font-medium bg-slate-100 text-slate-700 hover:bg-slate-200"
            >
              下一题 →
            </button>
          ) : (
            <button
              onClick={() => setShowConfirmSubmit(true)}
              className="px-4 py-2 rounded-full font-medium bg-green-500 text-white hover:bg-green-600"
            >
              提交试卷
            </button>
          )}
        </div>
      </div>

      {showConfirmSubmit && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md mx-4">
            <h3 className="text-lg font-bold text-slate-800 mb-4">确认提交</h3>
            <p className="text-slate-600 mb-6">
              确定要提交试卷吗？提交后将无法修改答案。
              {marked.size > 0 && (
                <span className="block mt-2 text-amber-600">
                  注意：您还有 {marked.size} 道题标记待查看。
                </span>
              )}
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowConfirmSubmit(false)}
                className="px-4 py-2 rounded-full font-medium bg-slate-100 text-slate-700 hover:bg-slate-200"
              >
                再检查一下
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 rounded-full font-medium bg-green-500 text-white hover:bg-green-600"
              >
                确认提交
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
