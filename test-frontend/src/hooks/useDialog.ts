import { useState } from 'react';

interface ReturnOptions {
    isOpen: boolean;
    openDialog: () => void;
    closeDialog: () => void;
}

export const useDialog = (): ReturnOptions => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const openDialog = () => setIsOpen(true);
    const closeDialog = () => setIsOpen(false);

    return {
        isOpen,
        openDialog,
        closeDialog,

    };
};
