import express from "express";
import multiparty from "connect-multiparty";
import { messageController } from "../controllers/index.js";
import { authMiddle } from "../middlewares/index.js";

const mdUpload = multiparty({ uploadDir: "./uploads/images" });

const api = express.Router();

//peticiones del chat

api.post("/chat/message", authMiddle.asureAuth, messageController.sendMessage);
api.post(
  "/chat/message/image",
  authMiddle.asureAuth,
  mdUpload,
  messageController.sendImage
);
api.get(
  "/chat/message/:chat_id",
  authMiddle.asureAuth,
  messageController.getMessages
);
api.get(
  "/chat/message/total/:chat_id",
  authMiddle.asureAuth,
  messageController.getTotalMessages
);
api.get(
  "/chat/message/last/:chat_id",
  authMiddle.asureAuth,
  messageController.getLastMessage
);
api.get(
  "/chat/message/find/last/:chat_id",
  authMiddle.asureAuth,
  messageController.findGetLastMessage
);

export const messageRouter = api;
