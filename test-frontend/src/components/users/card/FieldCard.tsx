import { type ReactNode } from 'react';

interface Props {
    icon: ReactNode;
    value: string;
}

export const FieldCard = ({
    icon,
    value,
}: Props) => (
    <div className="flex items-center gap-2">
        <span className="w-4">{icon}</span>
        <span className="font-mono text-white/80">{value}</span>
    </div>
);
