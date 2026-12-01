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

export default Login