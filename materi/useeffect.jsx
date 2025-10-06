import { useEffect, useState } from "react";

export default function App() {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTime(t => t + 1), 1000);

    return () => clearInterval(interval); // mirip componentWillUnmount
  }, []); // [] -> hanya dijalankan sekali di awal render

  return <p>Waktu: {time}s</p>;
}
