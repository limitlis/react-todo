import { Routes, Route } from 'react-router';
import './App.css';
import Header from '@/shared/Header';
import TodosPage from '@/pages/TodosPage';
import AboutPage from '@/pages/AboutPage';
import NotFound from '@/pages/NotFoundPage';
import LoginPage from '@/pages/LoginPage';
import Profile from '@/pages/ProfilePage';
import HomePage from '@/pages/HomePage';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/todos" element={<TodosPage />} />
        <Route path="/profile" element={<Profile />} />
        {/* Catch-all */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;