// src/components/Login.tsx
import { useState } from 'react';

// 1. Definimos qué datos puede recibir este componente
interface LoginProps {
  onLoginSuccess: (token: string) => void;
}

// 2. Usamos la interfaz en la función
export function Login({ onLoginSuccess }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:3000/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        const data = await response.json();
        const token = data.accessToken;
        
        localStorage.setItem('token', token);
        
        // 3. ¡Aquí usamos la prop para avisarle a App.tsx!
        onLoginSuccess(token); 
      } else {
        alert('Credenciales incorrectas');
      }
    } catch (error) {
      console.error("Error en el login:", error);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>
      <input 
        type="text" 
        value={username} 
        onChange={(e) => setUsername(e.target.value)} 
        placeholder="Usuario"
      />
      <input 
        type="password" 
        value={password} 
        onChange={(e) => setPassword(e.target.value)} 
        placeholder="Contraseña"
      />
      <button type="submit">Entrar</button>
    </form>
  );
}