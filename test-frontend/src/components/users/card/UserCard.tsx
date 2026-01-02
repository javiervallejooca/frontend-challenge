import { Terminal } from "lucide-react";
import { UserCardInfo } from "./UserCardInfo";
import { useEffect, useState } from "react";
import { CustomDialog } from "../../shared/CustomDialog";
import type { User } from "../../../types/common";
import { useDialog } from "../../../hooks/useDialog";
import { FieldCard } from "./FieldCard";
import { UserCardButtons } from "./UserCardButtons";

interface Props {
    user: User;
    isEditing: boolean;
    onStartEdit: () => void;
    onCancelEdit: () => void;
    onEdit: (currentUsername: string, newUsername: string) => Promise<boolean>;
    onDelete: (username: string) => Promise<boolean>;
}

export const UserCard = ({ user, isEditing, onStartEdit, onCancelEdit, onEdit, onDelete }: Props) => {
    const [newUsername, setNewUsername] = useState(user.username);
    const [saving, setSaving] = useState(false);
    const [confirmInput, setConfirmInput] = useState("");

    const { isOpen, closeDialog, openDialog } = useDialog();

    const handleSave = async () => {
        if (newUsername === user.username) {
            onCancelEdit();
            return;
        }

        setSaving(true);
        const success = await onEdit(user.username, newUsername);
        setSaving(false);

        if (success) onCancelEdit();
    };

    const handleDelete = async () => {
        await onDelete(user.username);
        setConfirmInput("");
        closeDialog();
    };

    const isMatch = confirmInput === user.username;

    useEffect(() => {
        if (!isEditing) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                onCancelEdit();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isEditing, onCancelEdit]);

    return (
        <>
            <div className="glass-panel p-4">
                <UserCardInfo
                    username={isEditing ? newUsername : user.username}
                    uid={user.uid}
                    isEditing={isEditing}
                    onChange={setNewUsername}
                />

                <UserCardButtons
                    isEditing={isEditing}
                    saving={saving}
                    onEdit={onStartEdit}
                    onSave={handleSave}
                    onCancel={onCancelEdit}
                    onDelete={openDialog}
                />

                <div className="space-y-2 text-sm text-secondary">
                    <FieldCard
                        icon={<Terminal size={14} />}
                        value={user.shell}
                    />
                    <FieldCard
                        icon={<span className="opacity-50">🏠</span>}
                        value={user.home}
                    />
                </div>
            </div>

            <CustomDialog
                isOpen={isOpen}
                onClose={() => {
                    closeDialog();
                    setConfirmInput("");
                }}
                onConfirm={handleDelete}
                title={`Delete user ${user.username}`}
                confirmDisabled={!isMatch}
            >
                <div className="space-y-4">
                    <p className="text-secondary">
                        Are you sure you want to delete the user <b>{user.username}</b>? This action cannot be undone.
                    </p>

                    <div className="space-y-2">
                        <label className="text-xs text-secondary uppercase font-bold tracking-wider">
                            Write {user.username} to confirm
                        </label>
                        <input
                            type="text"
                            className="glass-input"
                            placeholder={user.username}
                            value={confirmInput}
                            onChange={(e) => setConfirmInput(e.target.value)}
                            autoFocus
                        />
                    </div>
                </div>
            </CustomDialog>
        </>
    );
};
