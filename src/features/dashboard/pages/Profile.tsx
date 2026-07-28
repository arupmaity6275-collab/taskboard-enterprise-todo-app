import ProfileCard from "../components/ProfileCard";

export default function Profile() {
    return (
        <div className="my-6">
            <h1 className="mb-4 text-2xl font-bold">
                Profile Page
            </h1>

            <ProfileCard
                name="Arup Maity"
                email="arup@example.com"
            />
        </div>
    );
}