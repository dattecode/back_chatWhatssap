import { messageServices } from "../services/index.js";
import { getFilePath } from "../utils/images.js";
import { io } from "../utils/socketServer.js";

const sendMessage = async (req, res) => {
  const { chat_id, message } = req.body;
  const { user_id } = req.user;

  if (!chat_id || !message) {
    return res
      .status(400)
      .json({ message: "Chat id and message are required" });
  }

  const sendMessage = await messageServices.message(chat_id, user_id, message);

  if (!sendMessage) {
    return res.status(404).json({ message: "Chat not found" });
  } else {
    sendMessage.user.password = undefined;
    io.sockets.in(chat_id).emit("message", sendMessage);
    io.sockets.in(`${chat_id}_notify`).emit("message_notify", sendMessage);
  }

  return res.status(200).json(sendMessage);
};

const sendImage = async (req, res) => {
  const { chat_id } = req.body;
  const { user_id } = req.user;

  if (!chat_id) {
    return res.status(400).json({ message: "Chat id is required" });
  }

  if (!req.files.image) {
    return res.status(400).json({ message: "File is required" });
  }

  const sendMessage = await messageServices.sendImageMessage(
    chat_id,
    user_id,
    req.files.image
  );

  if (!sendMessage) {
    return res.status(404).json({ message: "Chat not found" });
  } else {
    sendMessage.user.password = undefined;
    io.sockets.in(chat_id).emit("message", sendMessage);
    io.sockets.in(`${chat_id}_notify`).emit("message", sendMessage);
  }

  res.status(200).json(sendMessage);
};

const getMessages = async (req, res) => {
  const { chat_id } = req.params;

  if (!chat_id) {
    return res.status(400).json({ message: "Chat id is required" });
  }

  const messages = await messageServices.getMeMessage(chat_id);

  if (!messages) {
    return res.status(404).json({ message: "Chat not found" });
  }

  messages.forEach((message) => {
    message.user.password = undefined;
  });

  res.status(200).json({ messages });
};

const getTotalMessages = async (req, res) => {
  const { chat_id } = req.params;

  if (!chat_id) {
    return res.status(400).json({ message: "Chat id is required" });
  }

  const total = await messageServices.totalMessage(chat_id);

  res.status(200).json({ total });
};

const getLastMessage = async (req, res) => {
  const { chat_id } = req.params;

  if (!chat_id) {
    return res.status(400).json({ message: "Chat id is required" });
  }

  const lastMessage = await messageServices.lastMessage(chat_id);
  console.log(lastMessage);

  if (!lastMessage) {
    return res.status(404).json({ message: "Chat not found" });
  } else {
    res.status(200).json(lastMessage);
  }
};

const findGetLastMessage = async (req, res) => {
  const { chat_id } = req.params;

  if (!chat_id) {
    return res.status(400).json({ message: "Chat id is required" });
  }
  const lastMessage = await messageServices.getLastMessage(chat_id);

  if (!lastMessage) {
    return res.status(404).json({ message: "Chat not found" });
  } else {
    res.status(200).json(lastMessage);
  }
};

export const messageController = {
  sendMessage,
  sendImage,
  getMessages,
  getTotalMessages,
  getLastMessage,
  findGetLastMessage,
};
