import {BrowserRouter,Routes,Route} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import StudyPlan from "./pages/StudyPlan";
import Chat from "./pages/Chat";
import Analytics from "./pages/Analytics";

function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Login/>}/>

<Route path="/dashboard" element={<Dashboard/>}/>

<Route path="/study" element={<StudyPlan/>}/>

<Route path="/chat" element={<Chat/>}/>

<Route path="/analytics" element={<Analytics/>}/>

</Routes>

</BrowserRouter>

)

}

export default App;