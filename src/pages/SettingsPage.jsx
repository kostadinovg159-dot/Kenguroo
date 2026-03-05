import { useState } from 'react';
import { useApp } from '../hooks/useApp';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardBody } from '../components/ui/Card';

export function SettingsPage() {
  const { settings, saveSettings } = useApp();
  const [key, setKey] = useState(settings.anthropicApiKey || '');
  const [show, setShow] = useState(false);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    saveSettings({ ...settings, anthropicApiKey: key.trim() });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Настройки</h1>
      <Card>
        <CardHeader>
          <h2 className="font-semibold text-gray-800">Anthropic API ключ</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p className="text-sm text-gray-600">
            Необходим за AI функции (обяснения, подсказки, учебен план).
          </p>
          <div className="relative">
            <input
              type={show ? 'text' : 'password'}
              value={key}
              onChange={e => setKey(e.target.value)}
              placeholder="sk-ant-..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 pr-20"
            />
            <button
              type="button"
              onClick={() => setShow(s => !s)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-500 hover:text-gray-700 px-1"
            >
              {show ? 'Скрий' : 'Покажи'}
            </button>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-xs text-amber-800">
            Ключът се съхранява локално в браузъра ти (localStorage). Не се изпраща на сървър.
          </div>
          <Button onClick={handleSave} variant={saved ? 'success' : 'primary'}>
            {saved ? 'Запазено!' : 'Запази'}
          </Button>
        </CardBody>
      </Card>
    </div>
  );
}
