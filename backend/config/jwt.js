const jwt = require('jsonwebtoken')
const config = require("../config/config")
 const generateToken = async (data) => {
    console.log("jsonwebt", data)
    try {
        var jwtData = await jwt.sign(data, config.SECRET_KEY)
        return jwtData;
    } catch (e) {
        console.log("error", e)
        return false;
    }
};

module.exports = {generateToken}