import { useState } from "react";

export default function App() {
    // State utama
    const [isLogin, setIsLogin] = useState(false);
    const [isDark, setIsDark] = useState(false);
    const [showMessage, setShowMessage] = useState(false);

    console.log("🎨 Render berjalan...");
    console.log("Login:", isLogin, "| Dark mode:", isDark, "| Show message:", showMessage);

    // ====================================================
    // 1️⃣ Conditional Rendering dengan IF / ELSE
    // ====================================================
    if (!isLogin) {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
                <h1 className="text-2xl font-bold text-red-600 mb-3">Kamu Belum Login 😢</h1>
                <button
                    onClick={() => setIsLogin(true)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition"
                >
                    Login Sekarang
                </button>
            </div>
        );
    }

    // ====================================================
    // 2️⃣ Conditional Rendering dengan Ternary Operator
    // ====================================================
    return (
        <div
            className={`flex flex-col items-center justify-center h-screen transition-all duration-300 ${isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
                }`}
        >
            <h1 className="text-3xl font-bold mb-4">
                {isDark ? "🌙 Dark Mode Aktif" : "☀️ Light Mode Aktif"}
            </h1>

            <button
                onClick={() => setIsDark(!isDark)}
                className="mb-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 shadow"
            >
                Toggle Mode
            </button>

            <button
                onClick={() => setShowMessage(!showMessage)}
                className="mb-4 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 shadow"
            >
                {showMessage ? "Sembunyikan Pesan" : "Tampilkan Pesan"}
            </button>

            {/* ====================================================
          3️⃣ Conditional Rendering dengan Operator &&
      ==================================================== */}
            {showMessage && (
                <div className="p-4 bg-green-200 text-green-800 rounded-lg shadow-lg mt-2">
                    <p className="font-medium">🎉 Halo Kikuk! Ini pesan rahasia dari useState.</p>
                </div>
            )}

            <button
                onClick={() => setIsLogin(false)}
                className="mt-8 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 shadow"
            >
                Logout
            </button>
        </div>
    );
}
