const { model, Schema } =require('mongoose');

const employeeSchema = new Schema({
    employeeName: { type: String, default: "" },
    email: { type: String, default: "" },
    department: { type: String, default: "" },
    designation: { type: String, default: "" },
    status: { type: String, default: "active" },  //active, deactive, Onleave
    joiningDate: { type: Date, default: new Date() },
}, { timestamps: true })

employeeSchema.index(
    { email: 1,employeeName: 1, }
);

module.exports = model("employee", employeeSchema, "employee")