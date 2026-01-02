export const validationHelper = {
    /**
     * Reserved Linux system usernames
     */
    reservedUsernames: [
        'root',
        'daemon',
        'bin',
        'sys',
        'sync',
        'shutdown',
        'halt',
        'mail',
        'operator',
        'nobody'
    ],

    /**
     * Validates a Linux username
     * @param username Username to validate
     * @returns validation result
     */
    validateLinuxUsername: (
        username: string
    ): { isValid: boolean; message?: string } => {

        if (!username) {
            return {
                isValid: false,
                message: 'Username cannot be empty'
            };
        }

        if (username.length < 3) {
            return {
                isValid: false,
                message: 'Username must be at least 3 characters long'
            };
        }

        if (username.length > 32) {
            return {
                isValid: false,
                message: 'Username cannot be longer than 32 characters'
            };
        }

        if (username.startsWith('-')) {
            return {
                isValid: false,
                message: 'Username cannot start with a hyphen'
            };
        }

        if (/^\d/.test(username)) {
            return {
                isValid: false,
                message: 'Username cannot start with a number'
            };
        }

        const validPattern = /^[a-z_][a-z0-9_-]*$/;
        if (!validPattern.test(username)) {
            return {
                isValid: false,
                message: 'Only lowercase letters, numbers, underscores and hyphens are allowed'
            };
        }

        if (validationHelper.reservedUsernames.includes(username)) {
            return {
                isValid: false,
                message: 'Username is reserved'
            };
        }

        return { isValid: true };
    }
};
