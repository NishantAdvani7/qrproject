let express=require("express");
let {home,feedback,login,signUp,qrcode}=require("../controller/get");

let router=express.Router();

router.use(express.urlencoded({extended:true}))

router.get("/",home);
router.get("/feedback",feedback)
router.get("/login",login)
router.get("/signUp",signUp)
router.get("/qrcode",qrcode)

module.exports=router