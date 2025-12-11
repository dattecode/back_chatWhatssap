import { jwtUtils } from "../utils/index.js";

const asureAuth = async (req, res, next) => {
  if (!req.headers.authorization) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const token = req.headers.authorization.split(" ")[1];

  const hasExpired = jwtUtils.hashExpiredToken(token);

  if (hasExpired) {
    return res.status(401).json({ message: "Token has expired" });
  }

  const payLoad = jwtUtils.decodedJwt(token);

  req.user = payLoad;

  next();
};

export const authMiddle = { asureAuth };
