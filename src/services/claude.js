import Anthropic from '@anthropic-ai/sdk';

function getClient() {
  const settings = JSON.parse(localStorage.getItem('km_settings') || '{}');
  const apiKey = settings.anthropicApiKey;
  if (!apiKey) throw new Error('Няма въведен API ключ. Отиди в Настройки.');
  return new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
}

export async function explainAnswer(question, userAnswer, correctAnswer) {
  const client = getClient();
  const optionsText = question.options
    ? Object.entries(question.options).map(([k, v]) => `${k}) ${v}`).join(', ')
    : '';
  const prompt = `Ти си учител по математика за 1. клас. Обясни на ученик защо отговорът е "${correctAnswer}", а не "${userAnswer}".

Въпрос: ${question.text}
${optionsText ? `Варианти: ${optionsText}` : ''}
Верен отговор: ${correctAnswer}
Отговор на ученика: ${userAnswer}

Дай кратко, ясно обяснение на български за дете от 7-8 години. До 5 изречения.`;

  const message = await client.messages.create({
    model: 'claude-opus-4-6',
    max_tokens: 300,
    messages: [{ role: 'user', content: prompt }],
  });
  return message.content[0].text;
}

export async function getHint(question) {
  const client = getClient();
  const optionsText = question.options
    ? Object.entries(question.options).map(([k, v]) => `${k}) ${v}`).join(', ')
    : '';
  const prompt = `Ти си учител по математика за 1. клас. Дай подсказка (без да казваш отговора) за следния въпрос на български. До 3 изречения.

Въпрос: ${question.text}
${optionsText ? `Варианти: ${optionsText}` : ''}`;

  const message = await client.messages.create({
    model: 'claude-opus-4-6',
    max_tokens: 200,
    messages: [{ role: 'user', content: prompt }],
  });
  return message.content[0].text;
}

export async function generateStudyPlan(attempts, allQuestions) {
  const client = getClient();
  const weakTopics = getWeakTopics(attempts, allQuestions);
  const prompt = `Ти си учител по математика. Създай 4-седмичен учебен план на български за ученик от 1. клас, подготвящ се за Математическо кенгуру.

Слабите теми на ученика (от ${attempts.length} опита):
${weakTopics.map(t => `- ${t.topic}: ${t.correct}/${t.total} верни`).join('\n')}

Върни САМО валиден JSON (без markdown):
{
  "summary": "кратко обобщение 2-3 изречения",
  "weeks": [
    {
      "week": 1,
      "focus": "тема",
      "activities": ["дейност 1", "дейност 2", "дейност 3"]
    }
  ]
}`;

  const message = await client.messages.create({
    model: 'claude-opus-4-6',
    max_tokens: 800,
    messages: [{ role: 'user', content: prompt }],
  });
  return JSON.parse(message.content[0].text);
}

function getWeakTopics(attempts, allQuestions) {
  const map = {};
  for (const attempt of attempts) {
    for (const q of allQuestions) {
      if (!map[q.topic]) map[q.topic] = { topic: q.topic, correct: 0, total: 0 };
      map[q.topic].total += 1;
      const ans = attempt.answers[q.id];
      if (ans !== undefined && ans !== null && ans !== '') {
        const correct = q.type === 'numeric'
          ? String(ans).trim() === String(q.correct).trim()
          : ans === q.correct;
        if (correct) map[q.topic].correct += 1;
      }
    }
  }
  return Object.values(map).sort((a, b) => (a.correct / a.total) - (b.correct / b.total));
}
