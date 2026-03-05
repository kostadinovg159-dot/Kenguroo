import { useParams, useNavigate, Navigate } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { TopicBarChart } from '../components/charts/TopicBarChart';
import { DifficultyBarChart } from '../components/charts/DifficultyBarChart';
import { ScoreHistoryChart } from '../components/charts/ScoreHistoryChart';
import { formatDate, formatTime } from '../utils/formatters';

export function ResultsPage() {
  const { attemptId } = useParams();
  const { attempts } = useApp();
  const navigate = useNavigate();

  const attempt = attempts.find(a => a.id === attemptId);
  if (!attempt) return <Navigate to="/" />;

  const pct = Math.round((attempt.score / attempt.maxScore) * 100);
  const emoji = pct >= 80 ? '🏆' : pct >= 60 ? '🎉' : pct >= 40 ? '💪' : '📚';
  const examAttempts = attempts.filter(a => a.examId === attempt.examId);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h1 className="text-2xl font-bold text-gray-900">Резултати</h1>
        <p className="text-sm text-gray-500">{formatDate(attempt.date)}</p>
      </div>

      {/* Score card */}
      <Card className="text-center">
        <CardBody className="py-8">
          <div className="text-5xl mb-3">{emoji}</div>
          <div className="text-4xl font-bold text-blue-700 mb-1">
            {attempt.score} / {attempt.maxScore}
          </div>
          <div className="text-xl text-gray-600 mb-2">{pct}%</div>
          <div className="text-sm text-gray-500">Използвано време: {formatTime(attempt.timeUsed)}</div>
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader><h2 className="font-semibold text-gray-800">По тема</h2></CardHeader>
          <CardBody>
            <TopicBarChart topicBreakdown={attempt.topicBreakdown} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader><h2 className="font-semibold text-gray-800">По трудност</h2></CardHeader>
          <CardBody>
            <DifficultyBarChart difficultyBreakdown={attempt.difficultyBreakdown} />
          </CardBody>
        </Card>
      </div>

      {examAttempts.length > 1 && (
        <Card>
          <CardHeader><h2 className="font-semibold text-gray-800">История на резултатите</h2></CardHeader>
          <CardBody>
            <ScoreHistoryChart attempts={examAttempts} currentAttemptId={attempt.id} />
          </CardBody>
        </Card>
      )}

      <div className="flex gap-3 flex-wrap">
        <Button onClick={() => navigate(`/review/${attempt.id}`)}>Прегледай отговорите</Button>
        <Button onClick={() => navigate('/')} variant="secondary">Ново начало</Button>
        <Button onClick={() => navigate('/curriculum')} variant="ghost">Учебен план</Button>
      </div>
    </div>
  );
}
