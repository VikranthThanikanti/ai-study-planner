import {useNavigate} from "react-router-dom";

export default function Login(){

const nav=useNavigate();

return(

<div className="h-screen flex items-center justify-center">

<div className="glass p-10 rounded-3xl w-96">

<h2 className="text-2xl mb-6">

Login

</h2>

<input
placeholder="Email"
className="glass-input w-full mb-4"
/>

<input
placeholder="Password"
type="password"
className="glass-input w-full mb-6"
/>

<button
onClick={()=>nav("/dashboard")}
className="glass-btn w-full p-3">

Login

</button>

</div>

</div>

)

}