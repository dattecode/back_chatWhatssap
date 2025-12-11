import { Chat } from "../models/index.js";
import { ChatService } from "../services/index.js";
const create = async (req, res) => {
  const { participant_1, participant_2 } = req.body;

  const chat = await ChatService.foundChat(participant_1, participant_2);

  if (chat) {
    return res.status(400).json({ message: "Chat already exists" });
  }

  const newChat = new Chat({
    participant_1,
    participant_2,
  });

  if(!newChat) {
    return res.status(400).json({ message: "Error creating chat" });
  }

  const savedChat = await newChat.save();

  if (!savedChat) {
    return res.status(400).json({ message: "Error The chat was not created" });
  }

  res.status(200).json(savedChat);
};

const getAll = async (req, res) => {
  const { user_id } = req.user;

  const chats = await ChatService.getMeChats(user_id);

  if (!chats) {
    return res.status(404).json({ message: "Chats not found" });
  }

  //TODO:
  //agregar ultimos mensaje de cada chat o la ultma fecha

  res.status(200).json(chats);
};

const deleteChat = async (req, res) => {
  const chat_id = req.params.id;

  if (!chat_id) {
    res.json({ message: "Chat id is required" });
  }

  const isDeleted = await ChatService.deleteChat(chat_id);

  console.log(isDeleted);

  if (!isDeleted) {
    return res.status(404).json({ message: "Chat not found" });
  }

  return res.json({
    message: `this chat has been deleted`,
    id: [isDeleted.participant_1, isDeleted.participant_2],
  });
};

const getDataChat = async (req, res) => {
  const chat_id = req.params.id;

  const chat = await ChatService.getChat(chat_id);

  res.status(200).json(chat);
};

export const chatController = { create, getAll, deleteChat, getDataChat };
