require("dotenv").config();
let express=require("express");
let getrouter=require("./router/getrouter");
let postrouter=require("./router/postrouter");
let conn=require("./connection/db");
let cookie=require("cookie-parser");
let cors=require("cors");


let app=express()
let port = process.env.PORT || 9000;

app.set("view engine","ejs");
app.use(express.static("public"));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(cookie());
app.use(cors())
app.use("/",getrouter)
app.use("/",postrouter)   
app.use((req,res,next)=>{
    res.status(404).render("404")
});


app.listen(port,()=>{
    console.log("server is on");
})
