import { useState } from "react";

function Counter() {
  const [user, setUser] = useState({ name: "Kikuk", age: 20 });


  //  langsung ubah object
  //  referensi sama, React nggak sadar
  const ubahUmur = () => {
    user.age = 21; 
    setUser(user); 
  };

  
  // const ubahUmur = () => {
  //   setUser({ ...user, age: 21 });
  // };

  console.log("Render:", user);

  return (
    <div>
      <p>{user.name} - {user.age}</p>
      <button onClick={ubahUmur}>Ubah Umur</button>
    </div>
  );
}


export default Counter;
