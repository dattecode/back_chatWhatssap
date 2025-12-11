import express from "express";
import { UserController } from "../controllers/index.js";
import { authMiddle } from "../middlewares/index.js";
import multiparty from "connect-multiparty";

const mdUpload = multiparty({ uploadDir: "./uploads/avatar" });

const api = express.Router();

//peticiones del usuarios
api.get("/users/me", authMiddle.asureAuth, UserController.getUsers);
api.patch(
  "/users/me",
  authMiddle.asureAuth,
  mdUpload,
  UserController.updateUser
);

//peticiones fuera del usuario
api.get("/users/all", authMiddle.asureAuth, UserController.getAllUsers);
api.get("/users/:id", authMiddle.asureAuth, UserController.getUserById);
api.get("/users/email", authMiddle.asureAuth, UserController.getUserByEmail);
api.get("/users/exept_participants/:group_id", authMiddle.asureAuth, UserController.getOutUsersGroup);

export const userRouter = api;
