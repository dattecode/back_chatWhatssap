import { Chat, Message } from "../models/index.js";

const foundChat = async (participant_1, participant_2) => {
  return await Chat.findOne({
    $or: [
      { participant_1: participant_1, participant_2: participant_2 },
      { participant_1: participant_2, participant_2: participant_1 },
    ],
  })
    .populate({ path: "participant_1", select: "-password" })
    .populate({ path: "participant_2", select: "-password" });
};

const getMeChats = async (user_id) => {
  const chats = await Chat.find({
    $or: [{ participant_1: user_id }, { participant_2: user_id }],
  })
    .populate({ path: "participant_1", select: "-password" })
    .populate({ path: "participant_2", select: "-password" });

  const meChats = chats.map(async (chat) => {
    const response = await Message.findOne({ chat: chat._id }).sort({
      createdAt: -1,
    });
    return {
      ...chat._doc,
      last_message_date: response?.createdAt || null,
    };
  });

  return await Promise.all(meChats);
};

const deleteChat = async (chat_id) => {
  return await Chat.findByIdAndDelete(chat_id);
};

const getChat = async (chat_id) => {
  return await Chat.findById(chat_id)
    .populate({ path: "participant_1", select: "-password" })
    .populate({ path: "participant_2", select: "-password" });
};

export const ChatService = {
  foundChat,
  getMeChats,
  deleteChat,
  getChat,
};
