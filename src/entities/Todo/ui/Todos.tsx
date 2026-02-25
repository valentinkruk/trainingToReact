import { Button, Container, Input, Stack } from '@mui/material';
import React, { useState } from 'react';
import { useTodosStore } from '../model/store/useTodosStore';
import { Todo } from './Todo';
import type { TodoType } from '../model/todoType';

const Todos = () => {
	// если в mockTodos указан тип(в нашем случе указан), то не обязательно указывать дженерик <TodoType[]>, т.к. ts уже и так знает что это не один, а несколько массивов
	// const [todos, setTodos] = useState<TodoType[]>(mockTodos);
	const [newTodoTitle, setNewTodoTitle] = useState('');
	const [newTodoDescription, setNewTodoDescription] = useState('');

	// Список наших тудушек
	const todos = useTodosStore((state) => state.todos);

	// Добавление новой тудушки в список todos
	const addTodos = useTodosStore((state) => state.addTodo);
	const setTodos = useTodosStore((state) => state.setTodos);
	console.log(todos);

	// Разобрать!!!
	const setTodo = (todo: TodoType) => {
		const updateTodos = todos.map((t) => {
			if (t._id === todo._id) {
				return todo;
			}
			return t;
		});
		setTodos(updateTodos);
	};

	const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setNewTodoTitle(e.target.value);
	};

	const handleDescriptionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setNewTodoDescription(e.target.value);
	};
	// Функция добавления новой тудушки
	const handleAddTodd = () => {
		// Подготовили новую тудушку
		const newTodo: TodoType = {
			_id: Date.now().toString(),
			title: newTodoTitle,
			description: newTodoDescription,
			completed: false,
			createdAt: Date.now().toString(),
			updatedAt: Date.now().toString(),
			order: todos.length + 1,
		};

		addTodos(newTodo);
		setNewTodoTitle('');
		setNewTodoDescription('');
	};

	return (
		<Container>
			<Input placeholder={'title'} value={newTodoTitle} onChange={handleTitleChange} />
			<Input placeholder={'description'} value={newTodoDescription} onChange={handleDescriptionChange} />
			<Button disabled={!newTodoTitle} onClick={handleAddTodd}>
				Add
			</Button>
			<Stack flexWrap={'wrap'} spacing={2} direction={'row'}>
				{todos.map((todo) => {
					// <Todo/> так происходит вызов функции
					return <Todo todo={todo} key={todo._id} setTodo={setTodo} />;
				})}
			</Stack>
		</Container>
	);
};

export default Todos;
