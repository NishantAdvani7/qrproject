let qr=require("qrcode");
let nodemailer=require("nodemailer");
let {randomInt} = require("crypto");
// let conn=require("../connection/db");
let jwt=require("jsonwebtoken");
let model=require("../model/model.js");
require("dotenv").config();



let otp=randomInt(10000,100000).toString();

let transport=nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:"tablelink450@gmail.com",
        pass:"rvem qxaj zoel pfet"
    }
})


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



let name,userEmail,userPassword;
let check=false;
let data=async (req,res)=>{
    let {username,email,password}=req.body;
    try{

        
        name=atob(username);
        userEmail=atob(email);
        userPassword=atob(password);


        let data=new model({
            hotel:name,
            email:userEmail,
            password:userPassword
        })

        check=true;
        await data.save();
        
        
        

    }catch(error){ 
        if(error){
            console.log(error)
        }
        
    }

    if(check){
        let store=jwt.sign({name,userEmail},"hello")
        res.json({"check":store,"success":true});
    }

    
    
    
}

let sendData=async (req,res)=>{
    try{
        let {email,password,hotel}=req.body;


        let data=await model.findOne({hotel,email,password});
        if(data){
            res.json({"conform":true,"employees":data.employees})
        }

        
    }catch(err){
        console.log("some error is comes");
    }
   
}

let empDetails = async (req, res) => {
    try {
        let { data, extraInput } = req.body;

        
        let hotelExists = await model.findOne({ hotel: extraInput });

        if (!hotelExists) {
            console.error("Error: Hotel not found!", extraInput);
            return res.status(404).json({ error: "Hotel not found" });
        }


        if (!hotelExists.employees || !Array.isArray(hotelExists.employees)) {
            await model.updateOne(
                { hotel: extraInput },
                { $set: { employees: [] } } 
            );
        }

        
        let updatePromises = data.map(async (n) => {
            return model.updateOne(
                { hotel: extraInput },
                { 
                    $push: { employees: { empname: n.name, empemail: n.email, emppassword: n.password } } 
                }
            );
        });


        res.json({ message: true });
    } catch (err) {
        console.error("Error:", err);
        res.status(500).json({ error: "Internal Server Error" });
    }
};


let updatedata=async(req,res)=>{
    try{
        let {name,email,pass,Email1}=req.body;
        let update=await model.updateOne(
            { "employees.empemail":Email1  },
            { 
                $set:{"employees.$.empname":name,"employees.$.empemail":email,"employees.$.emppassword":pass}
            }
        );
        res.json({updated:true})
    }catch(err){
        console.log("some error comes")
    }
}

let loginUser=async(req,res)=>{
    try{
        let {email,pass}=req.body;
    
        let check=await model.find({email,password:pass});
        
        if(check.length>0){
            let {hotel}=check;
            let store=jwt.sign({email,hotel},"hello7");
            res.json({conform:true,checked:store,change:"/"});
        }
    }catch(err){
        console.log("cannot set header");
    }
    
    
}

let emailDelete=async(req,res)=>{
    try{
        let {emailDelete}=req.body;
        let finding=await model.findOne({"employees.empemail":emailDelete},{"employees.$":1})
        let deleted=await model.updateOne(
            {"employees._id":finding.employees[0]._id},
            {$pull:{employees:{_id:finding.employees[0]._id}}}
        )
        res.json({delete:true});
    }catch(err){
        console.log(err)
    }
}

let checkEmail=async(req,res)=>{
    try{
        let {email}=req.body;
        let data=await model.find({email});

        if(data.length>0){
            transport.sendMail({
                from:"tablelink450@gmail.com",
                to:email,
                text:`Your One-Time Password (OTP) is:\n 🔢 ${otp}`
            })

            res.json({checked:true,"yo":btoa(otp),email:btoa(email),change:"/otpNewPass"})
            
        }
    }catch(err){
        console.log(err)
    }
    
}

let checkingOtp=(req,res)=>{
    try{
         let {otp,yo}=req.body;
         
        if(otp==atob(yo)){
            res.json({conform:true,change:"/setNewPass"})
        }
    }catch(err){
        console.log(err)
    }
   
}

let changePass=async(req,res)=>{
    try{
         let {pass,modify}=req.body;
         
         let changePassword=await model.updateOne(
            {
                email:atob(modify)
            },
            {
                $set:{password:pass}
            }
         )
         res.json({conform:true,change:"/login"})
    }catch(err){
        console.log(err)
    }
   
}

