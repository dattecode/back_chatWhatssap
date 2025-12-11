import jwt from "jsonwebtoken";
const {  verify, sign } = jwt;
import { JWT_SECRET_KEY } from "../constans.js";


const createAccessToken = (user) => {
  const expToken = new Date();
  expToken.setHours(expToken.getHours() + 24);

  const payLoad = {
    token_type: "access_token",
    user_id: user._id,
    iat: Date.now(),
    exp: expToken.getTime(),
  };

  return sign(payLoad, JWT_SECRET_KEY);
};

const createRefreshToken = (user) => {
  const expToken = new Date();
  expToken.setMonth(expToken.getMonth() + 1);

  const payLoad = {
    token_type: "refresh_token",
    user_id: user._id,
    iat: Date.now(),
    exp: expToken.getTime(),
  };

  return sign(payLoad, JWT_SECRET_KEY);
};

const hashExpiredToken = (token) => {
  const { exp } = decodedJwt(token);

  const currentDate = new Date().getTime();

  if (currentDate >= exp) {
    return true;
  }

  return false;
};

const decodedJwt = (token) => verify(token, JWT_SECRET_KEY, true);

export const jwtUtils = {
  createAccessToken,
  createRefreshToken,
  hashExpiredToken,
  decodedJwt,
};
