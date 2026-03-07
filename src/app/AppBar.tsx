import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { Avatar, Stack, Tooltip } from '@mui/material';

import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import { useColorScheme } from '@mui/material/styles';
import MaterialUISwitch from './switch';
import { useTodosStore } from '../entities/Todo/model/store/useTodosStore';

import { useUserStore } from '../entities/Todo/model/provider/userContext';

const ButtonAppBar = () => {
	const { mode, setMode } = useColorScheme();
	const { user } = useUserStore();
	const username = user?.username;

	const todos = useTodosStore((state) => state.todos);
	// Не сделанные todo
	const undoneTodos = todos.filter((todo) => !todo.completed);
	// Сделанные todo
	const doneTodos = todos.filter((todo) => todo.completed);

	if (!mode) {
		return null;
	}

	return (
		<Box sx={{ flexGrow: 1 }}>
			<AppBar position="fixed">
				<Toolbar>
					<Stack direction={'row'} alignItems={'center'} spacing={2} style={{ flexGrow: 1 }}>
						<IconButton size="large" edge="start" color="inherit" aria-label="menu" sx={{ mr: 2 }}>
							<MenuIcon />
						</IconButton>
						{username && (
							<Typography variant="h6" component="div">
								Todos{` ${undoneTodos.length}/${doneTodos.length} `}
							</Typography>
						)}
						<Typography variant="h6" component="div">
							About
						</Typography>
					</Stack>
					<FormControl>
						<FormControlLabel
							label=""
							control={
								<MaterialUISwitch
									checked={mode === 'dark'}
									onChange={(e) => setMode(e.target.checked ? 'dark' : 'light')}
								/>
							}
						/>
					</FormControl>
					{username ? (
						<Tooltip title={username}>
							<Avatar src={''} alt={username}>
								{username[0]}
							</Avatar>
						</Tooltip>
					) : (
						<Button color="inherit">Login</Button>
					)}
				</Toolbar>
			</AppBar>
		</Box>
	);
};

export default ButtonAppBar;
