import { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { ExamProvider } from '../context/ExamContext';
import { useExam } from '../hooks/useExam';
import { ProblemCard } from '../components/problem/ProblemCard';
import { OptionButton } from '../components/problem/OptionButton';
import { NumericInput } from '../components/problem/NumericInput';
import { Timer } from '../components/ui/Timer';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import exam2018 from '../data/exams/2018.json';

const EXAMS = { '2018': exam2018 };

export function ExamPage() {
  const { examId } = useParams();
  const exam = EXAMS[examId];
  if (!exam) return <Navigate to="/" />;
  return (
    <ExamProvider exam={exam}>
      <ExamSession />
    </ExamProvider>
  );
}

function ExamSession() {
  const { exam, answers, flagged, timeLeft, currentIndex, setCurrentIndex, answerQuestion, toggleFlag, handleSubmit } = useExam();
  const [confirmSubmit, setConfirmSubmit] = useState(false);

  const question = exam.questions[currentIndex];
  const answeredCount = Object.values(answers).filter(v => v !== '' && v !== null && v !== undefined).length;

  function trySubmit() {
    if (answeredCount < exam.questions.length) {
      setConfirmSubmit(true);
    } else {
      handleSubmit();
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Exam Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50 px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="font-bold text-blue-600 hidden sm:block">Кенгуру {exam.year}</span>
          <div className="flex items-center gap-2">
            <ProgressBar value={answeredCount} max={exam.questions.length} className="w-24 sm:w-32" />
            <span className="text-sm text-gray-500 whitespace-nowrap">{answeredCount}/{exam.questions.length}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Timer seconds={timeLeft} />
          <Button onClick={trySubmit} variant="danger" size="sm">Предай</Button>
        </div>
      </div>

      <div className="flex flex-1 max-w-5xl mx-auto w-full px-4 py-6 gap-6">
        {/* Question navigation panel */}
        <div className="hidden sm:block w-44 shrink-0">
          <div className="sticky top-20 bg-white rounded-xl border border-gray-200 p-3">
            <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Въпроси</p>
            <div className="grid grid-cols-5 gap-1">
              {exam.questions.map((q, i) => {
                const answered = answers[q.id] !== undefined && answers[q.id] !== '' && answers[q.id] !== null;
                const isFlagged = flagged.has(q.id);
                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIndex(i)}
                    className={`w-8 h-8 rounded text-xs font-bold transition-colors ${
                      i === currentIndex ? 'ring-2 ring-blue-500' : ''
                    } ${
                      isFlagged ? 'bg-yellow-400 text-white' :
                      answered ? 'bg-blue-500 text-white' :
                      'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {q.number}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 space-y-1 text-xs text-gray-500">
              <div className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-blue-500 inline-block" /> Отговорен</div>
              <div className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-yellow-400 inline-block" /> Маркиран</div>
            </div>
          </div>
        </div>

        {/* Main question area */}
        <div className="flex-1 min-w-0">
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
            <ProblemCard question={question} questionNumber={currentIndex + 1} totalQuestions={exam.questions.length} />

            <div className="space-y-2">
              {question.type === 'numeric' ? (
                <NumericInput
                  value={answers[question.id] ?? ''}
                  onChange={val => answerQuestion(question.id, val)}
                />
              ) : (
                Object.entries(question.options).map(([letter, text]) => (
                  <OptionButton
                    key={letter}
                    letter={letter}
                    text={text}
                    selected={answers[question.id] === letter}
                    onClick={() => answerQuestion(question.id, letter)}
                  />
                ))
              )}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-gray-100">
              <button
                onClick={() => toggleFlag(question.id)}
                className={`text-sm px-3 py-1.5 rounded-lg transition-colors ${
                  flagged.has(question.id) ? 'bg-yellow-100 text-yellow-700' : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                {flagged.has(question.id) ? 'Маркиран' : 'Маркирай'}
              </button>
              <div className="flex gap-2">
                {currentIndex > 0 && (
                  <Button onClick={() => setCurrentIndex(i => i - 1)} variant="secondary" size="sm">Назад</Button>
                )}
                {currentIndex < exam.questions.length - 1 && (
                  <Button onClick={() => setCurrentIndex(i => i + 1)} size="sm">Напред</Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Confirm submit modal */}
      {confirmSubmit && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full space-y-4">
            <h2 className="text-lg font-bold text-gray-900">Предаване на изпита</h2>
            <p className="text-sm text-gray-600">
              Имаш {exam.questions.length - answeredCount} неотговорени въпроса.
              Сигурен ли си, че искаш да предадеш?
            </p>
            <div className="flex gap-2 justify-end">
              <Button onClick={() => setConfirmSubmit(false)} variant="secondary">Обратно</Button>
              <Button onClick={() => { setConfirmSubmit(false); handleSubmit(); }} variant="danger">Предай</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
