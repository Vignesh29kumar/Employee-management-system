const { Router } = require("express");
const  {router:employeeRouter} = require ('../modules/employee/router');
const  {router:AdminRouter} = require ('../modules/adminAuth/router');

const router = Router();
router.use('/employee',employeeRouter)
router.use('/admin',AdminRouter)

module.exports = router;
