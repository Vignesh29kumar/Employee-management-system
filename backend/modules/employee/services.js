const mongoose = require("mongoose");
const employeeModel =require( "./models/employee.schema")

const ObjectId = mongoose.Types.ObjectId;


 const employeeSave = async (data) => {
    try {
        const resp = await employeeModel.create(data);
        return resp;
    } catch (error) {
        console.log("employeeSave_error", error);
    }
}

 const employeeFind = async (data, selData = {}, skip = 0, limit = 5, sort = { _id: -1 }) => {
    try {
        const resp = await employeeModel.find(data, selData)?.skip(skip)?.limit(limit)?.sort(sort)?.lean();
        return resp;
    } catch (error) {
        console.log("employeeFind_error", error);
    }
}

 const employeeFindOne = async (data) => {
    try {
        const resp = await employeeModel.findOne(data);
        return resp;
    } catch (error) {
        console.log("employeeFindOne_error", error);
    }
}

 const employeeFindOneAndUpdate = async (find, update, options = {}) => {
    try {
        const resp = await employeeModel.findOneAndUpdate(find, update, options);
        return resp;
    } catch (error) {
        console.log("employeeFindOneAndUpdate_error", error);
    }
};

 const employeeFindOneAndDelete = async (find, options = {}) => {
    try {
        const resp = await employeeModel.findOneAndDelete(find, options);
        return resp;
    } catch (error) {
        console.log("employeeFindOneAndDelete_error", error);
    }
};

 const employeeCountDocs = async () => {
    try {
        const resp = await employeeModel.countDocuments();
        return resp;
    } catch (error) {
        console.log("employeeCountDocs_error", error);
        return error;
    }
};

module.exports = {employeeSave,employeeFind,employeeFindOne,employeeFindOneAndUpdate,employeeFindOneAndDelete,employeeCountDocs}