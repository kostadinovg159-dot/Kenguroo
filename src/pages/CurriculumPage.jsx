import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import { generateStudyPlan } from '../services/claude';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import exam2018 from '../data/exams/2018.json';

const ALL_QUESTIONS = exam2018.questions;
const MIN_ATTEMPTS = 3;

export function CurriculumPage() {
  const { attempts, settings } = useApp();
  const navigate = useNavigate();
  const [plan, setPlan] = useState(() => {
    try { return JSON.parse(localStorage.getItem('km_curriculum') || 'null'); } catch { return null; }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const hasApiKey = Boolean(settings.anthropicApiKey);
  const hasEnoughAttempts = attempts.length >= MIN_ATTEMPTS;

  async function handleGenerate() {
    setLoading(true);
    setError(null);
    try {
      const result = await generateStudyPlan(attempts, ALL_QUESTIONS);
      setPlan(result);
      localStorage.setItem('km_curriculum', JSON.stringify(result));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (!hasEnoughAttempts) {
    return (
      <div className="text-center py-16">
        <div className="text-4xl mb-4">📅</div>
        <h2 className="text-xl font-semibold text-gray-700 mb-2">
          Нужни са поне {MIN_ATTEMPTS} опита
        </h2>
        <p className="text-gray-500 mb-2">
          Имаш {attempts.length} {attempts.length === 1 ? 'опит' : 'опита'}.
          Реши изпита още {MIN_ATTEMPTS - attempts.length}{' '}
          {MIN_ATTEMPTS - attempts.length === 1 ? 'път' : 'пъти'}.
        </p>
        <Button onClick={() => navigate('/')} variant="secondary" className="mt-4">
          Към изпитите
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Учебен план</h1>
          <p className="text-gray-500 text-sm mt-1">
            Персонализиран от AI въз основа на {attempts.length} опита
          </p>
        </div>
        <Button
          onClick={handleGenerate}
          disabled={!hasApiKey || loading}
          title={!hasApiKey ? 'Добави API ключ в Настройки' : ''}
        >
          {loading ? 'Генерира...' : plan ? 'Обнови плана' : 'Генерирай план'}
        </Button>
      </div>

      {!hasApiKey && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-800">
          За да генерираш план, добави Anthropic API ключ в{' '}
          <button className="underline font-medium" onClick={() => navigate('/settings')}>
            Настройки
          </button>.
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {plan && (
        <div className="space-y-4">
          <Card>
            <CardBody>
              <p className="text-gray-700 leading-relaxed">{plan.summary}</p>
            </CardBody>
          </Card>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {plan.weeks.map(week => (
              <Card key={week.week}>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Badge color="blue">Седмица {week.week}</Badge>
                    <span className="font-semibold text-gray-800">{week.focus}</span>
                  </div>
                </CardHeader>
                <CardBody>
                  <ul className="space-y-1">
                    {week.activities.map((act, i) => (
                      <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                        <span className="text-blue-500 mt-0.5 shrink-0">•</span>
                        {act}
                      </li>
                    ))}
                  </ul>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      )}

      {!plan && !loading && (
        <div className="text-center py-12 text-gray-400">
          <div className="text-3xl mb-2">✨</div>
          <p>Натисни бутона, за да получиш персонализирана програма.</p>
        </div>
      )}
    </div>
  );
}
