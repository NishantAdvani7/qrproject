let express=require("express");
let getrouter=require("./router/getrouter");
let postrouter=require("./router/postrouter");

let app=express()

app.set("view engine","ejs");
app.use(express.static("public"));
app.use("/",getrouter)
app.use("/",postrouter)

app.listen(9000,()=>{
    console.log("server is on");
})