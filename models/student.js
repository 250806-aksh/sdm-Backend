import mongoose from "mongoose";

const studentScheme = new mongoose.Schema({
pname : {type: String},
pphone:{type:Number},
pemail:{type:String},
ppassword:{type:String}
})

export default mongoose.model("student",studentScheme)