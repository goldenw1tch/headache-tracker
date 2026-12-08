import { Routes, Route, Link, NavLink } from 'react-router-dom';
import AddEntryForm from './components/AddEntryForm';
import logo from './assets/headache-logo.png';
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import Medications from './pages/Medications';
import Notes from './pages/Notes';

function App() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Фоновые облака */}
      <div className="bg-cloud bg-cloud-1"></div>
      <div className="bg-cloud bg-cloud-2"></div>

      {/* Навигация */}
      <header className="bg-strawberry-primary text-white p-4 shadow-md relative z-10">
        <div className="container mx-auto flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 text-2xl font-bold tracking-wide hover:opacity-90 transition-opacity">
            <img 
              src={logo} 
              alt="Logo" 
              className="w-10 h-10 object-cover rounded-full bg-white p-1 shadow-sm" 
            />
            <span>Headache Tracker</span>
          </Link>
          
          <nav className="flex items-center gap-5 text-sm md:text-base">
            <NavLink to="/" className="hover:text-strawberry-light transition-colors">Статистика</NavLink>
            <NavLink to="/history" className="hover:text-strawberry-light transition-colors">История</NavLink>
            <NavLink to="/medications" className="hover:text-strawberry-light transition-colors">Лекарства</NavLink>
            <NavLink to="/notes" className="hover:text-strawberry-light transition-colors">Заметки</NavLink>
            
            <NavLink 
              to="/add" 
              className="bg-white text-strawberry-primary font-bold px-5 py-2 rounded-full shadow-md hover:bg-strawberry-light hover:shadow-lg transition-all transform hover:-translate-y-0.5 ml-2"
            >
              + Добавить
            </NavLink>
          </nav>
        </div>
      </header>

      {/* Контент */}
      <main className="flex-grow container mx-auto p-6 relative z-10">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add" element={<AddEntryForm />} />
          <Route path="/history" element={<History />} />
          <Route path="/medications" element={<Medications />} />
          <Route path="/notes" element={<Notes />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;