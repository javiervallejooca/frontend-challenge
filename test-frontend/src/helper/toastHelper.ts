import { toast } from 'sonner';

export const toastHelper = {
    success: (message: string, duration: number = 5000) =>
        toast.success(message, { duration }),

    error: (message: string, duration: number = 5000) =>
        toast.error(message, { duration }),
};