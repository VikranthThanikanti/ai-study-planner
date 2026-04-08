import { Link } from "react-router-dom";
import Navbar from "/components/Navbar";
export default function Navbar(){

return(

<div className="flex justify-between items-center p-5 bg-white/10 backdrop-blur-xl border-b border-white/20 text-white">

<h1 className="text-2xl font-bold">
AI Study Planner
</h1>

<div className="flex gap-8">

<Link 
to="/dashboard"
className="hover:text-cyan-300 transition">

Dashboard

</Link>

<Link 
to="/study"
className="hover:text-cyan-300 transition">

Study Plan

</Link>

<Link 
to="/chat"
className="hover:text-cyan-300 transition">

AI Chat

</Link>

<Link 
to="/analytics"
className="hover:text-cyan-300 transition">

Analytics

</Link>

</div>

<button className="bg-cyan-400 text-black px-5 py-2 rounded-xl hover:bg-cyan-300">

Logout

</button>

</div>

)

}