import Navbar from "../components/Navbar";
// import { useState } from "react";

export default function Home() {
  // const [count, setCount] = useState(1);
  console.log("I am anmolsoni")
  
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Navbar/>
      I am about page
      {/* <button onClick={ () => setCount(count+1)}>
        Iam a button
      </button> */}
    </div>
  );
  
}
