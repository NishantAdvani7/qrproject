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

const itemSchema = new mongoose.Schema({
    itemName: { type: String, required: true },
    price: { type: Number, required: true }
});

const subcategorySchema = new mongoose.Schema({
    subcategoryName: { type: String, required: true },
    items: [itemSchema]
});

const categorySchema = new mongoose.Schema({
    categoryName: { type: String, required: true },
    subcategories: [subcategorySchema]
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
     temp:{
        type:String,
        default:""
    },
    employees: {
        type: [EmployeeSchema], 
        default: []  
    },
   categories: [categorySchema]
})

let model=mongoose.models.hotelsInfodatasUseres || mongoose.model("hotelsInfodatasUseres",schema);

module.exports=model;
