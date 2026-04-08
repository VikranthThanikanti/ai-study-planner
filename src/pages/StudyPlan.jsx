import Sidebar from "../components/Sidebar";

export default function StudyPlan(){

return(

<div className="flex">

<Sidebar/>

<div className="flex-1 p-10">

<h1 className="text-3xl mb-8">

Study Plan

</h1>

<div className="space-y-6">

<div className="glass p-6 rounded-2xl">

Day 1 → ML Basics

</div>

<div className="glass p-6 rounded-2xl">

Day 2 → DBMS

</div>

<div className="glass p-6 rounded-2xl">

Day 3 → SpringBoot

</div>

</div>

</div>

</div>

)

}