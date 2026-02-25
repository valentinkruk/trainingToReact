import { create } from 'zustand';
import { mockTodos } from '../mockTodos';
import type { TodoType } from '../todoType';
import { devtools } from 'zustand/middleware';

type TodosState = {
	todos: TodoType[];
	addTodo: (newTodo: TodoType) => void;
	setTodos: (todos: TodoType[]) => void;
};
// Функция для обновления списка тудушек
export const useTodosStore = create<TodosState>()(
	devtools((set) => {
		return {
			todos: mockTodos,
			addTodo: (newTodo: TodoType) =>
				set((state) => {
					return {
						todos: [newTodo, ...state.todos],
					};
				}),
			setTodos: (todos: TodoType[]) => set({ todos }),
		};
	})
);
