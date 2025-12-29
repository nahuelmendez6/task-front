import api from './api';

export const taskService = {
    async getAll() {
        const { data } = await api.get('/tasks');
        return data;
    },

    async create(title: string, desciption: string) {
        const { data } = await api.post('/tasks', { title, desciption});
        return data;
    },

    async remove(id: string) {
        await api.delete(`/tasks/${id}`);
    }
}