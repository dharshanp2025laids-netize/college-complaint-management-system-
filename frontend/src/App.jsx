import { BrowserRouter,Routes,Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/dashboard";
import Register from "./pages/register";
import StudentComplaints from "./pages/student/studentcomplaints";
import StudentDashboard from "./pages/student/studentdashboard";
import Student from "./pages/student/studentlayout";
import StudentLogin from "./pages/student/studentlogin";

function App() {
  return(
  <BrowserRouter>
    <Routes>
      <Route path="/Login" element={<Login/>}/>
      <Route path="/Dashboard" element={<Dashboard/>}/>
      <Route path="/Register" element={<Register/>}/>
      <Route path="/student" element={<Student/>}>
        <Route path="studentlogin" element={<StudentLogin/>}/>
        <Route path="studentcomplaints" element={<StudentComplaints/>}/>
        <Route path="studentdashboard" element={<StudentDashboard/>}/>
      </Route>
    </Routes>
  </BrowserRouter>
  );
}
export default App;