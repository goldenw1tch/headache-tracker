import Greeting from '../components/Greeting';
import { useQuery } from '@tanstack/react-query';
import { getStats, getEntries } from '../api';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { Link } from 'react-router-dom';
import iconAdd from '../assets/new_entry.png';
import iconMeds from '../assets/med_diary.png';
import iconNotes from '../assets/my_notes.png';
import sleepyCat from '../assets/last_entry.png'; 

// Импорт иконок для триггеров
import stressIcon from '../assets/stress_icon.png';
import nosleepIcon from '../assets/nosleep_icon.png';
import weatherIcon from '../assets/weather_icon.png';
import hungerIcon from '../assets/hunger_icon.png';
import caffeineIcon from '../assets/caffeine_icon.png';
import screenIcon from '../assets/screen_icon.png';
import otherIcon from '../assets/other_icon.png';

export default function Dashboard() {
  const { data: stats, isLoading, isError } = useQuery({
    queryKey: ['stats'],
    queryFn: getStats,
  });

  const { data: entries } = useQuery({
    queryKey: ['entries'],
    queryFn: getEntries,
  });

  // Функция для выбора картинки по названию триггера
  const getTriggerImage = (triggerName: string) => {
    const name = triggerName.toLowerCase();
    if (name.includes('стресс')) return stressIcon;
    if (name.includes('недосып') || name.includes('сон')) return nosleepIcon;
    if (name.includes('погода')) return weatherIcon;
    if (name.includes('голод')) return hungerIcon;
    if (name.includes('кофе')) return caffeineIcon;
    if (name.includes('экран')) return screenIcon;
    return otherIcon;
  };

  if (isLoading) return <div className="text-center mt-10 text-strawberry-primary">Загрузка статистики...</div>;
  if (isError || !stats) return <div className="text-center mt-10 text-red-500">Ошибка загрузки данных. Проверьте бэкенд.</div>;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <Greeting />      
      
      {/* --- БЛОК БЫСТРЫХ ДЕЙСТВИЙ --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 mt-8">
        <Link to="/add" className="bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all transform hover:-translate-y-2 border-none flex flex-col items-center justify-start text-center group cursor-pointer h-72">
          <img src={iconAdd} alt="Add" className="w-32 h-32 object-cover rounded-full shrink-0 group-hover:scale-110 transition-transform shadow-sm mt-2 mb-6" />
          <h3 className="font-bold text-strawberry-primary text-xl mb-2 group-hover:text-red-700 transition-colors">Добавить запись</h3>
          <p className="text-sm text-gray-500 px-2">Зафиксировать приступ</p>
        </Link>

        <Link to="/medications" className="bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all transform hover:-translate-y-2 border-none flex flex-col items-center justify-start text-center group cursor-pointer h-72">
          <img src={iconMeds} alt="Meds" className="w-32 h-32 object-cover rounded-full shrink-0 group-hover:scale-110 transition-transform shadow-sm mt-2 mb-6" />
          <h3 className="font-bold text-strawberry-primary text-xl mb-2 group-hover:text-red-700 transition-colors">Дневник лекарств</h3>
          <p className="text-sm text-gray-500 px-2">Что принимала и помогло ли</p>
        </Link>

        <Link to="/notes" className="bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all transform hover:-translate-y-2 border-none flex flex-col items-center justify-start text-center group cursor-pointer h-72">
          <img src={iconNotes} alt="Notes" className="w-32 h-32 object-cover rounded-full shrink-0 group-hover:scale-110 transition-transform shadow-sm mt-2 mb-6" />
          <h3 className="font-bold text-strawberry-primary text-xl mb-2 group-hover:text-red-700 transition-colors">Мои заметки</h3>
          <p className="text-sm text-gray-500 px-2">Свободные мысли о здоровье</p>
        </Link>
      </div>
      {/* --- КОНЕЦ БЛОКА --- */}

      {/* --- БЛОК "МОСТИК" --- */}
      <div className="grid grid-cols-1 gap-4 mb-20">
        {/* Карточка последней записи */}
        {entries && entries.length > 0 && (
          <div className="relative bg-white/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border-l-4 border-strawberry-primary overflow-hidden min-h-[160px] flex items-center">
            
            {/* Левая часть с текстом */}
            <div className="flex flex-col items-start text-left relative z-10 max-w-[60%]">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-bold text-strawberry-primary text-2xl">Последняя запись</h3>
              </div>
              
              <p className="text-text-dark font-semibold text-base mb-2">
                {new Date(entries[0].created_at).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })} 
                <span className="mx-2 text-gray-300">|</span> 
                Интенсивность: <span className="text-strawberry-primary">{entries[0].intensity}/10</span>
              </p>
              
              <div className="flex flex-wrap gap-2 mb-3">
                {entries[0].triggers.map(t => (
                  <span key={t} className="text-xs bg-strawberry-light text-strawberry-primary px-2 py-1 rounded-full font-medium">
                    {t}
                  </span>
                ))}
              </div>
              
              {entries[0].comment && (
                <p className="text-sm text-gray-600 italic bg-gray-50 px-3 py-1.5 rounded-lg">"{entries[0].comment}"</p>
              )}
            </div>

            {/* Правая часть с котиком */}
            <div className="absolute right-0 top-0 bottom-0 w-1/2 flex items-center justify-end pointer-events-none">
              <img 
                src={sleepyCat} 
                alt="Sleepy cat" 
                className="w-full h-full object-cover object-left" 
              />
            </div>
          </div>
        )}

        {/* Мотивационная фраза с умной картинкой */}
        <div className="relative bg-white/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border-l-4 border-strawberry-primary overflow-hidden min-h-[160px] flex items-center">
          
          {/* Левая часть с фоновой картинкой триггера (теперь слева) */}
          {stats.top_triggers.length > 0 && (
            <div className="absolute left-0 top-0 bottom-0 w-1/2 flex items-center justify-start pointer-events-none">
              <img 
                src={getTriggerImage(stats.top_triggers[0].trigger)} 
                alt="Main Trigger" 
                className="w-full h-full object-cover object-right" 
              />
            </div>
          )}

          {/* Правая часть с текстом (z-10, чтобы быть поверх картинки) */}
          <div className="relative z-10 ml-auto max-w-[65%] flex flex-col items-end text-right pr-4">
            <h3 className="text-2xl font-bold text-strawberry-primary mb-2">
              Ты ведешь дневник уже {stats.total_entries} {stats.total_entries === 1 ? 'день' : (stats.total_entries > 1 && stats.total_entries < 5 ? 'дня' : 'дней')}!
            </h3>
            {stats.top_triggers.length > 0 && (
              <p className="text-lg text-gray-600">
                Главный триггер — <strong className="text-strawberry-primary text-xl">{stats.top_triggers[0].trigger}</strong> ({stats.top_triggers[0].count} раз).
              </p>
            )}
          </div>

        </div>
      </div>
      {/* --- КОНЕЦ МОСТИКА --- */}

      <h1 className="text-3xl font-bold text-strawberry-primary text-center mb-8">Ваша статистика</h1>

      {/* Верхние карточки статистики */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-md border-t-4 border-strawberry-primary">
          <p className="text-gray-500 text-sm font-semibold">Средняя интенсивность</p>
          <p className="text-4xl font-bold text-strawberry-primary">{stats.average_intensity} <span className="text-xl text-gray-400">/ 10</span></p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-md border-t-4 border-pain-mid">
          <p className="text-gray-500 text-sm font-semibold">Всего записей</p>
          <p className="text-4xl font-bold text-text-dark">{stats.total_entries}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-md border-t-4 border-pain-low">
          <p className="text-gray-500 text-sm font-semibold">Записей за этот месяц</p>
          <p className="text-4xl font-bold text-text-dark">{stats.total_this_month}</p>
        </div>
      </div>

      {/* График и Топ триггеров */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-lg font-bold text-text-dark mb-4">Динамика боли по дням</h2>
          {stats.by_date.length > 0 ? (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stats.by_date}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                  <XAxis dataKey="date" tick={{fontSize: 12}} tickMargin={10} />
                  <YAxis domain={[0, 10]} tick={{fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
                    labelStyle={{ color: '#C2185B', fontWeight: 'bold' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="avg_intensity" 
                    name="Интенсивность" 
                    stroke="#C2185B" 
                    strokeWidth={3} 
                    dot={{ r: 6, fill: '#C2185B', strokeWidth: 2, stroke: '#fff' }} 
                    activeDot={{ r: 8 }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="text-gray-400 text-center py-10">Пока нет данных для графика</p>
          )}
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-lg font-bold text-text-dark mb-4">Частые триггеры</h2>
          {stats.top_triggers.length > 0 ? (
            <ul className="space-y-3">
              {stats.top_triggers.map((t, index) => (
                <li key={t.trigger} className="flex justify-between items-center p-3 bg-strawberry-light rounded-xl">
                  <span className="font-semibold text-text-dark">{index + 1}. {t.trigger}</span>
                  <span className="bg-white px-2 py-1 rounded-md text-sm font-bold text-strawberry-primary">{t.count} раз</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-400">Нет данных</p>
          )}
        </div>
      </div>

      {/* Блок с рекомендацией */}
      {stats.recommendation && (
        <div className="bg-strawberry-light border-l-4 border-strawberry-primary p-6 rounded-2xl shadow-sm">
          <h2 className="text-lg font-bold text-strawberry-primary mb-2 flex items-center gap-2">
            Рекомендация
          </h2>
          <p className="text-text-dark text-lg">{stats.recommendation}</p>
        </div>
      )}
    </div>
  );
}