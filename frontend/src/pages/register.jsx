import { registerschema } from "../component/api"
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import API from "../component/api"


function Register(){
    const navigate = useNavigate();
    const {register, handleSubmit, formState:{errors}}=useForm({
        resolver: zodResolver(registerschema)
    })

   const onsubmitdata = async(data)=> {
    try{
    console.log(data)
     
      const response = await API.post("/api/users/register",data);

       if(response.data.success===true){
          console.log("going to login page")
      alert("Register success");
      navigate("/login");
     
    }
  }
   catch(error){
    console.log(error.response?.data || error.message);
}
  }
  return(
         
        
    <form onSubmit={handleSubmit(onsubmit)}className="bg-gray-800">
        <div>
        <h1 className="text-3xl font-bold text-center text-white -700 mb-3 mt-5"> Register page </h1>
      <input type='text' required placeholder="Enter your username" name="username"{...register("name")}
        className="bg-white mx-auto mt-10 flex w-full max-w-md flex-col rounded-xl bg-gray-600 p-8 ">
        </input>
      <p className="mb-1 mt-2 text-red-500">{errors.name?.message}</p>
      <input type='email' required placeholder="Enter your email" name="email"{...register("email")}
        className="bg-white mx-auto mt-10 flex w-full max-w-md flex-col rounded-xl bg-gray-600 p-8 ">
        </input>
      <p className="mb-1 mt-2 text-xs text-red-500">{errors.email?.message}</p>
      <input type='password' required placeholder="Enter your password" name="passowrd"{...register("password")}
        className="bg-white mx-auto mt-10 flex w-full max-w-md flex-col rounded-xl bg-gray-600 p-8 shadow-lg">
        </input>
      <p className="mb-1 mt-2 text-xs text-red-500">{errors.password?.message}</p>
      <><button type="submit" 
        className="mt-5 w-full border rounded-lg my-5 font-bold text-white bg-black-600"
      >submit</button></>
      </div>
      <label type="radio">STUDENT</label>
      <label type="radio">FACULTY</label>
    </form>
    
 )
}
export default Register