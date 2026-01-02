import fs from 'fs';
import { exec } from 'child_process';
import { getCurrentUsername, validateLinuxUserName } from '../helpers/user.helper.js';

const getAllSystemUsers = () => {
    try {
        const data = fs.readFileSync('/etc/passwd', 'utf8');
        return data
            .split('\n')
            .filter(Boolean)
            .map(line => {
                const [username, , uid, gid, comment, home, shell] = line.split(':');
                return { username, uid, gid, home, shell };
            });
    } catch (err) {
        throw new Error('Error fetching system users');
    }
};


export const getUsers = () => {
    try {
        const users = getAllSystemUsers();
        // Function to get normal users (UID >= 1000 and <= 60000)
        return users.filter(user => user.uid >= 1000 && user.uid <= 60000);
    } catch (err) {
        throw new Error('Error fetching system users');
    }
};

export const createUser = (username) => {
    return new Promise((resolve, reject) => {
        try {
            validateLinuxUserName(username);
            const users = getAllSystemUsers();
            const userExists = users.some(u => u.username === username);
            if (userExists) {
                return reject(new Error('User already exists'));
            }
        } catch (err) {
            return reject(new Error(err.message || 'Error checking existing users'));
        }

        exec(`useradd -m ${username}`, (err) => {
            if (err) {
                return reject(new Error('Failed to create user'));
            }
            resolve({ message: 'User created successfully' });
        });
    });
};


export const updateUser = (currentUsername, newUsername) => {
    return new Promise((resolve, reject) => {
        try {
            validateLinuxUserName(newUsername);
            const users = getAllSystemUsers();
            const userExists = users.some(u => u.username === newUsername);
            if (userExists) {
                return reject(new Error('User already exists'));
            }
        } catch (err) {
            return reject(new Error(err.message || 'Error validating username'));
        }

        // Change the username and move the home directory
        exec(`sudo usermod -l ${newUsername} -d /home/${newUsername} -m ${currentUsername}`, (err) => {
            if (err) {
                return reject(new Error(`Failed to update user: ${err.message}`));
            }
            resolve({ message: 'User updated successfully' });
        });
    });
};

export const deleteUser = async (username) => {
    return new Promise(async (resolve, reject) => {
        try {
            const currentUsername = getCurrentUsername();

            if (username === currentUsername) {
                return reject(
                    new Error("Cannot delete the user that is currently logged in")
                );
            }

            // Verify if user exists
            exec(`id ${username}`, (err, stdout, stderr) => {
                if (err) {
                    return reject(new Error(`User ${username} does not exist`));
                }

                // delete user and home directory
                exec(`userdel -r ${username}`, (err) => {
                    if (err) {
                        return reject(new Error('Failed to delete user'));
                    }
                    resolve({ message: 'User deleted successfully' });
                });
            });


        } catch (err) {
            reject(new Error(err.message || 'Error deleting user'));
        }
    });
};
