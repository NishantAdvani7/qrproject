let mogoose=require("mongoose");
let call=require("../connection/mongoDB");
const { default: mongoose } = require("mongoose");



let schema=new mogoose.Schema({
    hotel:{
        type:String,
        required:true,
        unique:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    empolyees:[
        {
            
            empname:{
                type:String,
            },
            empemail:{
                type:String,
                unique:true
            },
            emppassword:{
                type:String,
            }
        }
    ]
})

let model=mongoose.models.userinfo || mogoose.model("userinfo",schema);

module.exports=model;
