let express=require("express");
let {home,feedback,login,qrcode,signUp,aboutUs,otpVerification,admin,inputUser,signOut,forgotPass,otpNewPass,setNewPass}=require("../controller/get");
let check=require("../middleware/check.js");



let router=express.Router();

router.use(express.urlencoded({extended:true}))

router.get("/",home);
router.get("/feedback",check,feedback)
router.get("/login",login)
router.get("/signUp",signUp)
router.get("/qrcode",qrcode)
router.get("/aboutUs",check,aboutUs);
router.get("/otpVerification",otpVerification)
router.get("/admin",check,admin)
router.get("/inputUser",check,inputUser)
router.get("/signOut",signOut)
router.get("/forgotPass",forgotPass)
router.get("/otpNewPass",otpNewPass)
router.get("/setNewPass",setNewPass)

module.exports=router