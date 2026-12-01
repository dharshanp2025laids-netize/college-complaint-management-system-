<<<<<<< HEAD
const mongoose = require("mongoose")

const connectDB = async () => {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("mongoDb connected")
}

=======
const mongoose = require("mongoose")

const connectDB = async () => {
    await mongoose.connect(process.env.MONGODB);
    console.log("mongoDb connected")
}

>>>>>>> e6dafb9f88d4979efe8624d86e3c7119fd23e4d8
module.exports = connectDB;