import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Profile() {

    const [profile, setProfile] = useState({
        username: "",
        email: ""
    });

    const [password, setPassword] = useState({
        oldPassword: "",
        newPassword: ""
    });

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        const res = await api.get("/profile");
        setProfile(res.data.data);
    };

    const updateProfile = async (e) => {
        e.preventDefault();

        await api.put("/profile", profile);

        alert("Profile Updated");
    };

    const changePassword = async (e) => {
        e.preventDefault();

        await api.put("/profile/password", password);

        alert("Password Changed");

        setPassword({
            oldPassword: "",
            newPassword: ""
        });
    };

    return (
        <div className="p-8">

            <h1 className="text-3xl font-bold mb-8">
                My Profile
            </h1>

            <div className="grid md:grid-cols-2 gap-8">

                <form
                    onSubmit={updateProfile}
                    className="bg-white rounded-2xl shadow p-6 space-y-4"
                >

                    <h2 className="text-xl font-semibold">
                        Profile Information
                    </h2>

                    <input
                        className="w-full border p-3 rounded-lg"
                        value={profile.username}
                        disabled
                    />

                    <input
                        className="w-full border p-3 rounded-lg"
                        value={profile.email}
                        onChange={(e) =>
                            setProfile({
                                ...profile,
                                email: e.target.value
                            })
                        }
                    />

                    <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
                        Update Profile
                    </button>

                </form>

                <form
                    onSubmit={changePassword}
                    className="bg-white rounded-2xl shadow p-6 space-y-4"
                >

                    <h2 className="text-xl font-semibold">
                        Change Password
                    </h2>

                    <input
                        type="password"
                        placeholder="Old Password"
                        className="w-full border p-3 rounded-lg"
                        value={password.oldPassword}
                        onChange={(e) =>
                            setPassword({
                                ...password,
                                oldPassword: e.target.value
                            })
                        }
                    />

                    <input
                        type="password"
                        placeholder="New Password"
                        className="w-full border p-3 rounded-lg"
                        value={password.newPassword}
                        onChange={(e) =>
                            setPassword({
                                ...password,
                                newPassword: e.target.value
                            })
                        }
                    />

                    <button className="bg-green-600 text-white px-6 py-3 rounded-lg">
                        Change Password
                    </button>

                </form>

            </div>

        </div>
    );
}