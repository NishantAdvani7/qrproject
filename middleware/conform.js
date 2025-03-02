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

const conform = (req, res) => {

    if (req.cookies?.check) {
        return res.json({ conform: true });
    } 
};

module.exports=conform;