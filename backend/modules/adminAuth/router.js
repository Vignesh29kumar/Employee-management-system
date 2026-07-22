const router = require("express").Router();
const { validateAdminAuth } = require("./validation");
const { login } = require("./controller");

router.post("/login", validateAdminAuth, login);

module.exports = { router };