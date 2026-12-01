<<<<<<< HEAD
import { useState } from "react";
import { useLocation } from "react-router-dom"



function Dashboard(){
    const location = useLocation();
    const [userdata, setUserdata] = useState();
    function displaydata(){
    setUserdata(location.state);
    console.log(userdata)   
    }
return(
    <div>
        <h1>Dashboard</h1>
        <button onClick={displaydata}>button</button>
    </div>
    );
}
export default Dashboard
=======
import { useState } from "react";
import { useLocation } from "react-router-dom"



function Dashboard(){
    const location = useLocation();
    const [userdata, setUserdata] = useState();
    function displaydata(){
    setUserdata(location.state);
    console.log(userdata)   
    }
return(
    <div>
        <h1>Dashboard</h1>
        <button onClick={displaydata}>button</button>
    </div>
    );
}
export default Dashboard
>>>>>>> e6dafb9f88d4979efe8624d86e3c7119fd23e4d8
