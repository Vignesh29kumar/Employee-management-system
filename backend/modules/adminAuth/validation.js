const validateAdminAuth = (req, res, next) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({
      status: false,
      message: "Email and password are required.",
    });
  }

  next();
};

module.exports = { validateAdminAuth };