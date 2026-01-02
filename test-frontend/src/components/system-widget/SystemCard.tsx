import type { ReactNode } from "react";

interface Props {
    icon: React.ComponentType<{ size?: number }>;
    title: string;
    fontSizeInformation?: "text-lg" | "text-sm";
    children: ReactNode;
}

export const SystemCard = ({ icon: Icon, title, fontSizeInformation = 'text-lg', children }: Props) => (
    <div className="glass-panel p-4 bg-black/20">
        <div className="flex items-center gap-2 text-secondary mb-1">
            <Icon size={18} /> {title}
        </div>
        <div className={`font-mono ${fontSizeInformation}`}>
            {children}
        </div>
    </div>
);