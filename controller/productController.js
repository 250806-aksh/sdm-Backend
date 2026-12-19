import student from "../models/student.js"
import products from "../models/products.js"
export const addProduct =async(req,res)=>{
    try {
        const{pname,pprice,pimage}= req.body;
        const newProducts=await products.create({
            pname: pname,
            pprice: pprice,
            pimage:pimage
        })
        res.json({
            message:"data added",
            success:true
        })
    } catch (error) {
        console.log(error)
         res.json({
            message:"failed to add data",
            success:false
    })
    }
}
export const getproducts = async (req, res)=>{
    try{
const prod =await products.find()
res.json({
message:"data retrived",
success: true,
data:prod
})
    }catch(error){
        console.log(error)
res.json({
message:"failed to retrive",
success: false,
data:products
})
    }
}
//single data usind Id
export const getSingleItem = async (req, res)=>{
    try{
const prodId =req.params.id;
const prodData =await products.findById(prodId)
res.json({
message:"i got data",
success: true,
data:prodData
})
    }catch(error){
        console.log(error)
res.json({
message:"failed to get data",
success: false
})
    }
}
export const deleteProducts = async (req, res)=>{
    try{
const prodId =req.params.id;
const delData =await products.findByIdAndDelete(prodId)
res.json({
message:"data deleted",
success: true
})
    }catch(error){
        console.log(error)
res.json({
message:"failed to delete ",
success: false
})
    }
}

export const updateProducts=async(req, res)=>{

    try{
        const prodId= req.params.prid;
        const {pname,pprice,pimage} =req.body;
        const upData= await products.findByIdAndUpdate(
            prodId,{
            pname: pname,
            pprice: pprice,
            pimage:pimage
            },{new:true}

        )
        res.json({
message:"updated data",
success:true,
data:upData
        })
    } catch(error){
        console.log(error)
        res.json({
        message:"failed to update data",
success:false

        })
    }
}
