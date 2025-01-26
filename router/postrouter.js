let express=require("express");
let {qrCode}=require("../controller/post");

let router=express.Router();

router.use(express.urlencoded({extended:true}))

router.post("/generate",qrCode);

module.exports=router