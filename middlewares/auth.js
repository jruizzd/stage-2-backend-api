const jwt = require("jsonwebtoken");
const UnauthorizedError = require("../error-classes/UnauthorizedError");

const auth = (req, res, next) => {
  const { authorization } = req.headers;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return next(new UnauthorizedError("Unauthorized"));
  }

  const token = authorization.replace("Bearer ", "");

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    req.user = payload;

    return next();
  } catch {
    return next(new UnauthorizedError("Unauthorized"));
  }
};

module.exports = auth;
