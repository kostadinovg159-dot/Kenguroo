import { useNavigate } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import { Button } from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { formatDate, formatScore } from '../utils/formatters';
import exam2018 from '../data/exams/2018.json';

const EXAMS = [exam2018];

export function HomePage() {
  const { attempts } = useApp();
  const navigate = useNavigate();
  const recent = attempts.slice(0, 3);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Математическо кенгуру</h1>
        <p className="text-gray-500 mt-1">Подготовка за олимпиада — 1. клас</p>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-gray-800 mb-3">Налични изпити</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {EXAMS.map(exam => {
            const examAttempts = attempts.filter(a => a.examId === exam.id);
            const best = examAttempts.length > 0
              ? Math.max(...examAttempts.map(a => a.score))
              : null;
            return (
              <Card key={exam.id} className="hover:shadow-md transition-shadow">
                <CardBody className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{exam.year}</h3>
                      <p className="text-sm text-gray-500">{exam.title}</p>
                    </div>
                    <Badge color="blue">{exam.grade}. клас</Badge>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600 flex-wrap">
                    <span>⏱ {exam.duration} мин.</span>
                    <span>📝 {exam.questions.length} въпроса</span>
                    {best !== null && <span>🏆 Най-добър: {best} т.</span>}
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <Button onClick={() => navigate(`/exam/${exam.id}`)} size="sm">
                      Започни изпит
                    </Button>
                    {examAttempts.length > 0 && (
                      <Button onClick={() => navigate('/history')} variant="secondary" size="sm">
                        История ({examAttempts.length})
                      </Button>
                    )}
                  </div>
                </CardBody>
              </Card>
            );
          })}
        </div>
      </div>

      {recent.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-3">Последни опити</h2>
          <div className="space-y-2">
            {recent.map(attempt => (
              <Card key={attempt.id}>
                <CardBody className="flex items-center justify-between py-3">
                  <div>
                    <span className="font-medium text-gray-800">Изпит {attempt.examId}</span>
                    <span className="text-sm text-gray-500 ml-3">{formatDate(attempt.date)}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-blue-700">{formatScore(attempt.score, attempt.maxScore)}</span>
                    <Button onClick={() => navigate(`/review/${attempt.id}`)} variant="ghost" size="sm">
                      Преглед
                    </Button>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
