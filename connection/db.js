let mysql=require("mysql");

let conn;
try{
    conn=mysql.createConnection({
        user:"root",
        password:"",
        database:"signup"
    })
}catch(error){
    if(error){
        console.log(errpr)
    }
}

conn.connect((err)=>{
    if(err){
        console.log("error");
    }else{
        console.log("database connected");
    }
})

module.exports=conn;