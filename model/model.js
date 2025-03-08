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

const ItemSchema = new mongoose.Schema({
    categories: {
        type: String,
    },
    subcategories: {
        type: String,
    },
    itemName: {
        type: String,
    },
    itemPrice: {
        type: Number,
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
    },
    item: {
        type: [ItemSchema],
        default: []
    }
})

let model=mongoose.models.userdatainfo || mongoose.model("userdatainfo",schema);

module.exports=model;
