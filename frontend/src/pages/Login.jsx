<<<<<<< HEAD
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import API from '../component/api'

function Login() {

    //const [email, setEmail] = useState("")
    //const [password, setPassword] = useState("")

    const navigate = useNavigate()

    const[logindata,setLogindata] = useState({
        email:"",
        password:""
    })
    const location = useLocation()
    const registerdata = location.state

    function handleChange(e){
        e.preventDefault();
        setLogindata({
            ...logindata,
            [e.target.name]:e.target.value
        })
    }

    const handleSubmit = async (event) => {
        event.preventDefault();
        try{
           const response = await API.post("/api/users/login", logindata)
           if(response.data.success === true){
               alert("login success");
             navigate("/dashboard",{state: response.data.user})
           }
       } catch(error){
         console.log(error.response.data);
      }
    };
  return (
   <div className="min-h-screen flex items-center justify-center  ">
    <div className="w-full max-w-md bg-blue p-6 rounded-x1 ">
        <h1 className="text-2xl font-bold text-center mb-6">Login Page</h1>
          <br></br>
            <form onSubmit={handleSubmit} className="space-y-0">
              <label>email:</label>
              <input type="email" required id ="username"placeholder="Enter email" name="email" onChange={handleChange}  className="w-full border rounded-lg p-3"/>
              <br /><br />
              <label>Password:</label>
              <input type="password" required id= "password" placeholder="Enter password" name="password" onChange={handleChange} className="w-full border rounded-lg p-3" />
              <br /><br />
            <button type="submit" >Login</button>
           </form>
      </div>
     </div>
    )
}

=======
import { useState } from "react";
import { useNavigate } from "react-router-dom";


function Login() {
  const navigate = useNavigate();
  const[logindata,setLogindata]=useState({
    username:"",
    password:"",
    age:""
  })

  function handlechange(e){
    setLogindata({
    ...logindata,
    [e.target.name]:e.target.value
  })}

  const handleSubmit = (e) => {
    e.preventDefault();
    const registerdata = location.state;
    console.log("login page",logindata)
    if (logindata.username === registerdata.name && logindata.password === registerdata.password){
      console.log("if success")
    navigate("/dashboard")
    } else {
      console.log("error")
  }};
  return ( 
    <>
    <form onSubmit={handleSubmit}>
         <div className="text"  >College Grievances management system</div>
        <br>Username:</br>
    <input type='text' required placeholder="Enter your username" name="username" onChange={handlechange}
      className="bg-white-50 mx-auto mt-5 flex-column w-full max-w-md flex-col rounded-x1 p-5">
      </input>
      <p className="mb-1 mt-2 text-xs text-red-500"></p>
    <br></br>
    <br></br>
    <label>Email:</label>
    <input type='Email' required placeholder="Enter your email" name="email" onChange={handlechange}
      className="bg-white-50 mx-auto mt-1 flex-col w-full max-w-md flex-col rounded-x1 p-5">
      </input>
      <p className="mb-1 mt-2 text-xs text-red-500"></p>
     <br></br>
    <br></br>
    <label>Password:</label>
    <input type='password' required placeholder="Enter your password" name="password" onChange={handlechange}
      className="bg-white-50 mx-auto mt-1 flex-col w-full max-w-md flex-col rounded-x1 p-5">
      </input>
      <p className="mb-1 mt-2 text-xs text-red-500"></p>
    <br></br>
    <br></br>

    <button type="submit"
    className="bg-green-500 mx-auto mt-2 flex-col w-full max-w-md flex-col rounded-x1 p-3">Submit</button>
    </form>
    </>
  )
}

>>>>>>> e6dafb9f88d4979efe8624d86e3c7119fd23e4d8
export default Login