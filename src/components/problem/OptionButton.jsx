export function OptionButton({ letter, text, selected, correct, wrong, disabled, onClick }) {
  let style = 'border-gray-200 bg-white text-gray-800 hover:border-blue-400 hover:bg-blue-50';
  if (correct) style = 'border-green-500 bg-green-50 text-green-800';
  else if (wrong) style = 'border-red-500 bg-red-50 text-red-800';
  else if (selected) style = 'border-blue-500 bg-blue-50 text-blue-800';

  const dotStyle = correct
    ? 'bg-green-500 text-white'
    : wrong
    ? 'bg-red-500 text-white'
    : selected
    ? 'bg-blue-500 text-white'
    : 'bg-gray-100 text-gray-600';

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg border-2 text-left transition-all disabled:cursor-default ${style}`}
    >
      <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${dotStyle}`}>
        {letter}
      </span>
      <span className="text-sm flex-1">{text}</span>
      {correct && <span className="ml-auto text-green-600 font-bold">✓</span>}
      {wrong && <span className="ml-auto text-red-600 font-bold">✗</span>}
    </button>
  );
}
