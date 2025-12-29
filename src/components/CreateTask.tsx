import { useState } from "react";

export function CreateTask({ onTaskCreated }: { onTaskCreated: (t: string, d: string) => void }) {
    const [title, setTitle] = useState('');
  
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onTaskCreated(title, "Descripción opcional"); // Ejecuta addTask del hook
      setTitle(''); // Limpia el input
    };
  
    return (
      <form onSubmit={handleSubmit}>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Nueva tarea..." />
        <button type="submit">Añadir</button>
      </form>
    );
  }