<<<<<<< HEAD
import { Link, Outlet } from "react-router-dom";

function Student(){
    return ( 
        <div>
            <h1>student</h1>
            <nav>
                <Link to={"/student/StudentLogin"}>StudentLogin</Link>
                <Link to={"/student/StudentDashboard"}>StudentDashboard</Link>
                <Link to={"/student/StudentComplaints"}>StudentComplaints</Link>
            </nav>
            <Outlet/>
        </div>
     );
}

=======
import { Link, Outlet } from "react-router-dom";

function Student(){
    return ( 
        <div>
            <h1>student</h1>
            <nav>
                <Link to={"/student/StudentLogin"}>StudentLogin</Link>
                <Link to={"/student/StudentDashboard"}>StudentDashboard</Link>
                <Link to={"/student/StudentComplaints"}>StudentComplaints</Link>
            </nav>
            <Outlet/>
        </div>
     );
}

>>>>>>> e6dafb9f88d4979efe8624d86e3c7119fd23e4d8
export default Student;