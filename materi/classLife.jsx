import React from "react";

class App extends React.Component {
    constructor(props) {
        super(props);
        this.state = { time: 0 };
        console.log("🧩 Constructor dijalankan");
    }

    componentDidMount() {
        console.log("✅ componentDidMount (mount)");
        this.timer = setInterval(() => {
            console.log("⏱️ Update waktu...");
            this.setState({ time: this.state.time + 1 });
        }, 1000);
    }

    componentDidUpdate() {
        console.log("🔁 componentDidUpdate (update render)");
    }

    componentWillUnmount() {
        console.log("🧹 componentWillUnmount");
        clearInterval(this.timer);
    }

    render() {
        console.log("🎨 Render berjalan... waktu sekarang:", this.state.time);
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
                <h1 className="text-2xl font-bold mb-4 text-blue-600">Timer (Class Version)</h1>
                <p className="text-xl text-gray-800">{this.state.time} detik</p>
            </div>
        );
    }
}

export default App;
