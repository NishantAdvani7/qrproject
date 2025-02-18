let express=require("express");
let {home,feedback,login,qrcode,signUp,aboutUs,otpVerification,admin}=require("../controller/get");
let check=require("../middleware/check.js");


let router=express.Router();

router.use(express.urlencoded({extended:true}))

router.get("/",home);
router.get("/feedback",feedback)
router.get("/login",check,login)
router.get("/signUp",check,signUp)
router.get("/qrcode",qrcode)
router.get("/aboutUs",aboutUs);
router.get("/otpVerification",otpVerification)
router.get("/admin",admin)

module.exports=router
