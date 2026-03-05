import { useState } from 'react';

export function SolutionBlock({ solution, alwaysOpen = false }) {
  const [open, setOpen] = useState(alwaysOpen);
  return (
    <div className="mt-4 border border-gray-200 rounded-lg overflow-hidden">
      {!alwaysOpen && (
        <button
          onClick={() => setOpen(o => !o)}
          className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 text-sm font-medium text-gray-700 hover:bg-gray-100"
        >
          <span>Решение</span>
          <span>{open ? '▲' : '▼'}</span>
        </button>
      )}
      {open && (
        <div className="px-4 py-3 bg-amber-50 border-t border-amber-100">
          <p className="text-sm text-amber-900 whitespace-pre-line">{solution}</p>
        </div>
      )}
    </div>
  );
}
