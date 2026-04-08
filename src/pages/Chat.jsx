import Sidebar from "../components/Sidebar";
import {useState} from "react";

export default function Chat(){

const[msg,setMsg]=useState("");

return(

<div className="flex">

<Sidebar/>

<div className="flex-1 p-10">

<h1 className="text-3xl mb-8">

AI Chat

</h1>

<div className="glass p-8 rounded-3xl">

<div className="h-80 mb-6">

AI ready to help

</div>

<input

onChange={(e)=>setMsg(e.target.value)}

className="glass-input w-full"

placeholder="Ask AI"
/>

<button className="glass-btn mt-4 p-3">

Send

</button>

</div>

</div>

</div>

)

}