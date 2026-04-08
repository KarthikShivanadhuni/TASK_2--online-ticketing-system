// This middleware checks if the request has the correct admin key
// We keep it simple by reading the key from the request header
module.exports = (req, res, next) => {
  const adminKey = req.header("x-admin-key");

  if (!adminKey || adminKey !== process.env.ADMIN_KEY) {
    return res.status(403).json({ message: "Access denied. Admin only." });
  }

  next();
};
