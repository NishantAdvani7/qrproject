let qr=require("qrcode");
let nodemailer=require("nodemailer");
let {randomInt} = require("crypto");
let conn=require("../connection/db");
let jwt=require("jsonwebtoken");
require("dotenv").config();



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
            res.redirect(`/otpVerification`);
   
    }catch(err){
        console.log(err);
    }
}


let store;
let name,userEmail,userPassword;
let check=false;

let data=async (req,res)=>{
    let {username,email,password}=req.body;
    try{

        
        name=atob(username);
        userEmail=atob(email);
        userPassword=atob(password);
        let send=await conn.query("insert into userinfo SET ?",{username:name,email:userEmail,password:userPassword},(err)=>{
            if(err){
                console.log(err);
            }
           
        })

        check=true;

    }catch(error){ 
        if(error.errno == 1062){
            console.log("some server error come ")
        }
        
    }

     if(check){
        store=jwt.sign({username,email},process.env.SECERTKEY)
        res.json({"check":store,"success":true});
    }
    
}

let sendData=(req,res)=>{
    try{
        let {email,password}=req.body;
        conn.query(`select * from userinfo where email=? and password=?`,[email,password],(err,result)=>{
            if(err) console.log(err);
            if(result.length>0){
                res.json({"conform":true})
            }else{
                console.log("not found")
            }
        })
    }catch(err){
        console.log("some error is comes");
    }
   
}

module.exports={qrCode,signUpData,data,sendData}
