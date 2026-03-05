import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Начало' },
  { to: '/history', label: 'История' },
  { to: '/curriculum', label: 'Учебен план' },
  { to: '/settings', label: 'Настройки' },
];

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <NavLink to="/" className="font-bold text-xl text-blue-600 flex items-center gap-2">
          🦘 Кенгуру
        </NavLink>
        <nav className="flex items-center gap-1">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  isActive ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
