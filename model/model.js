let mogoose=require("mongoose");
let call=require("../connection/mongoDB");
const  mongoose  = require("mongoose");

call();

const EmployeeSchema = new mongoose.Schema({
    empname: {
        type: String,
    },
    empemail: {
        type: String,
    },
    emppassword: {
        type: String,
    }
});

let schema=new mongoose.Schema({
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
    employees: {
        type: [EmployeeSchema], 
        default: []  
    }
})

let model=mongoose.models.userData || mongoose.model("userData",schema);

module.exports=model;
