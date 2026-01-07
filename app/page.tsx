'use client';

import { useEffect, useState } from 'react';
import { getAssistants } from '@/lib/storage';
import { Assistant } from '@/types/assistant';
import AssistantCard from '@/components/AssistantCard';
import AssistantModal from '@/components/AssistantModal';

export default function Home() {
  const [assistants, setAssistants] = useState<Assistant[]>([]);
  const [open, setOpen] = useState(false);
  const handleSaveAssistant = (assistant: Assistant) => {
    setAssistants(prev => {
      const exists = prev.find(a => a.id === assistant.id);

      let updated: Assistant[];

      if (exists) {
        // EDITAR
        updated = prev.map(a =>
          a.id === assistant.id ? assistant : a
        );
      } else {
        // CREAR
        updated = [...prev, assistant];
      }

      localStorage.setItem('assistants', JSON.stringify(updated));
      return updated;
    });
  };
  const handleDeleteAssistant = (id: string) => {
    const confirmed = confirm('¿Seguro que quieres eliminar este asistente?');
    if (!confirmed) return;

    const updated = assistants.filter(a => a.id !== id);
    setAssistants(updated);
    localStorage.setItem('assistants', JSON.stringify(updated));
  };
  const [editingAssistant, setEditingAssistant] = useState<Assistant | null>(null);
  const handleEdit = (assistant: Assistant) => {
    setEditingAssistant(assistant);
    setOpen(true);
  };


  useEffect(() => {
    setAssistants(getAssistants());
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0E0820] to-[#36187D]">
    <main className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6 ">
        <h1 className="text-2xl font-bold">Asistentes IA</h1>

        <button
          onClick={() => setOpen(true)}
          className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-5 py-2 rounded-lg shadow-md hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
        >
          Crear asistente IA
        </button>

        
      </div>

      {assistants.length === 0 ? (
        <div className="text-center text-gray-500 mt-20">
          <p className="text-4xl mb-2">🤖</p>
          <p className="text-lg">No hay asistentes creados</p>
          <p className="text-sm mt-2">
            Crea tu primer asistente IA para comenzar
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {assistants.map(assistant => (
            <AssistantCard
              key={assistant.id}
              assistant={assistant}
              onDelete={handleDeleteAssistant}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}
      
      {open && (
        <AssistantModal
          assistant={editingAssistant ?? undefined}
          onClose={() => {
            setOpen(false);
            setEditingAssistant(null);
          }}
          onSave={handleSaveAssistant}
        />
      )}

    </main>
    </div>
  );
}
