import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

import AppBar from './AppBar';

import Auth from '../entities/User/ui/Auth';

import Todos from '../entities/Todo/ui/Todos';
import { useUserStore } from '../entities/Todo/model/provider/userContext';

function App() {
	// const userFromLS = autoLogin();
	// // нужно для хранения пользователя(user)
	// const [user, setUser] = useState<UserType | null>(userFromLS);

	const { user } = useUserStore();

	return (
		<>
			<AppBar />
			<div style={{ marginTop: '100px' }}></div>
			{user ? <Todos /> : <Auth />}
		</>
	);
}

export default App;
