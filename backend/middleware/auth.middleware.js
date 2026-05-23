// Middleware to check the user has an active session
export const protect = (req, res, next) => {
  if (!req.session.userId) {
    return res
      .status(401)
      .json({ message: "Not authorized to access this route" });
  }
  req.userId = req.session.userId;
  next();
};
