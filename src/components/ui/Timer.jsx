import { formatTime } from '../../utils/formatters';

export function Timer({ seconds }) {
  const isWarning = seconds < 300;
  const isCritical = seconds < 60;
  return (
    <span className={`font-mono text-xl font-bold tabular-nums ${
      isCritical ? 'text-red-600 animate-pulse' :
      isWarning ? 'text-orange-500' : 'text-gray-800'
    }`}>
      {formatTime(seconds)}
    </span>
  );
}
