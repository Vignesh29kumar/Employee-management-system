const mongoose = require("mongoose");
const { sendResponse, catchErrorResponse, paginationQuery, isEmpty } = require("../../common");
const { employeeFindOneAndUpdate, employeeFind, employeeCountDocs, employeeSave, employeeFindOne, employeeFindOneAndDelete } = require("./services");
const ObjectId = mongoose.Types.ObjectId;

const employeeAdd = async (req, res) => {
    try {
        const { employeeName, email, department, designation, joiningDate, status } = req.body;
        const payload = { employeeName, email, department, designation, joiningDate: new Date(joiningDate), status }
        const resp = await employeeSave(payload);
        if (!resp) {
            return sendResponse({ req, res }, 200, { status: false, message: "Employee data not added!." });

        }
        return sendResponse({ req, res }, 200, { status: true, message: "Employee data added successfully!.", data: resp });

    } catch (error) {
        console.log("employee add error", error.message);
        return catchErrorResponse({ req, res }, error)

    }
}

const employeeEdit = async (req, res) => {
    try {
        console.log("employeeEdit_request", req.body);
        const { _id, employeeName, email, department, designation, joiningDate, status } = req.body;
        const emailExists = await employeeFindOne({
            email,
            _id: { $ne: new ObjectId(_id) },
        });

        if (emailExists) {
            return sendResponse(
                { req, res },
                200,
                {
                    status: false,
                    message: "Email already exists!",
                }
            );
        }
        const existsEmployee = await employeeFindOne({ _id: new ObjectId(_id), })
        if (!existsEmployee) {
            return sendResponse(
                { req, res },
                200,
                {
                    status: false,
                    message: "Employee is not exists!",
                }
            );
        }

        const payload = {
            employeeName: employeeName ? employeeName : existsEmployee?.employeeName,
            email: email ? email : existsEmployee?.email,
            department: department ? department : existsEmployee?.department,
            designation: designation ? designation : existsEmployee?.designation,
            joiningDate: !isEmpty(req.body.joiningDate) ? req.body.joiningDate : existsEmployee?.joiningDate,
            status,
        };
        const resp = await employeeFindOneAndUpdate({ _id: new ObjectId(_id) }, { $set: payload }, { new: true });

        if (!resp) {
            return sendResponse(
                { req, res },
                200,
                {
                    status: false,
                    message: "Employee data not updated!",
                }
            );
        }

        return sendResponse(
            { req, res },
            200,
            {
                status: true,
                message: "Employee data updated successfully!",
                data: resp,
            }
        );

    } catch (error) {
        console.log("Employee Edit Error:", error.message);
        return catchErrorResponse({ req, res }, error);
    }
};

const employeeDelete = async (req, res) => {
    try {
        const resp = await employeeFindOneAndDelete({ _id: new ObjectId(req.body._id) }, { new: true });

        if (!resp) {
            return sendResponse(
                { req, res },
                200,
                {
                    status: false,
                    message: "Employee not found!",
                }
            );
        }

        return sendResponse(
            { req, res },
            200,
            {
                status: true,
                message: "Employee deleted successfully!",
            }
        );
    } catch (error) {
        console.log("Employee Delete Error:", error.message);
        return catchErrorResponse({ req, res }, error);
    }
};

const getEmployees = async (req, res) => {
    try {
        let { search = "", email = "", status = "", department = "" } = req?.query;
        let pagination = paginationQuery(req.query);
        console.log("getEmployees_request", req.query, pagination);
        const filter = {};
        if (department == "all") {
            filter = {}
        }
        if (status == "all") {
            filter = {}
        }
        // if (employeeName && !isEmpty(employeeName)) {
        //     filter.employeeName = { $regex: employeeName, $options: "i" };
        // }

        // if (email && !isEmpty(email)) {
        //     filter.email = { $regex: email, $options: "i" };
        // }
        if (search && !isEmpty(search)) {
            filter.$or = [
                { employeeName: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
            ];
        }
        if (status) {
            filter.status = status;
        }
        if (department) {
            filter.department = department;
        }
        let resp = await employeeFind(filter, {}, Number(pagination?.skip), Number(pagination?.limit));
        if (resp?.length <= 0) {
            return sendResponse({ req, res }, 200, { status: false, message: "No employees available." });
        }
        const countData = await employeeCountDocs(filter);
        return sendResponse({ req, res }, 200, { status: true, message: "Employees retrieved", data: resp, counts: countData || 0 });
    }
    catch (error) {
        console.log('getEmployess_error', error);
        return catchErrorResponse({ req, res }, error);
    }
}


module.exports = { employeeAdd, employeeEdit, employeeDelete, getEmployees }