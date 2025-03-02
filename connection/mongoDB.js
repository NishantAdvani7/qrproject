let mongoose=require("mongoose");
require("dotenv").config();

async function call(){
    await mongoose.connect(process.env.MONGODB)
    .then((con)=>{
        console.log("mongo connected")
    }).catch((err)=>{
        console.log("database not connected")
    })
}



module.exports=call;