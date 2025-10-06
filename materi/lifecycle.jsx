import React from "react";

export default class App extends React.Component {
    constructor() {
        super();
        this.state = { count: 0 };
        console.log("🟡 Constructor → State pertama dibuat");
    }

    componentDidMount() {
        console.log("🟢 componentDidMount → Komponen pertama kali muncul di DOM");
    }

    componentDidUpdate() {
        console.log("🔵 componentDidUpdate → Komponen di-render ulang");
    }

    componentWillUnmount() {
        console.log("🔴 componentWillUnmount → Komponen akan dihapus dari DOM");
    }

    tambah = () => {
        this.setState({ count: this.state.count + 1 });
    };

    render() {
        console.log("⚪ render() → fungsi render dipanggil");

        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
                <h1 className="text-3xl font-bold mb-4">Lifecycle Demo (Class)</h1>
                <div className="bg-gray-800 p-6 rounded-2xl shadow-lg text-center">
                    <p className="text-xl mb-4">Count: {this.state.count}</p>
                    <button
                        onClick={this.tambah}
                        className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-all"
                    >
                        Tambah
                    </button>
                </div>
                <p className="mt-6 text-gray-400 text-sm">
                    Lihat log di console untuk urutan lifecycle.
                </p>
            </div>
        );
    }
}
