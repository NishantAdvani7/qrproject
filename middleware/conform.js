const jwt = require("jsonwebtoken");
require("dotenv").config();


let valid = (check) => {
    try {
        let data = jwt.verify(check, "hello");
        return data ? true : false; 
    } catch (err) {
        console.log("JWT Error:", err);
        return false; 
    }
};

const conform = (req, res, next) => {
    let store = req.cookies?.check;

    if (store && valid(store)) {
        return res.json({ "conform": true });
    } 
};

module.exports=conform;