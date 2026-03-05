export function getQuestionPoints(questionNumber) {
  if (questionNumber <= 10) return 3;
  if (questionNumber <= 20) return 4;
  return 5;
}

export function calculateScore(questions, answers) {
  let score = 0;
  for (const q of questions) {
    const userAnswer = answers[q.id];
    if (userAnswer === undefined || userAnswer === null || userAnswer === '') continue;
    const correct = q.type === 'numeric'
      ? String(userAnswer).trim() === String(q.correct).trim()
      : userAnswer === q.correct;
    if (correct) score += q.points;
  }
  return score;
}

export function getMaxScore(questions) {
  return questions.reduce((sum, q) => sum + q.points, 0);
}

export function buildTopicBreakdown(questions, answers) {
  const map = {};
  for (const q of questions) {
    if (!map[q.topic]) {
      map[q.topic] = { topic: q.topic, correct: 0, total: 0, points: 0, maxPoints: 0 };
    }
    map[q.topic].total += 1;
    map[q.topic].maxPoints += q.points;
    const userAnswer = answers[q.id];
    if (userAnswer !== undefined && userAnswer !== null && userAnswer !== '') {
      const correct = q.type === 'numeric'
        ? String(userAnswer).trim() === String(q.correct).trim()
        : userAnswer === q.correct;
      if (correct) {
        map[q.topic].correct += 1;
        map[q.topic].points += q.points;
      }
    }
  }
  return Object.values(map);
}

export function buildDifficultyBreakdown(questions, answers) {
  const map = {
    1: { difficulty: 1, label: 'Лесни', correct: 0, total: 0 },
    2: { difficulty: 2, label: 'Средни', correct: 0, total: 0 },
    3: { difficulty: 3, label: 'Трудни', correct: 0, total: 0 },
  };
  for (const q of questions) {
    map[q.difficulty].total += 1;
    const userAnswer = answers[q.id];
    if (userAnswer !== undefined && userAnswer !== null && userAnswer !== '') {
      const correct = q.type === 'numeric'
        ? String(userAnswer).trim() === String(q.correct).trim()
        : userAnswer === q.correct;
      if (correct) map[q.difficulty].correct += 1;
    }
  }
  return Object.values(map);
}
