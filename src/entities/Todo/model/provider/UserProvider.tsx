import { useState, type PropsWithChildren } from 'react';
import type { UserType } from '../../../User/ui/model/userType';
import { autoLogin } from '../../../../shared/util/autoLogin';
import { UserContext } from './userContext';

export const UserProvider = ({ children }: PropsWithChildren) => {
	const userFromLS = autoLogin();
	const [user, setUser] = useState<UserType | undefined>(userFromLS);

	const handleSetUser = (user?: UserType | undefined) => {
		if (user) {
			localStorage.setItem('user', JSON.stringify(user));
			setUser(user);
		} else {
			localStorage.removeItem('user');
			setUser(undefined);
		}
	};

	return <UserContext.Provider value={{ user: user, setUser: handleSetUser }}>{children}</UserContext.Provider>;
};
