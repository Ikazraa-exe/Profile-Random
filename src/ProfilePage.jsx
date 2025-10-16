import React, { useEffect, useState } from "react";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    setLoading(true);
    const res = await fetch("https://randomuser.me/api/");
    const data = await res.json();
    setUser(data.results[0]);
    setLoading(false);
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <p className="text-gray-600 text-lg animate-pulse">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-96 text-center transition hover:scale-105 duration-300">
        <img
          src={user.picture.large}
          alt="User Avatar"
          className="w-32 h-32 mx-auto rounded-full shadow-lg border-4 border-indigo-400"
        />
        <h1 className="text-2xl font-semibold mt-4">
          {user.name.title} {user.name.first} {user.name.last}
        </h1>
        <p className="text-gray-500">@{user.login.username}</p>

        <div className="mt-6 text-left text-gray-700 space-y-2">
          <p><span className="font-semibold">Email:</span> {user.email}</p>
          <p><span className="font-semibold">Telepon:</span> {user.phone}</p>
          <p>
            <span className="font-semibold">Kota:</span> {user.location.city}, {user.location.country}
          </p>
          <p>
            <span className="font-semibold">Tanggal Lahir:</span>{" "}
            {new Date(user.dob.date).toLocaleDateString()}
          </p>
        </div>

        <button
          onClick={fetchUser}
          className="mt-6 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg transition"
        >
          Refresh Profil
        </button>
      </div>
    </div>
  );
}
