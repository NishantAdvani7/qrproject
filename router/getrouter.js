let express=require("express");
let {home,feedback,login,qrcode,signUp,aboutUs,otpVerification}=require("../controller/get");

let router=express.Router();

router.use(express.urlencoded({extended:true}))

router.get("/",home);
router.get("/feedback",feedback)
router.get("/login",login)
router.get("/signUp",signUp)
router.get("/qrcode",qrcode)
router.get("/aboutUs",aboutUs);
router.get("/otpVerification",otpVerification)

module.exports=router