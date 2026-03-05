import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceDot } from 'recharts';
import { formatDate } from '../../utils/formatters';

export function ScoreHistoryChart({ attempts, currentAttemptId }) {
  const data = [...attempts]
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .map((a, i) => ({
      name: `#${i + 1}`,
      date: formatDate(a.date),
      pct: Math.round((a.score / a.maxScore) * 100),
      score: a.score,
      maxScore: a.maxScore,
      isCurrent: a.id === currentAttemptId,
    }));

  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" tick={{ fontSize: 11 }} />
        <YAxis domain={[0, 100]} tickFormatter={v => `${v}%`} tick={{ fontSize: 11 }} />
        <Tooltip
          formatter={(v, _, props) => [`${props.payload.score}/${props.payload.maxScore} (${v}%)`, 'Резултат']}
          labelFormatter={(_, payload) => payload?.[0]?.payload?.date ?? ''}
        />
        <Line type="monotone" dataKey="pct" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4, fill: '#3b82f6' }} />
        {data.filter(d => d.isCurrent).map((d, i) => (
          <ReferenceDot key={i} x={d.name} y={d.pct} r={6} fill="#f59e0b" stroke="white" strokeWidth={2} />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
