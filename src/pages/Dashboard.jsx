import Sidebar from "../components/Sidebar";
import Card from "../components/Card";

export default function Dashboard(){

return(

<div className="flex">

<Sidebar/>

<div className="flex-1 p-10">

<h1 className="text-3xl mb-8">

Dashboard

</h1>

<div className="grid grid-cols-3 gap-8">

<Card title="Progress">

<div className="bg-white/20 h-6 rounded-full">

<div className="bg-cyan-400 h-6 w-2/3 rounded-full text-center text-black">

65%

</div>

</div>

</Card>

<Card title="Weak Topics">

<ul>

<li>Machine Learning</li>

<li>DBMS</li>

<li>SpringBoot</li>

</ul>

</Card>

<Card title="Tasks">

<ul>

<li>Mock Test</li>

<li>PCA Revision</li>

</ul>

</Card>

</div>

</div>

</div>

)

}