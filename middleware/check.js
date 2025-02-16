let jwt=require("jsonwebtoken");
require("dotenv").config();

let valid=(check)=>{
    let data=jwt.verify(check,process.env.SECERTKEY);
    if(data){
        console.log("valid");
    }
    
}

const checkss = (req, res, next) => {
    let store = req.cookies?.check;
    let yo=store??"not valid";
    
    if (store) {
        valid(store)
        res.json({"success":true)}
        res.redirect("/")
    }else{
        console.log("not vaid");
    }
    next();
};

module.exports = checkss;
