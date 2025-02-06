let qr=require("qrcode");
let nodemailer=require("nodemailer");
let {randomInt} = require("crypto");

let otp=randomInt(10000,100000).toString();

let transport=nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:"tablelink450@gmail.com",
        pass:"rvem qxaj zoel pfet"
    }
})

let qrCode=(req,res)=>{
    let {company}=req.body;
    // let send=`https://mcardproject.vercel.app/${company}`
    qr.toDataURL(company,(err,result)=>{
        if(err) console.log("error");
        res.render("qrShow",{result})

    })
}

let signUpData=(req,res)=>{
    try{
        let {username,email,password}=req.body;
    transport.sendMail({
        from:"tablelink450@gmail.com",
        to:email,
        subject:"✅ Verify Your Account",
        text:`Hello ${username},\n Your One-Time Password (OTP) is:\n 🔢 ${otp} \n Please do not share this code with anyone.\n If you did not request this code, please ignore this email or contact our support team immediately`
    })
    res.render("otp",{otp,username,password,email});
    res.redirect("/otpVerification");
    }catch(err){
        console.log(err);
    }
}

module.exports={qrCode,signUpData}