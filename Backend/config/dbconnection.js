import mongoose from "mongoose";

const dbconnect = () => {mongoose.connect("mongodb://127.0.0.1:27017");
    console.log("Sucessfull")
}

export default dbconnect