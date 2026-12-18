import jwt from "jsonwebtoken";

export function authenticate(req, res, next) {
  const token = req.cookies.accessToken;

  if (!token) {
    return res.status(401).json({
      message: "Authentication required",
    });
  }

  try {
    req.user = jwt.verify(
      token,
      process.env.JWT_ACCESS_SECRET,
    );

    next();
  } catch {
    return res.status(401).json({
      message: "Access token expired or invalid",
    });
  }
}