import { Message } from "../models/index.js";
import { getFilePath, io } from "../utils/index.js";

const message = async (chat_id, user_id, message) => {
  const sendMessage = new Message({
    chat: chat_id,
    user: user_id,
    message,
  });

  const MessageData = await sendMessage.save();

  const populateMessage = await Message.findById(MessageData._id).populate(
    "user"
  );

  return populateMessage;
};

const sendImageMessage = async (chat_id, user_id, file) => {
  const chat_message = new Message({
    chat: chat_id,
    user: user_id,
    type: "image",
    message: getFilePath(file),
  });

  const MessageData = await chat_message.save();

  const populateMessage = await Message.findById(MessageData._id).populate(
    "user"
  );

  return populateMessage;
};

const getMeMessage = async (chat_id) => {
  return await Message.find({ chat: chat_id })
    .sort({ createdAt: 1 })
    .populate("user");
};

const totalMessage = async (chat_id) => {
  return await Message.countDocuments({ chat: chat_id });
};

const lastMessage = async (chat_id) => {
  return await Message.countDocuments({ chat: chat_id });
};

const getLastMessage = async (chat_id) => {
  return await Message.findOne({ chat: chat_id }).sort({ createdAt: -1 });
};

export const messageServices = {
  message,
  sendImageMessage,
  getMeMessage,
  totalMessage,
  lastMessage,
  getLastMessage,
};
