import React, { useState, useEffect } from "react";
import axios from "axios";

export default function App() {
  const [users, setUsers] = useState([]); // state untuk menyimpan data
  const [loading, setLoading] = useState(true); // state loading
  const [error, setError] = useState(null); // state error

  useEffect(() => {
    // fungsi async untuk fetch data
    const fetchData = async () => {
      try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/users");
        setUsers(response.data); // simpan data ke state
      } catch (err) {
        setError("Gagal memuat data 😢");
      } finally {
        setLoading(false); // loading selesai
      }
    };

    fetchData();
  }, []); // hanya dijalankan sekali (saat mount)

  // --- Conditional Rendering ---
  if (loading) {
    return <p className="text-blue-600 text-center mt-10 text-lg">⏳ Sedang memuat data...</p>;
  }

  if (error) {
    return <p className="text-red-600 text-center mt-10 text-lg">{error}</p>;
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
