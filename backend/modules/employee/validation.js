const validateEmployeeAdd = (req, res, next) => {
  const { employeeName, email, department, designation, joiningDate, status } = req.body || {};

  if (!employeeName || !email || !department || !designation || !joiningDate || !status) {
    return res.status(400).json({
      status: false,
      message: "All fields are required.",
    });
  }

  next();
};

module.exports = {validateEmployeeAdd};