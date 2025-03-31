let express=require("express");
let {signUpData,data,sendData,empDetails,updatedata,loginUser,emailDelete,checkEmail,checkingOtp,changePass,conform,check5,generate,empDataInfo,submit_data,genratePass,deletes}=require("../controller/post");
let cookieParser=require("cookie-parser");
let cors=require("cors");

let router=express.Router();

router.use(express.urlencoded({extended:true}))
router.use(cookieParser());
router.use(cors());

router.post("/signUpData",signUpData);
router.post("/data",data);
router.post("/sendData",sendData);
router.post("/empDetails",empDetails)
router.post("/updatedata",updatedata)
router.post("/loginUser",loginUser);
router.post("/deleteEmp",emailDelete)
router.post("/checkEmail",checkEmail)
router.post("/checkingOtp",checkingOtp)
router.post("/changePass",changePass)
router.post("/conform",conform)
router.post("/check5",check5)
router.post("/generate",generate)
router.post("/empDataInfo",empDataInfo)
router.post("/submit_data",submit_data)
router.post("/genratePass",genratePass)
router.post("/deletes",deletes)

module.exports=router
