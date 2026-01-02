interface Props {
    username: string;
    uid: number;
    isEditing: boolean;
    onChange?: (val: string) => void;
}

export const UserCardInfo = ({
    username,
    uid,
    isEditing,
    onChange
}: Props) => (
    <div className="font-bold flex flex-col items-start gap-1 mb-2">
        {isEditing && onChange ? (
            <input
                className="glass-input !py-1 !px-2 !text-sm"
                value={username}
                onChange={(e) => onChange(e.target.value)}
                autoFocus
            />
        ) : (
            <div className="flex flex-col items-start gap-2">
                <span className="text-xs font-normal text-secondary bg-black/30 px-2 py-0.5 rounded">
                    {uid}
                </span>
                <span>{username}</span>

            </div>
        )}
    </div>
);