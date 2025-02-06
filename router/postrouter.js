let express=require("express");
let {qrCode,signUpData}=require("../controller/post");

let router=express.Router();

router.use(express.urlencoded({extended:true}))

router.post("/generate",qrCode);
router.post("/signUpData",signUpData);

module.exports=router