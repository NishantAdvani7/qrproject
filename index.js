let express=require("express");
let router=require("./router/index1");

let app=express()

app.set("view engine","ejs");
app.use(express.static("public"));
app.use("/",router)

app.listen(9000,()=>{
    console.log("server is on");
})