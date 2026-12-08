import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
});

export interface Entry {
  id: number;
  intensity: number;
  triggers: string[];
  comment: string | null;
  created_at: string;
}

export interface StatsSummary {
  total_entries: number;
  total_this_month: number;
  average_intensity: number;
  top_triggers: { trigger: string; count: number }[];
  by_date: { date: string; avg_intensity: number }[];
  recommendation: string;
}

export const getEntries = async (): Promise<Entry[]> => {
  const { data } = await api.get('/entries');
  return data;
};

export const getStats = async (): Promise<StatsSummary> => {
  const { data } = await api.get('/stats/summary');
  return data;
};

export const createEntry = async (entry: { intensity: number; triggers: string[]; comment?: string }) => {
  const { data } = await api.post('/entries', entry);
  return data;
};

export const deleteEntry = async (id: number) => {
  await api.delete(`/entries/${id}`);
};

// --- Лекарства ---
export interface Medication {
  id: number;
  name: string;
  helped: boolean;
  effect_time: string | null;
  created_at: string;
}

export const getMedications = async (): Promise<Medication[]> => {
  const { data } = await api.get('/medications');
  return data;
};

export const createMedication = async (med: { name: string; helped: boolean; effect_time?: string }) => {
  const { data } = await api.post('/medications', med);
  return data;
};

export const deleteMedication = async (id: number) => {
  await api.delete(`/medications/${id}`);
};

// --- Заметки ---
export interface Note {
  id: number;
  text: string;
  created_at: string;
}

export const getNotes = async (): Promise<Note[]> => {
  const { data } = await api.get('/notes');
  return data;
};

export const createNote = async (note: { text: string }) => {
  const { data } = await api.post('/notes', note);
  return data;
};

export const deleteNote = async (id: number) => {
  await api.delete(`/notes/${id}`);
};