
import { Link, Outlet } from "react-router-dom";

function Student(){
    return ( 
        <div>
            <h1>faculty</h1>
            <nav>
                <Link to={"/faculty/faclutydashboard"}>faclutydashboard</Link>
                <Link to={"/facluty/facultycomplaints"}>facultycomplaint </Link>
                <Link to={"/faculty/facultylogin"}>facultylogin</Link>
            </nav>
            <Outlet/>
        </div>
     );
}

export default Student;