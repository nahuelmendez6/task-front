import { useEffect } from 'react';
import { useTasks } from '../hooks/useTasks';
import { TaskCard } from '../components/TaskCard';
import { CreateTask } from '../components/CreateTask';

export function Dashboard({ onLogout }: { onLogout: () => void }) {
  // 🪄 Extraemos todo lo que necesitamos del Hook
  const { tasks, fetchTasks, deleteTask, addTask } = useTasks();

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return (
    <div className="dashboard-container">
      <header>
        <h1>Mis Tareas</h1>
        <button onClick={onLogout}>Cerrar Sesión</button>
      </header>

      {/* Le pasamos la función addTask directamente del hook */}
      <CreateTask onTaskCreated={addTask} />

      ) : (
        <div className="task-list">
          {tasks.map(task => (
            <TaskCard 
              key={task.id} 
              task={task} 
              onDelete={deleteTask} 
            />
          ))}
        </div>
      )}
    </div>
  );
}