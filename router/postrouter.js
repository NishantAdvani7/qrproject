let express=require("express");
let {qrCode,signUpData,data,sendData,empDetails,updatedata,loginUser}=require("../controller/post");
let cookie=require("cookie-parser");
let cors=require("cors");

let router=express.Router();

router.use(express.urlencoded({extended:true}))
router.use(cookie());
router.use(cors());

router.post("/generate",qrCode);
router.post("/signUpData",signUpData);
router.post("/data",data);
router.post("/sendData",sendData);
router.post("/empDetails",empDetails)
router.post("/updatedata",updatedata)
router.post("/loginUser",loginUser);

module.exports=router
