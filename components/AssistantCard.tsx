import { Assistant } from '@/types/assistant';
import { Trash2, Pencil, Dumbbell } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Props {
  assistant: Assistant;
  onDelete: (id: string) => void;
  onEdit: (assistant: Assistant) => void;
}

export default function AssistantCard({ assistant, onDelete, onEdit }: Props) {
    const router = useRouter();
  return (
    <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-5 py-4 hover:shadow-sm transition">
      
      {/* Info */}
      <div className="flex flex-col gap-1">
        <h2 className="text-sm font-semibold text-gray-900">
          {assistant.name}
        </h2>

        <div className="flex gap-2 text-xs">
          <span className="rounded-full bg-gray-100 px-2 py-0.5 text-gray-600">
            {assistant.language}
          </span>
          <span className="rounded-full bg-gray-100 px-2 py-0.5 text-gray-600">
            {assistant.tone}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <button
        title="Entrenar asistente"
        onClick={() => router.push(`/assistants/${assistant.id}/train`)}
        className="text-gray-500 hover:text-green-600 transition transform hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
        >
        <Dumbbell size={25} />
        </button>

        <button
          title="Editar asistente"
          onClick={() => onEdit(assistant)}
          className="text-gray-500 hover:text-indigo-600 transition transform hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
        >
          <Pencil size={25} />
        </button>

        <button
          title="Eliminar asistente"  
          onClick={() => onDelete(assistant.id)}
          className="text-gray-500 hover:text-red-600 transition transform hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
        >
          <Trash2 size={25} />
        </button>
      </div>
    </div>
  );
}
