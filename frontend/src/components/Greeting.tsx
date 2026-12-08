import { useState, useEffect } from 'react';

export default function Greeting() {
  const [name, setName] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // При загрузке страницы проверяем, есть ли имя в localStorage
  useEffect(() => {
    const savedName = localStorage.getItem('userName');
    if (savedName) {
      setName(savedName);
    }
    setIsLoaded(true);
  }, []);

  const handleSaveName = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newName = formData.get('name') as string;
    if (newName.trim()) {
      localStorage.setItem('userName', newName.trim());
      setName(newName.trim());
    }
  };

  const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'Доброе утро';
  if (hour >= 12 && hour < 18) return 'Добрый день';
  if (hour >= 18 && hour < 22) return 'Добрый вечер';
  return 'Доброй ночи'; // для времени с 22:00 до 05:00
};

  if (!isLoaded) return null;

  if (!name) {
    return (
      <div className="max-w-xl mx-auto mb-8 text-center bg-white p-6 rounded-2xl shadow-sm border border-strawberry-light">
        <h2 className="text-xl font-bold text-strawberry-primary mb-2">Давайте познакомимся!</h2>
        <p className="text-gray-500 mb-4">Как к вам обращаться?</p>
        <form onSubmit={handleSaveName} className="flex gap-2">
          <input 
            name="name" 
            type="text" 
            placeholder="Ваше имя..." 
            required
            className="flex-grow p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-strawberry-primary outline-none"
          />
          <button type="submit" className="bg-strawberry-primary text-white px-6 rounded-xl font-bold hover:bg-red-700 transition-colors">
            Сохранить
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="mb-8 text-center">
      <h1 className="text-3xl font-bold text-strawberry-primary">
        {getGreeting()}, {name}!
      </h1>
      <p className="text-text-dark">Как ваше самочувствие сегодня?</p>
    </div>
  );
}