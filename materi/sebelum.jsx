import React from "react";

class Counter extends React.Component {
    constructor(props) {
        super(props);
        //  Inisialisasi state pakai this.state
        this.state = {
            count: 0,
        };
    }

    //  Mengubah state pakai this.setState()
    increment = () => {
        this.setState({ count: this.state.count + 1 });
    };

    render() {
        return (
            <div>
                <h2>Count: {this.state.count}</h2>
                <button onClick={this.increment}>Tambah</button>
            </div>
        );
    }
}

export default Counter;
