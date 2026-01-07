'use client';

import { useParams } from 'next/navigation';
import { useState } from 'react';
import { getAssistants } from '@/lib/storage';
import { Assistant } from '@/types/assistant';

export default function TrainAssistantPage() {
  const { id } = useParams();
  const assistants: Assistant[] = getAssistants();
  const assistant = assistants.find(a => a.id === id);

  const [rules, setRules] = useState('');
  const [loading, setLoading] = useState(false);

  if (!assistant) {
    return (
      <div className="p-10 text-center text-gray-500">
        Asistente no encontrado
      </div>
    );
  }

  const handleTrain = () => {
    if (!rules.trim()) return;

    setLoading(true);

    // Placeholder (según PDF)
    setTimeout(() => {
      setLoading(false);
      alert('Entrenamiento guardado (mock)');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0E0820] to-[#36187D]">
    <main className="max-w-6xl mx-auto p-6 space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">
          Entrenar asistente
        </h1>
        <p className="text-white mt-1">
          Define cómo debe comportarse este asistente
        </p>
      </div>

      {/* Assistant info */}
      <section className="rounded-lg border bg-white p-4 flex flex-col gap-1">
        <span className="text-sm font-medium text-gray-900">
          {assistant.name}
        </span>
        <span className="text-sm text-gray-500">
          {assistant.language} · {assistant.tone}
        </span>
      </section>

      {/* Training area */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">  
        <div className="lg:col-span-8">
          <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-4 space-y-4">
            <h2 className="text-sm font-semibold text-white">
              Entrenamiento
            </h2>

            <textarea
              value={rules}
              onChange={e => setRules(e.target.value)}
              rows={10}
              placeholder="Describe cómo debe comportarse el asistente..."
              className="w-full rounded-md border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
            />

            <div className="rounded-md border border-dashed border-neutral-700 p-3 text-sm text-gray-500">
              Arrastra aquí un PDF o archivo de entrenamiento (opcional)
            </div>

            <button
              onClick={handleTrain}
              className="bg-white text-black rounded-md px-4 py-2 text-sm font-medium hover:bg-gray-200 transition"
            >
              Entrenar asistente
            </button>
          </div>
        </div>

        {/* Chat */}
        <div className="lg:col-span-4">
          <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-4 flex flex-col">
            <h2 className="text-sm font-semibold text-white mb-3">
              Chat simulado
            </h2>

            <div className="flex-1 space-y-3 text-sm overflow-y-auto">
              <div className="bg-neutral-800 rounded-md p-2 text-gray-300">
                Hola, ¿qué puedes hacer?
              </div>

              <div className="bg-neutral-950 border border-neutral-800 rounded-md p-2 text-white self-end">
                Puedo ayudarte según las instrucciones configuradas.
              </div>
            </div>

            <p className="mt-3 text-xs text-gray-500">
              Vista previa basada en el entrenamiento actual
            </p>
          </div>
        </div>
      </section>

      {/* Actions */}
      <div className="flex justify-end">
        <button
          onClick={handleTrain}
          disabled={!rules.trim() || loading}
          className={`px-5 py-2 rounded-md text-sm font-medium transition
            ${
              loading || !rules.trim()
                ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                : 'bg-black text-white hover:bg-gray-800'
            }
          `}
        >
          {loading ? 'Entrenando...' : 'Entrenar asistente'}
        </button>
      </div>

    </main>
    </div>
  );
}
