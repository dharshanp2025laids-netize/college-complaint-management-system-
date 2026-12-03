
import { Link, Outlet } from "react-router-dom";

function Hostel(){
    return ( 
        <div>
            <h1>faculty</h1>
            <nav>
                <Link to={"/hostel/hosteldashboard"}>hosteldashboard</Link>
                <Link to={"/hostel/hostelcomplaints"}>hostelomplaint </Link>
                <Link to={"/hostel/hostellogin"}>hostellogin</Link>
            </nav>
            <Outlet/>
        </div>
     );
}

export default Hostel;