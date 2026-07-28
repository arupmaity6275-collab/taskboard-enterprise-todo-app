type ProfileCardProps = {
    name: string;
    email: string;
};

export default function ProfileCard({
    name,
    email,
}: ProfileCardProps) {
    return (
        <div className="rounded-lg border p-4 shadow-sm bg-white">
            <h2 className="text-xl font-semibold">{name}</h2>
            <p className="text-gray-500">{email}</p>
        </div>
    );
}