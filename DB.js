import mongoose from "mongoose";

const mongoURL = "mongodb://localhost:27017/student"

export const connectDb = async()=>{
try{
const mongoCon =await mongoose.connect(mongoURL)
console.log("laaaaaaaaaaaaaaaa")
}catch(error) {

console.log(error)
}
}
