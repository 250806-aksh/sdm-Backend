import express from "express"
import { addProduct, getproducts, getSingleItem,deleteProducts,updateProducts } from "../controller/productController.js"
const router =express.Router()

router.post("/add",addProduct)
router.get("/ret",getproducts)
router.get("/single/:id",getSingleItem)
router.delete("/delete/:pid",deleteProducts)
router.put("/update/:prid",updateProducts)

export default router