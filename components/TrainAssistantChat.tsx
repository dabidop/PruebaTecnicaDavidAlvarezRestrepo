import { useState } from 'react';

interface ChatProps {
  assistantName: string;
  trained: boolean;
}

export default function AssistantChat({ assistantName, trained }: ChatProps) {
  const [messages, setMessages] = useState<{ from: 'user' | 'bot'; text: string }[]>([]);
  const [input, setInput] = useState('');
  const [responseIndex, setResponseIndex] = useState(0);

  const botResponses = [
    `Hola, soy tu asistente ${assistantName}, ¿en qué puedo ayudarte?`,
    'Estoy aquí para ayudarte con tus tareas y consultas.',
    'Puedo responder preguntas y dar sugerencias según mi entrenamiento.',
    'Estoy aprendiendo continuamente para mejorar mis respuestas.',
    'Si quieres, podemos seguir practicando con más ejemplos.'
  ];

  const handleSend = () => {
    if (!input.trim() || !trained) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { from: 'user', text: userMessage }]);
    setInput('');

    // Respuesta del bot
    setTimeout(() => {
      const botMessage = botResponses[responseIndex % botResponses.length];
      setMessages(prev => [...prev, { from: 'bot', text: botMessage }]);
      setResponseIndex(prev => prev + 1);
    }, 500);
  };

  return (
    <div className="lg:col-span-4 rounded-lg border border-neutral-700 bg-white p-4 flex flex-col shadow-sm h-[403px]">
        <h2 className="text-sm font-semibold text-black mb-3">Chat simulado</h2>

        {!trained && (
            <div className="flex-1 flex items-center justify-center text-gray-500">
            Entrena el asistente para poder chatear
            </div>
        )}

        {trained && (
            <>
            {/* Mensajes */}
            <div className="flex-1 space-y-3 overflow-y-auto mb-3">
                {messages.map((m, idx) => (
                <div
                    key={idx}
                    className={`p-2 rounded-md ${
                    m.from === 'user'
                        ? 'bg-purple-100 text-black self-end'
                        : 'bg-gray-100 text-black self-start'
                    }`}
                >
                    {m.text}
                </div>
                ))}
            </div>

            {/* Input */}
            <div className="flex gap-2">
                <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                className="flex-1 border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-black"
                placeholder="Escribe un mensaje..."
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                />
                <button
                onClick={handleSend}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2 rounded-lg shadow-md hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                >
                Enviar
                </button>
            </div>
            </>
        )}
    </div>
  );
}
