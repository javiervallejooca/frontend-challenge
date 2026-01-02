import { AlertCircle, X } from 'lucide-react';
import type { ReactNode } from 'react';

interface Props {
    isOpen: boolean;
    title?: string;
    children: ReactNode;
    confirmDisabled?: boolean;
    confirmLabel?: string;
    closeOnOverlayClick?: boolean;
    onConfirm: () => void;
    onClose: () => void;
}

export const CustomDialog = ({
    isOpen,
    title,
    children,
    confirmDisabled,
    confirmLabel = "Ok",
    closeOnOverlayClick = true,
    onConfirm,
    onClose,
}: Props) => {
    if (!isOpen) return null;

    return (
        <div
            className="modal-overlay"
            onClick={closeOnOverlayClick ? onClose : undefined}
        >
            <div
                className="modal-container"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2">
                        <AlertCircle size={24} className="text-danger" />
                        {title && (
                            <div>
                                {title && (
                                    <h2 className="text-xl font-bold mb-0">
                                        {title}
                                    </h2>
                                )}
                            </div>
                        )}
                    </div>
                    <button
                        onClick={onClose}
                        className="glass-btn icon-only !bg-transparent opacity-50 hover:opacity-100"
                        aria-label="Close dialog"
                    >
                        <X size={20} />
                    </button>

                </div>
                <div className="mb-6">
                    {children}
                </div>
                <div className="flex w-full gap-4 justify-end">
                    <button
                        onClick={onClose}
                        className="glass-btn !bg-transparent border border-white/10 hover:bg-white/5"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        disabled={confirmDisabled}
                        className={`glass-btn danger ${confirmDisabled
                            ? 'opacity-30 cursor-not-allowed'
                            : ''
                            }`}
                    >
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
};
