import express from "express";
import { AuthController } from "../controllers/index.js";
import { authMiddle } from "../middlewares/index.js";

const api = express.Router();

//rutas de auth

api.post("/auth/register", AuthController.register);
api.post("/auth/login",AuthController.login);
api.post("/auth/refresh", AuthController.refreshAccessToken);


export const authRouter = api;
