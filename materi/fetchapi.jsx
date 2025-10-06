import React, { useState, useEffect } from "react";

export default function App() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((response) => response.json()) // ubah ke JSON
            .then((data) => {
                setUsers(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Fetch gagal:", err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <p className="text-center text-blue-600 mt-10">⏳ Loading data...</p>;
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
            <h1 className="text-2xl font-semibold mb-6 text-gray-800">📦 Daftar Pengguna</h1>

            <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-5">
                {users.map((user) => (
                    <div
                        key={user.id}
                        className="border-b border-gray-200 last:border-none py-3 px-2 hover:bg-gray-50 transition"
                    >
                        <p className="font-medium text-gray-900">{user.name}</p>
                        <p className="text-gray-600 text-sm">{user.email}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
