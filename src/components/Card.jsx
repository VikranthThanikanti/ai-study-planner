export default function Card({title,children}){

return(

<div className="glass p-8 rounded-3xl">

<h2 className="text-xl mb-4">

{title}

</h2>

{children}

</div>

)

}