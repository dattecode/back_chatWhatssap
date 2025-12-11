import express from "express";
import multipart from "connect-multiparty";
import { groupController } from "../controllers/index.js";
import { authMiddle } from "../middlewares/index.js";

const mdUpload = multipart({ uploadDir: "./uploads/group" });

const api = express.Router();

//endpoints

api.post("/group", authMiddle.asureAuth, mdUpload, groupController.create);
api.get("/group", authMiddle.asureAuth, groupController.getAllGroup);
api.get("/group/:id", authMiddle.asureAuth, groupController.getGroupById);   
api.patch("/group/ban", authMiddle.asureAuth, groupController.banParticipant);
api.patch("/group/exit/:id", authMiddle.asureAuth, groupController.exitGroup);
api.patch("/group/add_participants/:id", authMiddle.asureAuth, groupController.addParticipantGroup);
api.patch("/group/:id", authMiddle.asureAuth, mdUpload, groupController.updateGroup);

export const groupRouter = api;
