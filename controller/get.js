let qr=require("qrcode");
let home=(_,res)=>{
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

let otpVerification=(_,res)=>{
    res.render("otp");
}

module.exports={home,feedback,login,signUp,qrcode,aboutUs,otpVerification}