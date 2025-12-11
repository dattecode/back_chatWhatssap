import { User } from "../models/index.js";
import { bcryptUtils } from "../utils/index.js";
import { UserService } from "../services/index.js";
import { jwtUtils } from "../utils/index.js";

const register = async (req, res) => {
  const { email, password } = req.body;

  const emailData = email.toLowerCase();

  const emailVerific = await UserService.findUserByEmail(emailData);

  if (emailVerific) {
    return res.status(400).json({ message: "Email already exists" });
  }

  const user = new User({
    email: emailData,
  });

  user.password = bcryptUtils.hashPassword(password);

  user
    .save()
    .then((user) => {
      res.status(201).json(user);
    })
    .catch((error) => {
      res.status(500).json({ error: error.message });
    });
};

const login = async (req, res) => {
  const { email, password } = req.body;

  const emailLowerCase = email.toLowerCase();

  const userData = await UserService.findUserByEmail(emailLowerCase);

  if (!userData) {
    return res.status(404).json({ message: "User not found" });
  }

  if (!bcryptUtils.comparePassword(password, userData.password)) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.status(200).json({
    accessToken: jwtUtils.createAccessToken(userData),
    refresh: jwtUtils.createRefreshToken(userData),
  });
};

const refreshAccessToken = async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.status(401).json({ message: "Refresh token is required" });
  }

  const hasExpired = jwtUtils.hashExpiredToken(refreshToken);

  if (hasExpired) {
    return res.status(401).json({ message: "Refresh token has expired" });
  }

  const { user_id } = jwtUtils.decodedJwt(refreshToken);

  const userData = await UserService.findUserById(user_id);

  if (!userData) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json({
    accessToken: jwtUtils.createAccessToken(userData),
  });
};

export const AuthController = {
  register,
  login,
  refreshAccessToken,
};
