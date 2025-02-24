// let mysql=require("mysql");
// require("dotenv").config();

// let conn;
// try{
//     conn=mysql.createConnection({
//         user:process.env.USER,
//         password:process.env.PASSWORD,
//         database:process.env.DATABASE
//     })
// }catch(error){
//     if(error){
//         console.log(error)
//     }
// }

// conn.connect((err)=>{
//     if(err){
//         console.log("error");
//     }else{
//         console.log("database connected");
//     }
// })

// module.exports=conn;