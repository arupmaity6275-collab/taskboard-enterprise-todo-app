type ProfileCardProps = {
    name: string;
    email: string;
};

export default function ProfileCard({ name, email }: ProfileCardProps) {
    return (
        <div>
            <h2>{name}</h2>
            <p>{email}</p>
        </div>
    );
}