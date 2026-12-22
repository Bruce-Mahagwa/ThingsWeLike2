const mongoose = require("mongoose");

module.exports = async function ensureDatabase(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 8000 });
    }
  } catch (error) {
    console.error("MongoDB connection failed", {
      name: error.name, code: error.code,
      authentication: /bad auth|authentication failed/i.test(error.message)
    });
    return res.status(503).json({ error: "Database unavailable. Please try again later." });
  }
  next();
};
