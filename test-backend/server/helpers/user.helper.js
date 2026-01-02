import os from 'os';

/**
 * Array of reserved usernames
 */
const reservedUsernames = [
    "root", "daemon", "bin", "sys", "sync", "games", "man", "lp", "mail", "news", "uucp",
    "proxy", "www-data", "backup", "list", "irc", "gnats", "nobody", "systemd-timesync",
    "systemd-network", "systemd-resolve", "systemd-journal", "messagebus", "uuidd", "avahi",
    "pulse", "ssh", "polkitd", "chrony", "rtkit", "mysql", "postgres", "nfsnobody", "sshd"
];

/**
 * Validates a Linux username
 * @param {string} username 
 * @returns {boolean}
 */
export const validateLinuxUserName = (username) => {
    if (!username) {
        throw new Error('Username cannot be empty');
    }

    if (username.length < 3 || username.length > 32) {
        throw new Error('Username must be between 3 and 32 characters');
    }

    if (username.startsWith("-")) {
        throw new Error('Username cannot start with a hyphen');
    }

    if (/^\d/.test(username)) {
        throw new Error('Username cannot start with a number');
    }

    if (reservedUsernames.includes(username)) {
        throw new Error('Username is reserved');
    }

    const validPattern = /^[a-z_][a-z0-9_-]*$/;
    if (!validPattern.test(username)) {
        throw new Error('Username is invalid. Only lowercase letters, numbers, and underscores and hyphens are allowed');
    }

    return true;
};

/**
 * Returns the current linux username
 * @returns string
 */
export const getCurrentUsername = () => {
    if (process.env.SUDO_USER) {
        return process.env.SUDO_USER;
    }

    return os.userInfo().username;
}
