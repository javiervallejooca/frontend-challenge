import { defaultFetcher } from '../utils/defaultFetcher';
import type { User } from '../types/common';
import { ENDPOINTS } from '../data/constants';
import { mapDataHelper } from '../helper/mapDataHelper';
import type { IUser } from '../types/api';

export const userService = {
    getUsers: async (): Promise<User[]> => {
        const data = await defaultFetcher<IUser[]>(ENDPOINTS.USERS.LIST);
        return mapDataHelper.users(data);
    },

    createUser: async (username: string): Promise<void> => {
        await defaultFetcher<void>(ENDPOINTS.USERS.CREATE, {
            method: 'POST',
            body: JSON.stringify({ username }),
        });
    },

    updateUser: async (currentUsername: string, newUsername: string): Promise<void> => {
        await defaultFetcher<void>(ENDPOINTS.USERS.UPDATE(currentUsername), {
            method: 'PUT',
            body: JSON.stringify({ newUsername }),
        });
    },

    deleteUser: async (username: string): Promise<void> => {
        await defaultFetcher<void>(ENDPOINTS.USERS.DELETE(username), {
            method: 'DELETE',
        });
    },
};
