import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getNotes, createNote, deleteNote } from '../api';

export default function Notes() {
  const [text, setText] = useState('');
  const queryClient = useQueryClient();

  const { data: notes, isLoading } = useQuery({
    queryKey: ['notes'],
    queryFn: getNotes,
  });

  const createMutation = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      setText('');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      createMutation.mutate({ text });
    }
  };

  if (isLoading) return <div className="text-center mt-10 text-strawberry-primary">Загрузка...</div>;

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-strawberry-primary text-center mb-8">Мои заметки</h1>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-md mb-8 flex flex-col gap-4">
        <textarea 
          value={text} 
          onChange={(e) => setText(e.target.value)}
          placeholder="Опишите свои мысли, ощущения или вопросы к врачу..."
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-strawberry-primary outline-none resize-none"
          rows={4}
          required
        />
        <button 
          type="submit" 
          disabled={createMutation.isPending}
          className="bg-strawberry-primary text-white font-bold py-3 rounded-xl hover:bg-red-700 transition-colors disabled:opacity-50"
        >
          {createMutation.isPending ? 'Сохраняем...' : 'Сохранить заметку'}
        </button>
      </form>

      <div className="space-y-4">
        {notes?.length === 0 ? (
          <p className="text-center text-gray-500">Здесь пока пусто. Самое время записать что-то важное!</p>
        ) : (
          notes?.map((note) => (
            <div key={note.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 relative group">
              <p className="text-text-dark whitespace-pre-wrap">{note.text}</p>
              <p className="text-xs text-gray-400 mt-3">
                {new Date(note.created_at).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}
              </p>
              <button 
                onClick={() => deleteMutation.mutate(note.id)}
                className="absolute top-4 right-4 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                title="Удалить"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}