import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    console.log("Render ke-", count, ". Nilai count sekarang:", count);

    const tambah = () => {
        console.log("Sebelum setCount:", count);
        setCount(count + 1);
        console.log("Sesudah setCount:", count);
    };

    return (
        <div>
            <h2>Count: {count}</h2>
            <button onClick={tambah}>Tambah</button>
        </div>
    );
}

export default Counter;
