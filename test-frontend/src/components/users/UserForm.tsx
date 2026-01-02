import { useState } from 'react';
import { UserPlus } from 'lucide-react';
import { validationHelper } from '../../helper/validationHelper';
import { toastHelper } from '../../helper/toastHelper';

interface Props {
    onAdd: (username: string) => Promise<boolean>;
}

export const UserForm = ({ onAdd }: Props) => {
    const [username, setUsername] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const validation = validationHelper.validateLinuxUsername(username);
        if (!validation.isValid) {
            toastHelper.error(validation.message || 'Invalid username');
            return;
        }

        setIsSubmitting(true);
        const success = await onAdd(username);
        setIsSubmitting(false);

        if (success) {
            setUsername('');
        }
    };

    return (
        <div className="glass-panel p-4 mb-6">
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                <UserPlus size={20} /> Create New User
            </h3>
            <form onSubmit={handleSubmit} className="flex gap-4">
                <input
                    type="text"
                    placeholder="Username"
                    className="glass-input flex-1"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    disabled={isSubmitting}
                />
                <button type="submit" className="glass-btn" disabled={isSubmitting}>
                    {isSubmitting ? 'Creating...' : 'Create User'}
                </button>
            </form>
        </div>
    );
};
