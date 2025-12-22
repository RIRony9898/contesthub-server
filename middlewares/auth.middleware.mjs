import dotenv from "dotenv";
import jwt from "jsonwebtoken";
dotenv.config();

const verifyJWT = (req, res, next) => {
  try {
    const Coo_token = req.cookies?.token;
    const user_header = req.headers["authorization"];
    if (!Coo_token || !user_header) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    let user_token;
    try {
      user_token = JSON.parse(user_header);
    } catch (e) {
      user_token = user_header;
    }

    // Verify tokens (synchronous) and let jwt throw on invalid/expired
    const Coo_res = jwt.verify(Coo_token, process.env.JWT_SECRET);
    const User_res = jwt.verify(user_token, process.env.JWT_SECRET);

    if (!Coo_res || !User_res) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (
      Coo_res.email !== User_res.email ||
      Coo_res.username !== User_res.username ||
      Coo_res.uid !== User_res.uid
    ) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // Token is valid and not expired (jwt.verify would have thrown if expired)
    req.user = Coo_res;
    next();
  } catch (err) {
    return res
      .status(401)
      .json({ message: "Unauthorized", reason: err.message });
  }
};

export default verifyJWT;
