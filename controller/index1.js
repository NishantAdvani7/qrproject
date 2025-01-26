let home=(_,res)=>{
    res.render("index");
}

let feedback=(_,res)=>{
    res.render("feedback")
}

let login=(_,res)=>{
    res.render("login")
}

module.exports={home,feedback,login}