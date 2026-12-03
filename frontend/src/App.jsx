import { BrowserRouter,Routes,Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/dashboard";
import Register from "./pages/register";
import StudentComplaints from "./pages/student/studentcomplaints";
import StudentDashboard from "./pages/student/studentdashboard";
import Student from "./pages/student/studentlayout";
import StudentLogin from "./pages/student/studentlogin";
import Faculty from "./pages/faculty/facultydashboard";
import Hostel from "./pages/hostel/hostellayout";
import AdminDashboard from "./pages/Admin/dashboard";
import AdminUserdetails from "./pages/Admin/userdetails";
import AdminSettings from "./pages/Admin/settings";
import Admin from "./pages/Admin/adminlayout";
import FacultyLogin from "./pages/faculty/facultylogin";
import FacultyDashbooard from "./pages/faculty/facultydashboard"; 
import FacultyComplaints from "./pages/faculty/facultycomplaints";
import HostelLogin from "./pages/hostel/hotellogin";
import HostelComplaints from "./pages/hostel/hostelcomplaits";
import HostelDashboard from "./pages/hostel/hosteldashboard";

function App() {
  return(
    <>
  <BrowserRouter>
    <Routes>
       <Route path ="/admin" element= {<Admin/>}></Route>
     <Route path="/Login" element={<Login/>} />
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/register" element={<Register/>}>
          <Route path ="dashboard" element= {<AdminDashboard/>}/>
          <Route path ="userdetails" element= {<AdminUserdetails/>}/>
          <Route path ="settings" element= {<AdminSettings/>}/>
      </Route>
      <Route path="/student" element={<Student/>}>
        <Route path="studentlogin" element={<StudentLogin/>}/>
        <Route path="studentcomplaints" element={<StudentComplaints/>}/>
        <Route path="studentdashboard" element={<StudentDashboard/>}/>
      </Route>
      <Route path="/faculty" element={<Faculty/>}>
        <Route path="faclutylogin" element={<FacultyLogin/>}/>
        <Route path="facultydashboard" element={<FacultyDashbooard/>}/>
        <Route path="facultycomplaints" element={<FacultyComplaints/>}/>
      </Route>
      <Route path="/hostel" element={<Hostel/>}>
        <Route path="hostellogin" element={<HostelLogin/>}/>
        <Route path="hostelcomplaints" element={<HostelComplaints/>}/>
        <Route path="hosteldashboard" element={<HostelDashboard/>}/>
      </Route>
    </Routes>
  </BrowserRouter>
  </>
  );
}
export default App;