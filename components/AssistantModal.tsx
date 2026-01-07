import { useState } from 'react';
import { Assistant } from '@/types/assistant';

interface Props {
  onClose: () => void;
  onSave: (assistant: Assistant) => void;
  assistant?: Assistant; 
}


export default function AssistantModal({ onClose, onSave, assistant }: Props) {
    const isEdit = Boolean(assistant);

    const [name, setName] = useState(assistant?.name ?? '');
    const [language, setLanguage] = useState(assistant?.language ?? '');
    const [tone, setTone] = useState(assistant?.tone ?? '');
    const [error, setError] = useState('');
    const [step, setStep] = useState<1 | 2>(1);
    const [shortPct, setShortPct] = useState(assistant?.responseLength?.short ?? 0);
    const [mediumPct, setMediumPct] = useState(assistant?.responseLength?.medium ?? 0);
    const [longPct, setLongPct] = useState(assistant?.responseLength?.long ?? 0);
    const [audioEnabled, setAudioEnabled] = useState(assistant?.audioEnabled ?? false);
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-md rounded-lg p-6">
        <div className="flex items-center justify-center mb-6 gap-2">
        <div className={`w-8 h-2 rounded-full ${step === 1 ? 'bg-indigo-600' : 'bg-gray-300'}`}></div>
        <div className={`w-8 h-2 rounded-full ${step === 2 ? 'bg-indigo-600' : 'bg-gray-300'}`}></div>
        </div>
        <h2 className="text-xl font-semibold mb-4 text-gray-700 text-center">
        Crear asistente
        </h2>  

        {step === 1 && (
        <>
        {error && (
        <div className="mb-4 text-sm text-red-600">
            {error}
        </div>
        )}
            <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">
                Nombre
                </label>
                <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-700"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">
                Idioma
                </label>
                <select
                value={language}
                onChange={e => setLanguage(e.target.value)}
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-700"
                >
                <option value="">Selecciona un idioma</option>
                <option value="Español">Español</option>
                <option value="Inglés">Inglés</option>
                <option value="Portugués">Portugués</option>
                </select>
            </div>

            <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">
                Tono
                </label>
                <select
                value={tone}
                onChange={e => setTone(e.target.value)}
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-700"
                >
                <option value="">Selecciona un tono</option>
                <option value="Formal">Formal</option>
                <option value="Casual">Casual</option>
                <option value="Profesional">Profesional</option>
                <option value="Amigable">Amigable</option>
                </select>
            </div>
            </div>

            <div className="mt-6 flex justify-between">
            <button
                onClick={onClose}
                className="text-sm text-gray-600 hover:text-black cursor-pointer"
            >
                Cancelar
            </button>

            <button
                onClick={() => {
                if (name.length < 3) {
                    setError('El nombre debe tener al menos 3 caracteres');
                    return;
                }
                if (!language || !tone) {
                    setError('Completa todos los campos');
                    return;
                }

                setError('');
                setStep(2);
                }}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-5 py-2 rounded-lg shadow-md hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
                Siguiente
            </button>
            </div>
        </>
        )}

        {step === 2 && (
        <>
            <h2 className="text-xl font-semibold mb-4 text-gray-700 text-center">
            Configuración de respuestas
            </h2>

            {error && (
            <div className="mb-4 text-sm text-red-600">
                {error}
            </div>
            )}

            <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">
                Respuestas cortas (%)
                </label>
                <input
                type="number"
                value={shortPct}
                onChange={e => setShortPct(Number(e.target.value))}
                className="w-full border rounded px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">
                Respuestas medias (%)
                </label>
                <input
                type="number"
                value={mediumPct}
                onChange={e => setMediumPct(Number(e.target.value))}
                className="w-full border rounded px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">
                Respuestas largas (%)
                </label>
                <input
                type="number"
                value={longPct}
                onChange={e => setLongPct(Number(e.target.value))}
                className="w-full border rounded px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
            </div>

            <div className="flex items-center gap-2">
                <input
                className='cursor-pointer'
                type="checkbox"
                checked={audioEnabled}
                onChange={e => setAudioEnabled(e.target.checked)}
                />
                <span className="text-sm text-gray-700 ">
                Habilitar respuestas de audio
                </span>
            </div>
            </div>

            <div className="mt-6 flex justify-between">
            <button
                onClick={() => setStep(1)}
                className="text-sm text-gray-600 hover:text-black cursor-pointer"
            >
                Atrás
            </button>

            <button
                onClick={() => {
                const total = shortPct + mediumPct + longPct;
                if (total !== 100) {
                    setError('La suma de porcentajes debe ser 100');
                    return;
                }

                const newAssistant: Assistant = {
                id: isEdit ? assistant!.id : crypto.randomUUID(),
                name,
                language,
                tone,
                responseLength: {
                    short: shortPct,
                    medium: mediumPct,
                    long: longPct,
                },
                audioEnabled,
                rules: '',
                };

                setError('');
                onSave(newAssistant);
                onClose();
                }}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-5 py-2 rounded-lg shadow-md hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
                Guardar
            </button>
            </div>
        </>
        )}

      </div>
    </div>
  );
}
