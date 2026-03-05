import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export function DifficultyBarChart({ difficultyBreakdown }) {
  const data = (difficultyBreakdown || []).map(d => ({
    name: d.label,
    pct: d.total > 0 ? Math.round((d.correct / d.total) * 100) : 0,
    correct: d.correct,
    total: d.total,
  }));

  const colors = ['#22c55e', '#f59e0b', '#ef4444'];
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
        <YAxis domain={[0, 100]} tickFormatter={v => `${v}%`} tick={{ fontSize: 11 }} />
        <Tooltip formatter={(v, _, props) => [`${props.payload.correct}/${props.payload.total} (${v}%)`, 'Верни']} />
        <Bar dataKey="pct" radius={[4, 4, 0, 0]}>
          {data.map((_, i) => <Cell key={i} fill={colors[i]} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
