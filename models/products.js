import mongoose from "mongoose";

const productScheme = new mongoose.Schema({
pimage: {type: String},
pprice:{type:Number},
pname:{type:String}

})

export default mongoose.model("product",productScheme)