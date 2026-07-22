const router = require("express").Router();
const {employeeAdd, employeeEdit, employeeDelete, getEmployees} = require("./controller");
const {validateEmployeeAdd} = require("./validation");

router.post('/employeeAdd', validateEmployeeAdd, employeeAdd);
router.post('/employeeEdit', validateEmployeeAdd, employeeEdit);
router.post('/employeeDelete', employeeDelete);
router.get('/getEmployees', getEmployees);

module.exports ={router}