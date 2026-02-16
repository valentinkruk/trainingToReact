import { useState, type ChangeEvent, type SyntheticEvent } from 'react'
import './App.css'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Stack from '@mui/material/Stack'
import { jwtDecode, type JwtPayload } from 'jwt-decode'
import axios from 'axios'

function App() {
	const [count, setCount] = useState(0)
	const handleCount = () => {
		setCount((count) => count + 1)
		// setCount(count + 1);
	}

	const handleBackCount = () => {
		setCount((count) => count - 1)
	}

	{
		/* РАЗБОР ДОБОВЛЕНИЯ\УДАЛЕНИЯ ЗАДАЧИ */
	}

	// Axios
	const rootApi = axios.create({
		baseURL: 'https://todos-be.vercel.app',
		// timeout: 1000,
		// headers: { 'X-Custom-Header': 'foobar' },
	})

	type Todo = {
		id: string
		title: string
		description: string
		completed: boolean
	}

	const [title, setTitle] = useState('')
	const [description, setDescription] = useState('')
	// Список задач
	const [todoList, setTodoList] = useState<Todo[]>([])

	const handleChangeTitle = (e: SyntheticEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		setTitle(e.currentTarget.value)
	}
	const handleChangeDescription = (e: SyntheticEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		setDescription(e.currentTarget.value)
	}

	const handleAddItem = () => {
		// Создаём объект
		const todoItem = {
			id: Date.now().toString(),
			title: title,
			completed: false,
			description: description,
		}
		// Добовление нового элемента в массив(обновление массива)
		// prev это старый массив(состояние старого массива), в начальном случае он пустой[]
		setTodoList((prev) => [...prev, todoItem])
		setTitle('')
		setDescription('')
	}

	const handleDeleteTask = (id: string) => {
		setTodoList((prev) => {
			return prev.filter((t) => t.id !== id)
		})
	}

	const handleDeleteAll = () => {
		setTodoList([])
	}

	const handleCheckedTask = (id: string) => {
		setTodoList((prev) => prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)))
	}

	//Форма логинизации/регистрации

	const [username, setUsername] = useState('')
	const [password, setPassword] = useState('')

	const handleLogin = (e: ChangeEvent<HTMLInputElement>) => {
		setUsername(e.currentTarget.value)
	}
	const handlePassword = (e: ChangeEvent<HTMLInputElement>) => {
		setPassword(e.currentTarget.value)
	}

	// password: "1234"
	// username: "Symrak13"
	// Функция для регистрации
	const handleAuth = async () => {
		try {
			const respons = await fetch('https://todos-be.vercel.app/auth/register', {
				method: 'POST',
				body: JSON.stringify({ username, password }),
				mode: 'cors',
				headers: { 'content-type': 'application/json' },
			})
			if (!respons.ok) {
				throw new Error('Ошибка регистрации')
			}
		} catch (error) {
			alert(error)
		}
	}

	// Функция для входа
	// Хранение пользователя
	type User = {
		access_token: string
		username: string
	}
	// Функция для автологинизации при обновлении
	const autoLogin = () => {
		const token = localStorage.getItem('accessToken')
		if (token)
			try {
				// т.к. JwtPayload не содержит username, сделаем персечение типов, т.е. добавим username в interface JwtPayload
				const decodeToken = jwtDecode<JwtPayload & { username: string }>(token)
				// если токен потухший нужно проверить и если это так, удалить его из localStorage
				if (decodeToken.exp && Date.now() <= decodeToken.exp * 1000) {
					return { username: decodeToken.username, access_token: token }
				}
				localStorage.removeItem('accessToken')
				return null
			} catch (error) {
				console.error(error)
				return null
			}
		return null
	}
	const [user, setUser] = useState<User | null>(autoLogin)

	// const handleLoginChange = async () => {
	// 	try {
	// 		const respons = await fetch('https://todos-be.vercel.app/auth/login', {
	// 			method: 'POST',
	// 			body: JSON.stringify({ username, password }),
	// 			mode: 'cors',
	// 			headers: { 'content-type': 'application/json' },
	// 		})
	// 		const loginData = (await respons.json()) as User
	// 		const accessToken = loginData.access_token
	// 		localStorage.setItem('accessToken', accessToken)
	// 		setUser(loginData)
	// 		if (!respons.ok) {
	// 			throw new Error('Неправильный логин или пароль')
	// 		}
	// 	} catch (error) {
	// 		alert(error)
	// 	}
	// }

	// const handleLoginChange = async () => {
	// 	try {
	// 		const loginData = await rootApi.post<User>('/auth/login', {
	// 			username,
	// 			password,
	// 		})
	// 		const accessToken = loginData.data.access_token
	// 		localStorage.setItem('accessToken', accessToken)
	// 		setUser(loginData.data)
	// 	} catch (error) {
	// 		alert(error)
	// 	}
	// }

	const handleLoginChange = () => {
		fetch('https://todos-be.vercel.app/auth/login', {
			method: 'POST',
			body: JSON.stringify({ username, password }),
			mode: 'cors',
			headers: { 'content-type': 'application/json' },
		})
			.then((res) => res.json())
			.then((data:User	) => {
				const accessToken = data.access_token
				localStorage.setItem('accessToken', accessToken)
				setUser(data)
			})
	}

	return (
		<>
			{/* ФОРМА РЕГИСТРАЦИИ */}
			{!user ? (
				<Stack bgcolor={'white'} border={'12px solid orange'} marginBottom={'20px'}>
					<input
						style={{ height: '40px', fontSize: '20px' }}
						value={username}
						placeholder="Логин"
						type="text"
						onChange={handleLogin}
					/>
					<input
						style={{ height: '40px', fontSize: '20px' }}
						value={password}
						placeholder="Пароль"
						type="password"
						onChange={handlePassword}
					/>
					<Button
						onClick={handleLoginChange}
						style={{ borderBottom: '1px solid black', borderRadius: '0px' }}
						type="button"
					>
						Войти
					</Button>
					<Button type="button" onClick={handleAuth}>
						Зарегистрироваться
					</Button>
				</Stack>
			) : null}

			{/* РАЗБОР ХУКА useState */}
			<Button onClick={handleCount} variant="text">
				Count {count}
			</Button>
			<Button onClick={handleBackCount} variant="text">
				Count {count}
			</Button>

			{/* РАЗБОР ДОБОВЛЕНИЯ\УДАЛЕНИЯ ЗАДАЧИ */}
			{/* форма для добавления задачи */}
			<Stack bgcolor={'white'} border={'12px solid yellow'} marginBottom={'20px'}>
				{/* value={title} нужно чтобы при добавлении задачи стиралось */}
				<TextField id="filled-basic" label="title" variant="filled" value={title} onChange={handleChangeTitle} />
				<TextField
					id="filled-multiline-static"
					label="description"
					multiline
					rows={4}
					variant="filled"
					value={description}
					onChange={handleChangeDescription}
				/>
				<Button type="submit" onClick={handleAddItem}>
					Добавить
				</Button>
				{todoList.length > 0 && (
					<Button type="submit" onClick={handleDeleteAll}>
						Удалить всё
					</Button>
				)}
			</Stack>

			{/* отрисовка добавленой задачи */}
			{todoList.map((todo) => (
				<div key={todo.id} style={{ border: '1px solid red', marginBottom: '10px' }}>
					<span>{todo.title}</span>
					<p>{todo.description}</p>
					<div>
						<input
							onChange={() => handleCheckedTask(todo.id)}
							checked={todo.completed}
							style={{ width: '25px', height: '25px' }}
							type="checkbox"
						/>
					</div>
					<Button type="submit" onClick={() => handleDeleteTask(todo.id)}>
						Удалить
					</Button>
				</div>
			))}
		</>
	)
}

export default App
