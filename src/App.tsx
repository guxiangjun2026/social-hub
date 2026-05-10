import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
import { FriendsPage } from './pages/FriendsPage';
import { MessagesPage } from './pages/MessagesPage';
import { ComposePage } from './pages/ComposePage';
import { LoginPage } from './pages/LoginPage';
import { useAuthStore } from './context/authStore';

function App() {
  const { isAuthenticated } = useAuthStore();

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white">
        {isAuthenticated && <Header />}
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={isAuthenticated ? <HomePage /> : <LoginPage />} />
          <Route path="/profile/:userId?" element={isAuthenticated ? <ProfilePage /> : <LoginPage />} />
          <Route path="/friends" element={isAuthenticated ? <FriendsPage /> : <LoginPage />} />
          <Route path="/messages" element={isAuthenticated ? <MessagesPage /> : <LoginPage />} />
          <Route path="/compose" element={isAuthenticated ? <ComposePage /> : <LoginPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
