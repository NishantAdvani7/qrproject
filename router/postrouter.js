let express=require("express");
let {qrCode,signUpData,data}=require("../controller/post");
let cookie=require("cookie-parser");
let cors=require("cors");

let router=express.Router();

router.use(express.urlencoded({extended:true}))
router.use(cookie());
router.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}));

router.post("/generate",qrCode);
router.post("/signUpData",signUpData);
router.post("/data",data);

module.exports=router