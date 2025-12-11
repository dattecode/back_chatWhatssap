import { GroupMessageServices } from "../services/index.js";
import { io } from "../utils/socketServer.js";

const sendMessage = async (req, res) => {
  const { group_id, message } = req.body;
  const { user_id } = req.user;

  if (!group_id || !message) {
    res.status(400).json({ message: "Group id and message are required" });
  }

  const groupMessage = await GroupMessageServices.groupSendMessage(
    group_id,
    user_id,
    message
  );

  if (!groupMessage) {
    res.status(404).json({ message: "Group not found" });
  } else {
    io.sockets.in(group_id).emit("message", groupMessage);
    io.sockets.in(`${group_id}_notify`).emit("message_notify", groupMessage);
    console.log(`Message sent to group ${group_id}`);
    
  }

  res.status(200).json(groupMessage);
};

const sendImage = async (req, res) => {
  const { group_id } = req.body;
  const { user_id } = req.user;

  if (!group_id || !req.files.image) {
    res.status(400).json({ message: "Group id is required" });
  }

  const groupMessage = await GroupMessageServices.sendImageMessage(
    group_id,
    user_id,
    req.files.image
  );

  if (!groupMessage) {
    res.status(404).json({ message: "Group not found" });
  } else{
    io.sockets.in(group_id).emit("message", groupMessage);
    io.sockets.in(`${group_id}_notify`).emit("message", groupMessage);
  }

  res.status(200).json(groupMessage);
};

const getAllGroupMessage = async (req, res) => {
  const { group_id } = req.params;

  if (!group_id) {
    res.status(400).json({ message: "Group id is required" });
  }

  const groupMessage = await GroupMessageServices.getAllGroupMessage(group_id);

  if (!groupMessage) {
    res.status(404).json({ message: "Group not found" });
  }

  const countMessages = groupMessage.length;

  res.status(200).json({ groupTotalMessage: countMessages, groupMessage });
};

const getTotalMessages = async (req, res) => {
  const { group_id } = req.params;

  if (!group_id) {
    res.status(400).json({ message: "Group id is required" });
  }

  const messages = await GroupMessageServices.getAllGroupMessage(group_id);

  if (!messages) {
    res.status(404).json({ message: "Group not found" });
  }

  const total = messages.length;

  res.status(200).json({ totalMessages: total });
};

const getLastMessage = async (req, res) => {
  const { group_id } = req.params;

  if (!group_id) {
    res.status(400).json({ message: "Group id is required" });
  }

  const message = await GroupMessageServices.getLastGroupMessage(group_id);

  if (!message) {
    res.status(404).json({ message: "Group not found" });
  }

  res.status(200).json(message);
};

export const groupMessageController = {
  sendMessage,
  sendImage,
  getAllGroupMessage,
  getTotalMessages,
  getLastMessage,
};
