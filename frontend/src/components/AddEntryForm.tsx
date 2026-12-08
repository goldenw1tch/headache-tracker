import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createEntry } from '../api';

// Импорт иконок
import stressIcon from '../assets/stress_icon.png';
import nosleepIcon from '../assets/nosleep_icon.png';
import weatherIcon from '../assets/weather_icon.png';
import hungerIcon from '../assets/hunger_icon.png';
import caffeineIcon from '../assets/caffeine_icon.png';
import screenIcon from '../assets/screen_icon.png';
import otherIcon from '../assets/other_icon.png';

// Массив триггеров с привязкой к картинкам
const TRIGGERS = [
  { id: "Стресс", icon: stressIcon },
  { id: "Недосып", icon: nosleepIcon },
  { id: "Погода", icon: weatherIcon },
  { id: "Голод", icon: hungerIcon },
  { id: "Кофеин", icon: caffeineIcon },
  { id: "Экран", icon: screenIcon },
  { id: "Другое", icon: otherIcon },
];

const getEmoji = (intensity: number) => {
  if (intensity <= 2) return "😊";
  if (intensity <= 4) return "🙂";
  if (intensity <= 6) return "😐";
  if (intensity <= 8) return "😣";
  return "😫";
};

export default function AddEntryForm() {
  const [intensity, setIntensity] = useState(5);
  const [selectedTriggers, setSelectedTriggers] = useState<string[]>([]);
  const [comment, setComment] = useState("");
  
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createEntry,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['entries'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
      // Сбрасываем форму
      setIntensity(5);
      setSelectedTriggers([]);
      setComment("");
      alert("Запись добавлена!");
    },
  });

  const toggleTrigger = (triggerId: string) => {
    setSelectedTriggers(prev => 
      prev.includes(triggerId) ? prev.filter(t => t !== triggerId) : [...prev, triggerId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({ intensity, triggers: selectedTriggers, comment });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-lg max-w-2xl mx-auto border-none">
      <h2 className="text-3xl font-bold text-strawberry-primary mb-8 text-center">Новая запись</h2>

      {/* Шкала боли с эмодзи */}
      <div className="mb-8">
        <label className="block text-text-dark font-semibold mb-4 text-center text-lg">Насколько сильно болит?</label>
        <div className="text-7xl text-center mb-4 transition-all">{getEmoji(intensity)}</div>
        <input 
          type="range" min="1" max="10" value={intensity} 
          onChange={(e) => setIntensity(Number(e.target.value))}
          className="w-full h-3 bg-strawberry-light rounded-lg appearance-none cursor-pointer accent-strawberry-primary"
        />
        <div className="flex justify-between text-sm text-gray-500 mt-2">
          <span>1 (терпимо)</span>
          <span className="font-bold text-strawberry-primary text-xl">{intensity}</span>
          <span>10 (невыносимо)</span>
        </div>
      </div>

      {/* Иконки триггеров (Сетка) */}
      <div className="mb-8">
        <label className="block text-text-dark font-semibold mb-4 text-lg">Что могло спровоцировать боль?</label>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
          {TRIGGERS.map(trigger => (
            <button
              key={trigger.id}
              type="button"
              onClick={() => toggleTrigger(trigger.id)}
              className={`flex flex-col items-center justify-center p-4 rounded-3xl transition-all border-2 aspect-square ${
                selectedTriggers.includes(trigger.id)
                  ? 'bg-strawberry-light border-strawberry-primary shadow-md scale-105'
                  : 'bg-white border-gray-100 hover:border-strawberry-light hover:bg-gray-50'
              }`}
            >
              {/* Круглая розовая подложка для картинки */}
              <div className="w-20 h-20 rounded-full bg-strawberry-light flex items-center justify-center mb-3 overflow-hidden">
                <img 
                  src={trigger.icon} 
                  alt={trigger.id} 
                  className="w-16 h-16 object-cover rounded-full" 
                />
              </div>
              
              <span className={`text-base font-bold ${selectedTriggers.includes(trigger.id) ? 'text-strawberry-primary' : 'text-gray-600'}`}>
                {trigger.id}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Комментарий */}
      <div className="mb-8">
        <label className="block text-text-dark font-semibold mb-3 text-lg">Комментарий (необязательно)</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full p-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-strawberry-primary focus:border-transparent outline-none resize-none bg-white/50"
          rows={3}
          placeholder="Опишите свои ощущения..."
        />
      </div>

      <button
        type="submit"
        disabled={mutation.isPending}
        className="w-full bg-strawberry-primary text-white text-lg font-bold py-4 rounded-2xl hover:bg-red-700 transition-all shadow-md disabled:opacity-50 transform hover:-translate-y-0.5"
      >
        {mutation.isPending ? 'Сохраняем...' : 'Сохранить запись'}
      </button>
    </form>
  );
}