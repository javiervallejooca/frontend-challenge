
import { User as UserIcon } from 'lucide-react';
import type { User } from '../../types/common';
import { UserCard } from './card/UserCard';
import { useState } from 'react';

interface Props {
    loading: boolean;
    users: User[];
    onEdit: (currentUsername: string, newUsername: string) => Promise<boolean>;
    onDelete: (username: string) => Promise<boolean>;
}

export const UserList = ({ loading, users, onEdit, onDelete }: Props) => {

    const [editingUsername, setEditingUsername] = useState<string | null>(null);


    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div className='mt-8 mb-8'>
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <UserIcon /> Users ({users.length})
            </h2>
            <div className="grid-cols-2" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
                {users.map(user => (
                    <UserCard
                        key={user.username}
                        user={user}
                        isEditing={editingUsername === user.username}
                        onStartEdit={() => setEditingUsername(user.username)}
                        onCancelEdit={() => setEditingUsername(null)}
                        onEdit={onEdit}
                        onDelete={onDelete}
                    />
                ))}
            </div>

        </div>
    );
};
