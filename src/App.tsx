import { Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import { Login } from 'react';
import { Dashboard } from './components/Dashboard';

function App() {
  // estado simple para sabe rsi hay sesion
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));

  const handleLogin = (newToken: string) =>  {
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <Routes>
      {/** Si el usuario no tiene token lo mandamos al login */}
      <Route
        path='/login'
        element={!token ? <Login onLoginSuccess={handleLogin} /> : <Navigate to="/" />}
      />

      {/* Si el usuario TIENE token, mostramos el Dashboard. Si no, lo mandamos al Login */}
      <Route 
        path="/" 
        element={token ? <Dashboard onLogout={handleLogout} /> : <Navigate to="/login" />} 
      />
      {/* Ruta para cualquier otra dirección inexistente */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}
export default App;