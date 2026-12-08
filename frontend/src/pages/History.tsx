import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getEntries, deleteEntry } from '../api';

export default function History() {
  const queryClient = useQueryClient();
  
  const { data: entries, isLoading, isError } = useQuery({
    queryKey: ['entries'],
    queryFn: getEntries,
  });

  const mutation = useMutation({
    mutationFn: deleteEntry,
    onSuccess: () => {
      // Обновляем список и статистику после удаления
      queryClient.invalidateQueries({ queryKey: ['entries'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
    },
  });

  if (isLoading) return <div className="text-center mt-10 text-strawberry-primary">Загрузка истории...</div>;
  if (isError || !entries) return <div className="text-center mt-10 text-red-500">Ошибка загрузки данных.</div>;

  // Форматируем дату красиво
  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('ru-RU', { 
      day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' 
    });
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-text-dark text-center mb-8">История записей</h1>
      
      {entries.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">Пока нет ни одной записи. Самое время добавить первую!</p>
      ) : (
        <div className="space-y-4">
          {entries.map((entry) => (
            <div key={entry.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-start hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl font-bold text-strawberry-primary">{entry.intensity}/10</span>
                  <span className="text-sm text-gray-400">{formatDate(entry.created_at)}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-2">
                  {entry.triggers.map(t => (
                    <span key={t} className="px-2 py-1 bg-strawberry-light text-strawberry-primary text-xs font-semibold rounded-md">
                      {t}
                    </span>
                  ))}
                </div>
                {entry.comment && (
                  <p className="text-text-dark text-sm italic">"{entry.comment}"</p>
                )}
              </div>
              
              <button 
                onClick={() => {
                  if (window.confirm("Точно удалить эту запись?")) {
                    mutation.mutate(entry.id);
                  }
                }}
                disabled={mutation.isPending}
                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors disabled:opacity-50"
                title="Удалить запись"
              >
                {/* Иконка корзины (SVG) */}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}