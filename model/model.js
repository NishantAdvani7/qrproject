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
    name: { type: String, required: true }, // Name of the item
    price: { type: Number, required: true }, // Price of the item
});

const subcategorySchema = new mongoose.Schema({
    name: { type: String, required: true }, // Name of the subcategory
    items: [itemSchema], // Array of items in the subcategory
});

const categorySchema = new mongoose.Schema({
    name: { type: String, required: true }, // Name of the category
    subcategories: [subcategorySchema], // Array of subcategories in the category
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
   menu:{
       type:[categorySchema],
       default:[]
   }
})

let model=mongoose.models.hotelInfodata || mongoose.model("hotelInfodata",schema);

module.exports=model;
