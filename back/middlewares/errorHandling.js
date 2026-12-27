const errorHandling = (err, _req, res, _next) => {
  // MongoDB: this email is already in the database (unique: true)
  if (err.code === 11000)
    return res.status(409).json({ message: "Email already exists!" });

  // Mongoose: required, min, minlength...
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((error) => error.message);
    return res.status(400).json({ message: messages.join(", ") });
  }

  // Mongoose: wrong id, for example /goals/123
  if (err.name === "CastError")
    return res.status(400).json({ message: "Invalid id!" });

  // JWT: fake or broken token
  if (err.name === "JsonWebTokenError")
    return res
      .status(401)
      .json({ message: "Invalid token, please log in again!" });

  // JWT: old token
  if (err.name === "TokenExpiredError")
    return res
      .status(401)
      .json({ message: "Token expired, please log in again!" });

  // req.body is not valid JSON
  if (err.type === "entity.parse.failed")
    return res.status(400).json({ message: "Invalid JSON!" });

  // everything else: show the real error only in the terminal
  console.error(err);
  res.status(500).json({ message: "Something went wrong!" });
};

export default errorHandling;
