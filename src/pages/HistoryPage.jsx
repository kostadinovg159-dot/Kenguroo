import { useNavigate } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import { Card, CardBody } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { formatDate, formatTime } from '../utils/formatters';

export function HistoryPage() {
  const { attempts } = useApp();
  const navigate = useNavigate();

  if (attempts.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-4xl mb-4">📋</div>
        <h2 className="text-xl font-semibold text-gray-700 mb-2">Няма опити все още</h2>
        <p className="text-gray-500 mb-6">Реши изпит, за да видиш историята си.</p>
        <Button onClick={() => navigate('/')}>Към изпитите</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">История на опитите</h1>
      <div className="space-y-3">
        {attempts.map(attempt => {
          const pct = Math.round((attempt.score / attempt.maxScore) * 100);
          return (
            <Card key={attempt.id}>
              <CardBody className="flex items-center justify-between flex-wrap gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-gray-800">Изпит {attempt.examId}</span>
                    <Badge color={pct >= 70 ? 'green' : pct >= 40 ? 'yellow' : 'red'}>{pct}%</Badge>
                  </div>
                  <div className="text-sm text-gray-500 flex gap-3 flex-wrap">
                    <span>{formatDate(attempt.date)}</span>
                    <span>{formatTime(attempt.timeUsed)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-blue-700 text-lg whitespace-nowrap">
                    {attempt.score} / {attempt.maxScore}
                  </span>
                  <div className="flex gap-2">
                    <Button onClick={() => navigate(`/results/${attempt.id}`)} variant="secondary" size="sm">
                      Резултати
                    </Button>
                    <Button onClick={() => navigate(`/review/${attempt.id}`)} size="sm">
                      Преглед
                    </Button>
                  </div>
                </div>
              </CardBody>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
