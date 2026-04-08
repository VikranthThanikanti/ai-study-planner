import {Link} from "react-router-dom";

export default function Sidebar(){

return(

<div className="glass-sidebar w-64 h-screen p-6">

<h1 className="text-2xl font-bold mb-10">

AI Planner

</h1>

<div className="space-y-4">

<Link to="/dashboard" className="block p-3 rounded-xl hover:bg-white/10">

Dashboard

</Link>

<Link to="/study" className="block p-3 rounded-xl hover:bg-white/10">

Study Plan

</Link>

<Link to="/chat" className="block p-3 rounded-xl hover:bg-white/10">

AI Chat

</Link>

<Link to="/analytics" className="block p-3 rounded-xl hover:bg-white/10">

Analytics

</Link>

</div>

</div>

)

}