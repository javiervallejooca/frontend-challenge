import { Check, Edit2, Trash2, XIcon } from "lucide-react";

interface Props {
    isEditing: boolean;
    saving: boolean;
    onEdit: () => void;
    onSave: () => void;
    onCancel: () => void;
    onDelete: () => void;
}

export const UserCardButtons = ({
    isEditing,
    saving,
    onEdit,
    onSave,
    onCancel,
    onDelete
}: Props) => (
    <div className="flex gap-2 justify-center mb-3">
        {isEditing ? (
            <>
                <button
                    onClick={onSave}
                    disabled={saving}
                    className="glass-btn w-34 icon-only !bg-green-600 disabled:opacity-50"
                    title="Save"
                >
                    <Check size={16} />
                </button>

                <button
                    onClick={onCancel}
                    className="glass-btn w-34 icon-only !bg-gray-600/50 hover:!bg-gray-600"
                    title="Cancel"
                >
                    <XIcon size={16} />
                </button>
            </>
        ) : (
            <>
                <button
                    onClick={onEdit}
                    className="glass-btn w-34 icon-only !bg-blue-600/50 hover:!bg-blue-600"
                    title="Edit"
                >
                    <Edit2 size={16} />
                </button>

                <button
                    onClick={onDelete}
                    className="glass-btn w-34 danger icon-only"
                    title="Delete"
                >
                    <Trash2 size={16} />
                </button>
            </>
        )}
    </div>
);
