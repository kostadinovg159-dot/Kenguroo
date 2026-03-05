import { useState } from 'react';
import { useParams, Navigate, useNavigate } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import { ProblemCard } from '../components/problem/ProblemCard';
import { OptionButton } from '../components/problem/OptionButton';
import { NumericInput } from '../components/problem/NumericInput';
import { SolutionBlock } from '../components/problem/SolutionBlock';
import { Button } from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';
import { explainAnswer } from '../services/claude';
import exam2018 from '../data/exams/2018.json';

const EXAMS = { '2018': exam2018 };

export function ReviewPage() {
  const { attemptId } = useParams();
  const { attempts, settings } = useApp();
  const navigate = useNavigate();

  const attempt = attempts.find(a => a.id === attemptId);
  if (!attempt) return <Navigate to="/" />;

  const exam = EXAMS[attempt.examId];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [aiExplanations, setAiExplanations] = useState({});
  const [aiLoading, setAiLoading] = useState({});
  const [aiErrors, setAiErrors] = useState({});

  const question = exam.questions[currentIndex];
  const userAnswer = attempt.answers[question.id];
  const isCorrect = question.type === 'numeric'
    ? String(userAnswer).trim() === String(question.correct).trim()
    : userAnswer === question.correct;

  async function handleExplain() {
    const qid = question.id;
    setAiLoading(l => ({ ...l, [qid]: true }));
    setAiErrors(e => ({ ...e, [qid]: null }));
    try {
      const text = await explainAnswer(question, userAnswer ?? 'без отговор', question.correct);
      setAiExplanations(ex => ({ ...ex, [qid]: text }));
    } catch (err) {
      setAiErrors(e => ({ ...e, [qid]: err.message }));
    } finally {
      setAiLoading(l => ({ ...l, [qid]: false }));
    }
  }

  const hasApiKey = Boolean(settings.anthropicApiKey);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h1 className="text-2xl font-bold text-gray-900">Преглед на отговорите</h1>
        <Button onClick={() => navigate(`/results/${attempt.id}`)} variant="secondary" size="sm">
          Към резултатите
        </Button>
      </div>

      {/* Question nav grid */}
      <div className="flex flex-wrap gap-1">
        {exam.questions.map((q, i) => {
          const ans = attempt.answers[q.id];
          const unanswered = ans === undefined || ans === null || ans === '';
          const correct = !unanswered && (
            q.type === 'numeric'
              ? String(ans).trim() === String(q.correct).trim()
              : ans === q.correct
          );
          return (
            <button
              key={q.id}
              onClick={() => setCurrentIndex(i)}
              className={`w-9 h-9 rounded text-xs font-bold transition-colors ${
                i === currentIndex ? 'ring-2 ring-blue-500' : ''
              } ${
                unanswered ? 'bg-gray-200 text-gray-500' :
                correct ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
              }`}
            >
              {q.number}
            </button>
          );
        })}
      </div>

      <Card>
        <CardBody className="space-y-5">
          <ProblemCard question={question} questionNumber={currentIndex + 1} totalQuestions={exam.questions.length} />

          {question.type === 'numeric' ? (
            <NumericInput
              value={userAnswer ?? ''}
              onChange={() => {}}
              disabled
              showResult
              correct={question.correct}
            />
          ) : (
            <div className="space-y-2">
              {Object.entries(question.options).map(([letter, text]) => (
                <OptionButton
                  key={letter}
                  letter={letter}
                  text={text}
                  disabled
                  selected={userAnswer === letter}
                  correct={letter === question.correct}
                  wrong={userAnswer === letter && letter !== question.correct}
                />
              ))}
            </div>
          )}

          <SolutionBlock solution={question.solution} alwaysOpen />

          {!isCorrect && (
            <div className="space-y-2">
              {aiExplanations[question.id] ? (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-900">
                  <p className="font-semibold mb-1">AI обяснение</p>
                  <p className="whitespace-pre-line">{aiExplanations[question.id]}</p>
                </div>
              ) : (
                <Button
                  onClick={handleExplain}
                  variant="ghost"
                  size="sm"
                  disabled={!hasApiKey || aiLoading[question.id]}
                  title={!hasApiKey ? 'Добави API ключ в Настройки' : ''}
                >
                  {aiLoading[question.id] ? 'Зарежда...' : 'Защо сгреших?'}
                </Button>
              )}
              {aiErrors[question.id] && (
                <p className="text-xs text-red-600">{aiErrors[question.id]}</p>
              )}
            </div>
          )}

          <div className="flex justify-between pt-2 border-t border-gray-100">
            <Button
              onClick={() => setCurrentIndex(i => i - 1)}
              disabled={currentIndex === 0}
              variant="secondary"
              size="sm"
            >
              Назад
            </Button>
            <Button
              onClick={() => setCurrentIndex(i => i + 1)}
              disabled={currentIndex === exam.questions.length - 1}
              size="sm"
            >
              Напред
            </Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
