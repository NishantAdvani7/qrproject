let qr=require("qrcode");

let home=(req,res)=>{
    
    res.render("index");
}

let feedback=(_,res)=>{
    res.render("feedback")
}

let login=(_,res)=>{
    res.render("login")
}

let signUp=(rq,res)=>{
    res.render("signUp")
}

let qrcode=(req,res)=>{
    res.render("qrcode")
}

let aboutUs=(_,res)=>{
    res.render("aboutUs");
}

let otpVerification=(req,res)=>{
    console.log(req.params.id)
    res.render("otp");
}

let admin=(_,res)=>{
    res.render("admin");
}

let inputUser=(_,res)=>{
    res.render("inputUser");
}

let signOut=(req,res)=>{
    if(req.cookies?.check){
        res.clearCookie("check")
        res.redirect("/");
        res.end();
    }else{
        console.log("cookie not delete");
        res.redirect("/");
        res.end();
    }
}

let forgotPass=(_,res)=>{
    res.render("forgotPass");
}

let otpNewPass=(_,res)=>{
    res.render("otpNewPass");
}

let setNewPass=(_,res)=>{
    res.render("setNewPass");
}
module.exports={home,feedback,login,signUp,qrcode,aboutUs,otpVerification,admin,inputUser,signOut,forgotPass,otpNewPass,setNewPass}