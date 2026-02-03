import { Card, CardContent, Typography, CardActions, Checkbox } from "@mui/material";
import type { TodoType } from "../model/todoType";


// Создали саму карточку, дизайн её
type TodoProps = {
	todo: TodoType;
	setTodo?: (todo: TodoType) => void;
};

export const Todo = ({ todo, setTodo }: TodoProps) => {
	// const {todo} = props

	const handleCheckClick = () => {
		setTodo?.({ ...todo, completed: !todo.completed });
	};
	return (
		<Card variant="outlined" sx={{ maxWidth: 200 }}>
			<CardContent>
				<Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
					{todo.title}
				</Typography>
				<Typography variant="body2">{todo.description}</Typography>
			</CardContent>
			<CardActions>
				<Checkbox checked={todo.completed} onClick={handleCheckClick} />
			</CardActions>
		</Card>
	);
};
