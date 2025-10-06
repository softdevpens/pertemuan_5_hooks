import React, { useState, useEffect } from "react";

export default function App() {
    const [products, setProducts] = useState([]);          // data produk dari API
    const [loading, setLoading] = useState(true);          // status loading
    const [searchQuery, setSearchQuery] = useState("");    // teks pencarian

    // ✅ ambil data dari FakeStoreAPI
    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then((res) => res.json())
            .then((data) => {
                setProducts(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Gagal fetch data:", err);
                setLoading(false);
            });
    }, []);

    // 🔍 filter produk berdasarkan nama (title)
    const filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // ⏳ loading
    if (loading) {
        return <p className="text-center mt-10 text-blue-600">⏳ Memuat data produk...</p>;
    }

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Cari Produk</h1>

            {/* 🔎 input pencarian */}
            <input
                type="text"
                placeholder="Cari produk..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border border-gray-300 rounded-xl px-4 py-2 mb-8 w-80 focus:ring-2 focus:ring-blue-400 outline-none"
            />

            {/* 🧩 daftar produk */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-6">
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                        <div
                            key={product.id}
                            className="bg-white shadow-md rounded-2xl p-4 hover:shadow-lg transition flex flex-col items-center text-center"
                        >
                            <img
                                src={product.image}
                                alt={product.title}
                                className="w-24 h-24 object-contain mb-3"
                            />
                            <h2 className="text-sm font-semibold mb-1">{product.title}</h2>
                            <p className="text-gray-600 text-sm mb-2">${product.price}</p>
                            <button className="bg-blue-500 text-white px-4 py-1 rounded-lg text-sm hover:bg-blue-600">
                                Lihat Detail
                            </button>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500 col-span-full">⚠️ Tidak ada produk ditemukan</p>
                )}
            </div>
        </div>
    );
}
