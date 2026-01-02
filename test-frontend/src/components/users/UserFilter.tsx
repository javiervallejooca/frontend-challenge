
interface Props {
    filter: string;
    onFilter: (query: string) => void;
}

export const UserFilter = ({ filter, onFilter }: Props) => {
    return (
        <div className="mb-6 ">
            <input
                type="text"
                placeholder="Search users..."
                value={filter}
                onChange={(e) => onFilter(e.target.value)}
                className="glass-input !pl-10"
            />
        </div>
    );
};
