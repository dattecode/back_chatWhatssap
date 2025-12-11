import express from "express"
import multiparty from "connect-multiparty"
import { groupMessageController } from "../controllers/index.js"
import { authMiddle } from "../middlewares/index.js"

const mdUpload = multiparty({ uploadDir: "./uploads/images" });

const api = express.Router();

api.post("/group/message", authMiddle.asureAuth, groupMessageController.sendMessage);
api.post("/group/message/image", authMiddle.asureAuth, mdUpload, groupMessageController.sendImage);
api.get("/group/message/all/:group_id", authMiddle.asureAuth, groupMessageController.getAllGroupMessage);
api.get("/group/message/total/:group_id", authMiddle.asureAuth, groupMessageController.getTotalMessages);
api.get("/group/message/last/:group_id", authMiddle.asureAuth, groupMessageController.getLastMessage);

export const groupMessageRouter = api