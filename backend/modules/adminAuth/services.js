const mongoose = require("mongoose");
const adminAuthModel =require( "./models/adminAuth.schema")

const ObjectId = mongoose.Types.ObjectId;


 const adminAuthFindOne = async (data) => {
    try {
        const resp = await adminAuthModel.findOne(data);
        console.log("adminAuthFindOne_response", resp);
        return resp;
    } catch (error) {
        console.log("adminAuthFindOne_error", error);
    }
}


module.exports = {adminAuthFindOne}