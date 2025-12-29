interface TaskCardProps {
  task: { id: string; title: string; status: string };
  onDelete: (id: string) => void;
}

export function TaskCard({ task, onDelete }: TaskCardProps) {
  return (
    <div className="task-card">
      <div>
        <h3>{task.title}</h3>
        <p>{task.status}</p>
      </div>
      <button onClick={() => onDelete(task.id)}>Eliminar</button>
    </div>
  );
}