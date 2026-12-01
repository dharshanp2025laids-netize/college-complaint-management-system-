<<<<<<< HEAD

const express =require("express")
const router=express.Router();
const {registerUser, loginUser, getUsers}=require("../controller/usercontroller")

router.post("/register",registerUser)
router.post("/login",loginUser)
router.get("/getusers", getUsers);
=======

const express =require("express")
const router=express.Router();
const {registerUser,loginUser}=require("../controller/usercontroller")

router.post("/register",registerUser)
router.post("/login",loginUser)
>>>>>>> e6dafb9f88d4979efe8624d86e3c7119fd23e4d8
module.exports=router; 