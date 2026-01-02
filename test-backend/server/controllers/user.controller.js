import * as userRepository from '../repositories/user.repository.js';

export const getUsers = (req, res) => {
    try {
        const users = userRepository.getUsers();
        res.status(200).json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const createUser = async (req, res) => {
    const { username } = req.body;

    try {
        const result = await userRepository.createUser(username);
        res.status(201).json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


export const updateUser = async (req, res) => {
    const { currentUsername } = req.params;
    const { newUsername } = req.body;

    try {
        const result = await userRepository.updateUser(currentUsername, newUsername);
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


export const deleteUser = async (req, res) => {
    const { username } = req.params;

    try {
        await userRepository.deleteUser(username);
        res.status(200).json("ok");
    } catch (err) {
        // Here we might want to differentiate between 400 (validation) and 500 (server error)
        // For simplicity, following the existing pattern but checking error message could be an improvement.
        if (err.message.includes('No se puede eliminar')) {
            return res.status(400).json({ error: err.message });
        }
        res.status(500).json({ error: err.message });
    }
};
