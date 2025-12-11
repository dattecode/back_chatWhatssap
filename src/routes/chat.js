import express from "express";
import { chatController } from "../controllers/index.js";
import { authMiddle } from "../middlewares/index.js";

const api = express.Router();

//peticiones del chat
api.post("/chat", authMiddle.asureAuth, chatController.create);
api.get("/chat", authMiddle.asureAuth, chatController.getAll);
api.delete("/chat/:id", authMiddle.asureAuth, chatController.deleteChat);
api.get("/chat/:id", authMiddle.asureAuth, chatController.getDataChat);

export const chatRouter = api;
