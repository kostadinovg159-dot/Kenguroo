import { createContext, useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { calculateScore, getMaxScore, buildTopicBreakdown, buildDifficultyBreakdown } from '../utils/scoring';
import { generateId } from '../utils/formatters';
import { useApp } from '../hooks/useApp';

export const ExamContext = createContext(null);

export function ExamProvider({ exam, children }) {
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState(new Set());
  const [timeLeft, setTimeLeft] = useState(exam.duration * 60);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const startTimeRef = useRef(Date.now());
  const { saveAttempt } = useApp();
  const navigate = useNavigate();

  const handleSubmit = useCallback(() => {
    if (submitted) return;
    setSubmitted(true);
    const timeUsed = Math.round((Date.now() - startTimeRef.current) / 1000);
    const score = calculateScore(exam.questions, answers);
    const maxScore = getMaxScore(exam.questions);
    const attempt = {
      id: generateId(),
      examId: exam.id,
      date: new Date().toISOString(),
      answers,
      hintsUsed: [],
      timeUsed,
      score,
      maxScore,
      topicBreakdown: buildTopicBreakdown(exam.questions, answers),
      difficultyBreakdown: buildDifficultyBreakdown(exam.questions, answers),
    };
    saveAttempt(attempt);
    navigate(`/results/${attempt.id}`);
  }, [submitted, exam, answers, saveAttempt, navigate]);

  useEffect(() => {
    if (submitted) return;
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timer); handleSubmit(); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [submitted, handleSubmit]);

  const answerQuestion = useCallback((questionId, value) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  }, []);

  const toggleFlag = useCallback((questionId) => {
    setFlagged(prev => {
      const next = new Set(prev);
      next.has(questionId) ? next.delete(questionId) : next.add(questionId);
      return next;
    });
  }, []);

  return (
    <ExamContext.Provider value={{
      exam, answers, flagged, timeLeft, currentIndex, submitted,
      setCurrentIndex, answerQuestion, toggleFlag, handleSubmit,
    }}>
      {children}
    </ExamContext.Provider>
  );
}
