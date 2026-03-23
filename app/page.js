
//import { useState,useEffect } from "react";
import fs from "fs/promises"
import Navbar from "@/components/Navbar"

export default function Home() {
 // const [count,setcount] = useState(0)
 console.log("i am harry")
 let a = fs.readFile(".gitignore")
 a.then(e=>{console.log(e.tostring)})
  return (
     <div> 
      <navbar/>
      i am a component
     </div>
  );
}
