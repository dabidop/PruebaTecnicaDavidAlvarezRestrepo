import { Assistant } from '@/types/assistant';

const STORAGE_KEY = 'assistants';

export function getAssistants(): Assistant[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveAssistants(assistants: Assistant[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(assistants));
}

export function addAssistant(assistant: Assistant) {
  const assistants = getAssistants();
  saveAssistants([...assistants, assistant]);
}

export function updateAssistant(updated: Assistant) {
  const assistants = getAssistants().map(a =>
    a.id === updated.id ? updated : a
  );
  saveAssistants(assistants);
}

export function deleteAssistant(id: string) {
  const assistants = getAssistants().filter(a => a.id !== id);
  saveAssistants(assistants);
}
