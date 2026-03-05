export function NumericInput({ value, onChange, disabled, showResult, correct }) {
  const isCorrect = showResult && String(value) === String(correct);
  const isWrong = showResult && String(value) !== String(correct) && value !== '' && value !== undefined && value !== null;

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        Твоят отговор (число):
      </label>
      <div className="flex items-center gap-3">
        <input
          type="number"
          value={value ?? ''}
          onChange={e => onChange(e.target.value === '' ? '' : Number(e.target.value))}
          disabled={disabled}
          className={`w-32 px-4 py-3 text-xl font-mono text-center border-2 rounded-lg focus:outline-none focus:ring-2 ${
            isCorrect ? 'border-green-500 bg-green-50' :
            isWrong ? 'border-red-500 bg-red-50' :
            'border-gray-300 focus:border-blue-500 focus:ring-blue-200'
          }`}
        />
        {showResult && (
          <div className="text-sm">
            {isCorrect
              ? <span className="text-green-600 font-semibold">✓ Вярно!</span>
              : <span className="text-red-600">Верен отговор: <strong>{correct}</strong></span>}
          </div>
        )}
      </div>
    </div>
  );
}
