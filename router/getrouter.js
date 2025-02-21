let express=require("express");
let {home,feedback,login,qrcode,signUp,aboutUs,otpVerification,admin,inputUser,addItem}=require("../controller/get");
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
router.get("/admin",admin)//check
router.get("/inputUser",check,inputUser)
router.get("/addItem",addItem)

module.exports=router
