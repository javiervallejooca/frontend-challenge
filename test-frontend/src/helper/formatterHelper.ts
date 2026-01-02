export const formatterHelper = {
    /**
     * Converts bytes to Gigabytes (GB) and formats it to a fixed number of decimal places.
     * @param bytes The number of bytes to convert
     * @param decimals The number of decimal places (default 1)
     * @returns string formatted representation in GB
     */
    formatBytesToGB: (bytes: number, decimals: number = 1): string => {
        return (bytes / 1024 / 1024 / 1024).toFixed(decimals);
    },
    /**
     * Calculates the used memory in Gigabytes (GB) based on total and free memory.
     * @param totalBytes The total amount of memory in bytes
     * @param freeBytes The amount of free memory in bytes
     * @param decimals The number of decimal places (default 1)
     * @returns string formatted representation in GB
     */
    calculateUsedMemory: (totalBytes: number, freeBytes: number, decimals: number = 1): string => {
        const totalGB = parseFloat(formatterHelper.formatBytesToGB(totalBytes, decimals));
        const freeGB = parseFloat(formatterHelper.formatBytesToGB(freeBytes, decimals));
        return (totalGB - freeGB).toFixed(decimals);
    },
}
