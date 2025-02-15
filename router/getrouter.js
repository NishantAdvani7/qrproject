let express=require("express");
let {home,feedback,login,qrcode,signUp,aboutUs,otpVerification}=require("../controller/get");
let check=require("../middleware/check.js");

let router=express.Router();

router.use(express.urlencoded({extended:true}))

router.get("/",check,home);
router.get("/feedback",feedback)
router.get("/login",check,login)
router.get("/signUp",check,signUp)
router.get("/qrcode",qrcode)
router.get("/aboutUs",aboutUs);
router.get("/otpVerification",otpVerification)

module.exports=router
