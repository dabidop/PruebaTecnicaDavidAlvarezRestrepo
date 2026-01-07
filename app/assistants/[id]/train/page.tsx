'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { getAssistants } from '@/lib/storage';
import { Assistant } from '@/types/assistant';
import AssistantChat from '@/components/TrainAssistantChat';
import Link from 'next/link';

export default function TrainAssistantPage() {
  // hooks primero
  const [isClient, setIsClient] = useState(false);
  const [rules, setRules] = useState('');
  const [loading, setLoading] = useState(false);
  const [trained, setTrained] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const { id } = useParams();        // <-- no mover
  const assistants: Assistant[] = getAssistants();
  const assistant = assistants.find(a => a.id === id);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;  // <--- SOLO AQUÍ

  if (!isClient) return null;

  if (!assistant) {
    return (
      <div className="p-10 text-center text-gray-500">
        Asistente no encontrado
      </div>
    );
  }

  const handleTrain = () => {
    if (!rules.trim() && files.length === 0) {
      alert('Selecciona un archivo o escribe algo para entrenar al asistente');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setTrained(true); // <- activamos el chat aquí
      alert('🤖 El asistente ha sido entrenado con éxito');
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0E0820] to-[#36187D]">
      <main className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2">
            <Link href="/" className="text-white hover:text-gray-300 flex items-center">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </Link>

            <h1 className="text-2xl font-bold text-white">Entrenar asistente</h1>
          </div>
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
            <div className="rounded-lg border border-neutral-700 bg-white p-4 flex flex-col shadow-sm space-y-4">
              <h2 className="text-sm font-semibold text-black mb-3">
                Entrenamiento
              </h2>

              <textarea
                value={rules}
                onChange={e => setRules(e.target.value)}
                rows={10}
                placeholder="Describe cómo debe comportarse el asistente..."
                className="w-full rounded-md border border-neutral-700 bg-neutral-100 px-3 py-2 text-sm text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
              />

              {/* Cajón de arrastre */}
              <div
                className="rounded-md border border-dashed border-neutral-700 p-3 text-sm text-gray-400 hover:border-indigo-500 hover:bg-neutral-800 transition cursor-pointer"
                onClick={() => document.getElementById('fileInput')?.click()}
                onDragOver={e => e.preventDefault()}
                onDrop={e => {
                  e.preventDefault();
                  if (e.dataTransfer.files.length) {
                    setFiles(Array.from(e.dataTransfer.files));
                  }
                }}
              >
                {files.length
                  ? `Archivos seleccionados: ${files.map(f => f.name).join(', ')}`
                  : 'Arrastra aquí archivos de entrenamiento (opcional)'}
                <input
                  type="file"
                  id="fileInput"
                  className="hidden"
                  multiple
                  onChange={e => {
                    if (e.target.files?.length) setFiles(Array.from(e.target.files));
                  }}
                />
              </div>

              <button
                onClick={handleTrain}
                disabled={loading}
                className={`bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-5 py-2 rounded-lg shadow-md hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 cursor-pointer
                  ${loading ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-black text-white hover:bg-gray-800'}
                `}
              >
                {loading ? 'Entrenando...' : 'Entrenar asistente'}
              </button>
            </div>
          </div>

          {/* Chat */}
          <AssistantChat
            assistantName={assistant.name}
            trained={trained} // solo activo si entrenaste
          />

        </section>
      </main>
    </div>
  );
}
