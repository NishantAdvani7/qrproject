let express=require("express");
let {home,feedback,login}=require("../controller/index1");

let router=express.Router();

router.get("/",home);
router.get("/feedback",feedback)
router.get("/login",login)

module.exports=router