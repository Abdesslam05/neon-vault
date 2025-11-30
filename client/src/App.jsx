import React, { useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar/Sidebar';
import TopBar from './components/TopBar/TopBar';
import Dashboard from './pages/Dashboard';
import Vault from './pages/Vault';
import Categories from './pages/Categories';
import SecureNotes from './pages/SecureNotes';
import Settings from './pages/Settings';
import Trash from './pages/Trash';
import Profile from './pages/Profile';
import Auth from './pages/Auth';
import Backups from './pages/Backups';
import Tools from './pages/Tools';
import useAuth from './hooks/useAuth';
import useAutoLock from './hooks/useAutoLock';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />;
  return children;
};

const App = () => {
  const { isAuthenticated } = useAuth();
  const [query, setQuery] = useState('');
  useAutoLock();

  return (
    <div className="min-h-screen noise-overlay">
      <div className="flex">
        {isAuthenticated && <Sidebar />}
        <main className={`flex-1 ${isAuthenticated ? 'lg:ml-72' : ''} p-4 lg:p-6`}>
          {isAuthenticated && <TopBar query={query} onSearch={setQuery} />}
          <div className="mt-4">
            <Routes>
              <Route path="/login" element={<Auth />} />
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <Dashboard query={query} />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/vault"
                element={
                  <ProtectedRoute>
                    <Vault query={query} />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/categories"
                element={
                  <ProtectedRoute>
                    <Categories />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/notes"
                element={
                  <ProtectedRoute>
                    <SecureNotes query={query} />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/settings"
                element={
                  <ProtectedRoute>
                    <Settings />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/trash"
                element={
                  <ProtectedRoute>
                    <Trash />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/backups"
                element={
                  <ProtectedRoute>
                    <Backups />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/tools"
                element={
                  <ProtectedRoute>
                    <Tools />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
