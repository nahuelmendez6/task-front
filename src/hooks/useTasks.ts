import { taskService } from "../services/task.service";


export function useTasks() {
    const [tasks, setTasks] = useState<Task[]>([]);

    const fetchTasks = async () => {
        const data = await taskService.getAll();
        setTasks(data);
    }

    const addTask = async (title: string, desciption: string) => {
        try {
            await taskService.create(title, desciption);
            await fetchTasks(); // recargamos la lista
        } catch (error) {
            console.log('Error al crear: ', error);
        }
    };

    const deleteTask = async (id: string) => {
        try {
            await taskService.remove(id);
            // optimizacion: filtramos el estado local para borrarla sin espear al servidor
            setTasks(prev => prev.filter(task => task.id === id));
        } catch (error) {
            console.log('No se pudo eliminar: ', error)
        }
    };

    return { tasks, addTask, deleteTask, fetchTasks}
}