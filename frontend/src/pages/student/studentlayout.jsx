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

export default Student;