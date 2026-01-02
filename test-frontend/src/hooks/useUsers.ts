import { useState, useEffect, useCallback, useMemo } from 'react';
import { userService } from '../services/userService';
import type { User } from '../types/common';
import { toastHelper } from '../helper/toastHelper';
import { isApiError } from '../helper/isApiError';

export const useUsers = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [filter, setFilter] = useState('');
    const [loading, setLoading] = useState(false);

    const fetchUsers = useCallback(async () => {
        setLoading(true);
        try {
            const data = await userService.getUsers();
            setUsers(data);
        } catch (err: unknown) {
            toastHelper.error(
                isApiError(err) ? err.message : 'Failed to load users data'
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    const filteredUsers = useMemo(() => {
        if (!filter.trim()) return users;

        return users.filter(user =>
            user.username.toLowerCase().includes(filter.toLowerCase())
        );
    }, [users, filter]);

    const addUser = async (username: string) => {
        try {
            await userService.createUser(username);
            toastHelper.success(`User ${username} created`);
            fetchUsers();
            return true;
        } catch (err: unknown) {
            toastHelper.error(
                isApiError(err) ? err.message : 'Failed to create user'
            );
            return false;
        }
    };

    const editUser = async (currentUsername: string, newUsername: string) => {
        try {
            await userService.updateUser(currentUsername, newUsername);
            toastHelper.success(`User ${currentUsername} updated to ${newUsername}`);
            fetchUsers();
            return true;
        } catch (err: unknown) {
            toastHelper.error(
                isApiError(err) ? err.message : 'Failed to update user'
            );
            return false;
        }
    };

    const removeUser = async (username: string) => {
        try {
            await userService.deleteUser(username);
            toastHelper.success(`User ${username} deleted`);
            fetchUsers();
            return true;
        } catch (err: unknown) {
            toastHelper.error(
                isApiError(err) ? err.message : 'Failed to delete user'
            );
            return false;
        }
    };

    return { filteredUsers, loading, filter, setFilter, addUser, editUser, removeUser, refresh: fetchUsers };
};
