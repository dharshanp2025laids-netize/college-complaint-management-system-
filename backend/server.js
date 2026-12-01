<<<<<<< HEAD
const express = require("express")
const cors = require("cors")

const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()

const userRoutes = require("./routes/userroutes") 
const app = express()
app.use(cors())
app.use(express.json())

app.use("/api/users", userRoutes);


app.listen(5001,()=>{
    console.log("sever is runnig on port 5001")
=======
const express = require("express")
const cors = require("cors")

const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()

const userRoutes = require("./routes/userRoute") 
const app = express()
app.use(cors())
app.use(express.json())

app.use("/api/users", userRoutes);


app.listen(5001,()=>{
    console.log("sever is runnig on port 5001")
>>>>>>> e6dafb9f88d4979efe8624d86e3c7119fd23e4d8
})