const conform = (req, res) => {

    if (req.cookies?.check) {
        return res.json({ conform: true });
    } 
};

let check5=async(req,res)=>{

    try{
        let {email,hotel}=req.body;


        let data=await model.findOne({hotel:atob(hotel),email:atob(email)});
        if(data){
            res.json({"conform":true,"employees":data.employees})
        }

        
    }catch(err){
        console.log("some error come");
    }

}

let generate=(req,res)=>{
    const store = [];
    const promises = [];

try {
    let { comapny, qrnum } = req.body;

    for (let i = 1; i <= parseInt(qrnum); i++) {
        let url = `https://qr.com/${comapny}/${i}`;


        let qrPromise = new Promise((resolve, reject) => {
            qr.toDataURL(url, (err, result) => {
                if (err) {
                    console.log("QR Code not generated");
                    reject(err);
                } else {
                    store.push({ qrcode: result });
                    resolve();
                }
            });
        });

        promises.push(qrPromise);
    }


    Promise.all(promises)
        .then(() => {
            res.json({store,change:true})
        })
        .catch((err) => console.log("Error generating QR codes", err));

} catch (error) {
    console.log("Error:", error);
}
}

let empDataInfo=async(req,res)=>{
    try{

        let {id}=req.body;
        
        let empData=await model.findOne({"employees._id":id}, { "employees.$": 1 })


        res.json({"empInfo":empData.employees});

    }catch(err){
        console.log("data nor send")
    }
}

let submit_data=async (req, res) => {
    console.log("📩 Received Data:", req.body);

    const { hotelName, items } = req.body;

    if (!hotelName || !Array.isArray(items) || items.length === 0) {
        console.error("❌ Invalid Data:", req.body);
        return res.status(400).json({ error: "Invalid input. Please provide a hotel name and valid items." });
    }

    try {
        let hotel = await Hotel.findOne({ hotel: hotelName });

        if (!hotel) {
            hotel = new Hotel({ hotel: hotelName, menu: [] });
        }

        for (let item of items) {
            const { category, subcategory, itemName, price } = item;

            if (!category || !subcategory || !itemName || isNaN(price)) {
                console.error("❌ Skipping invalid item:", item);
                continue;
            }

            // Remove existing item before inserting (to avoid duplicates)
            await Hotel.updateOne(
                { hotel: hotelName },
                { $pull: { "menu.$[].subcategories.$[].items": { name: itemName } } }
            );

            // Check if category exists
            let categoryExists = await Hotel.findOne({
                hotel: hotelName,
                "menu.name": category,
            });

            if (!categoryExists) {
                // If category doesn't exist, add it
                await Hotel.updateOne(
                    { hotel: hotelName },
                    {
                        $push: {
                            menu: {
                                name: category,
                                subcategories: [{ name: subcategory, items: [{ name: itemName, price: parseFloat(price) }] }]
                            }
                        }
                    }
                );
            } else {
                // Category exists, check if subcategory exists
                let subcategoryExists = await Hotel.findOne({
                    hotel: hotelName,
                    "menu.name": category,
                    "menu.subcategories.name": subcategory
                });

                if (!subcategoryExists) {
                    // If subcategory doesn't exist, add it
                    await Hotel.updateOne(
                        { hotel: hotelName, "menu.name": category },
                        {
                            $push: {
                                "menu.$.subcategories": {
                                    name: subcategory,
                                    items: [{ name: itemName, price: parseFloat(price) }]
                                }
                            }
                        }
                    );
                } else {
                    // Subcategory exists, add item into subcategory
                    await Hotel.updateOne(
                        { hotel: hotelName, "menu.name": category, "menu.subcategories.name": subcategory },
                        {
                            $push: {
                                "menu.$[].subcategories.$[].items": { name: itemName, price: parseFloat(price) }
                            }
                        }
                    );
                }
            }
        }

        console.log("✅ Data inserted successfully for hotel:", hotelName);
        res.json({ message: "✅ Data inserted successfully", hotel });

    } catch (error) {
        console.error("❌ Database error:", error);
        res.status(500).json({ error: "❌ Database error" });
    }
};

module.exports={signUpData,data,sendData,empDetails,updatedata,loginUser,emailDelete,checkEmail,checkingOtp,changePass,conform,check5,generate,empDataInfo,submit_data}
