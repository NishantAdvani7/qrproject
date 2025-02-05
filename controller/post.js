let qr=require("qrcode");

let qrCode=(req,res)=>{
    let {company}=req.body;
    // let send=`https://mcardproject.vercel.app/${company}`
    qr.toDataURL(company,(err,result)=>{
        if(err) console.log("error");
        res.render("qrShow",{result})

    })
}

module.exports={qrCode}