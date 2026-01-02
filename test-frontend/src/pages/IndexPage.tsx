import { SystemWidget } from "../components/system-widget/SystemWidget";
import { UserForm } from "../components/users/UserForm";
import { UserList } from "../components/users/UserList";
import { useUsers } from "../hooks/useUsers";
import { UserFilter } from "../components/users/UserFilter";

export const IndexPage = () => {
    const { loading, filteredUsers, filter, setFilter, addUser, editUser, removeUser } = useUsers();

    return (
        <div className="max-w-4xl mx-auto p-6">
            <SystemWidget />
            <UserForm onAdd={addUser} />
            <UserFilter filter={filter} onFilter={setFilter} />
            <UserList
                loading={loading}
                users={filteredUsers}
                onEdit={editUser}
                onDelete={removeUser}
            />
        </div>
    );
};
