const { model, Schema } =require('mongoose');

const adminAuthSchema = new Schema({
    email: { type: String, default: "", unique:true },
    password: { type: String, default: "" }
}, { timestamps: true })

module.exports = model("adminAuth", adminAuthSchema, "adminAuth")