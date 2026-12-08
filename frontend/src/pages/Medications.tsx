import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMedications, createMedication, deleteMedication } from '../api';

const TIME_OPTIONS = ["5-10 мин", "20-30 мин", "до 1 часа", "1 час и более"];

export default function Medications() {
  const [name, setName] = useState('');
  const [helped, setHelped] = useState<boolean | null>(null); // null = не выбрано
  const [effectTime, setEffectTime] = useState<string>('');
  
  const queryClient = useQueryClient();

  const { data: meds, isLoading } = useQuery({
    queryKey: ['medications'],
    queryFn: getMedications,
  });

  const createMutation = useMutation({
    mutationFn: createMedication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['medications'] });
      setName('');
      setHelped(null);
      setEffectTime('');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteMedication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['medications'] });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && helped !== null) {
      createMutation.mutate({ 
        name, 
        helped, 
        effect_time: helped ? effectTime : undefined 
      });
    }
  };

  if (isLoading) return <div className="text-center mt-10 text-strawberry-primary">Загрузка...</div>;

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-strawberry-primary text-center mb-8">Дневник лекарств</h1>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-md mb-8 flex flex-col gap-5">
        <div>
          <label className="block text-text-dark font-semibold mb-2">Название лекарства</label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)}
            placeholder="Например, Ибупрофен"
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-strawberry-primary outline-none"
            required
          />
        </div>

        {/* Выбор "Помогло?" */}
        <div>
          <label className="block text-text-dark font-semibold mb-2">Помогло от головной боли?</label>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setHelped(true)}
              className={`flex-1 py-2 rounded-xl font-bold border transition-colors ${
                helped === true 
                  ? 'bg-pain-low text-white border-pain-low' 
                  : 'bg-white text-gray-500 border-gray-300 hover:bg-gray-50'
              }`}
            >
              Да
            </button>
            <button
              type="button"
              onClick={() => setHelped(false)}
              className={`flex-1 py-2 rounded-xl font-bold border transition-colors ${
                helped === false 
                  ? 'bg-red-500 text-white border-red-500' 
                  : 'bg-white text-gray-500 border-gray-300 hover:bg-gray-50'
              }`}
            >
              Нет
            </button>
          </div>
        </div>

        {/* Выбор времени действия (появляется только если "Да") */}
        {helped === true && (
          <div className="animate-fade-in-down">
            <label className="block text-text-dark font-semibold mb-2">Через сколько минут подействовало?</label>
            <select 
              value={effectTime}
              onChange={(e) => setEffectTime(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-strawberry-primary outline-none bg-white"
              required
            >
              <option value="" disabled>Выберите время...</option>
              {TIME_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        )}

        <button 
          type="submit" 
          disabled={createMutation.isPending || helped === null}
          className="bg-strawberry-primary text-white font-bold py-3 rounded-xl hover:bg-red-700 transition-colors disabled:opacity-50 mt-2"
        >
          {createMutation.isPending ? 'Сохраняем...' : 'Добавить в дневник'}
        </button>
      </form>

      <div className="space-y-3">
        {meds?.length === 0 ? (
          <p className="text-center text-gray-500">Вы ещё не записывали лекарства.</p>
        ) : (
          meds?.map((med) => (
            <div key={med.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-text-dark text-lg">{med.name}</span>
                  <span className={`text-xs px-2 py-1 rounded-md font-bold ${med.helped ? 'bg-pain-low text-white' : 'bg-red-100 text-red-600'}`}>
                    {med.helped ? 'Помогло' : 'Не помогло'}
                  </span>
                </div>
                {med.helped && med.effect_time && (
                  <p className="text-sm text-gray-500 mt-1">⏱ Подействовало: {med.effect_time}</p>
                )}
              </div>
              <button 
                onClick={() => deleteMutation.mutate(med.id)}
                className="text-gray-400 hover:text-red-500 transition-colors text-sm font-semibold"
              >
                Удалить
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}