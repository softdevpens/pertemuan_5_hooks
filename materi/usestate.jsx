import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0); // [state, updater]

    const increment = () => setCount(count + 1);

    return (
        <div>
            <h2>Count: {count}</h2>
            <button onClick={increment}>Tambah</button>
        </div>
    );
}

export default Counter;
