const mongoose = require('mongoose')
const dotenv = require('dotenv')

dotenv.config();

// connect to DB
const connectDB = async () => {

    try{
       await mongoose.connect(process.env.MONGO_URI)
            .then(() => console.log("Connected to MongoDB"))
    }catch (error) {
        console.log("Oh no , we are not connected to DB")
    }
}

//export the connection
module.exports = connectDB;

