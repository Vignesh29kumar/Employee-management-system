const mongoose = require("mongoose");
const { sendResponse, catchErrorResponse, bcryptCompare } = require("../../common");
const {  adminAuthFindOne } = require("./services");
const { generateToken } = require("../../config/jwt");
const ObjectId = mongoose.Types.ObjectId;

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
console.log("login_request", req.body);
    const auth = await adminAuthFindOne({email});

    if (!auth) {
      return sendResponse(
        { req, res },
        200,
        {
          status: false,
          message: "Invalid email or password.",
        }
      );
    }
    const hashedPassword = await bcryptCompare(auth?.password, password);

    const token = await generateToken({_id:auth._id, email:auth.email});

    return sendResponse(
      { req, res },
      200,
      {
        status: true,
        message: "Login successful.",
        token,
        data: auth
      }
    );

  } catch (error) {
    console.log("Login Error:", error);
    return catchErrorResponse({ req, res }, error);
  }
};

module.exports = { login };