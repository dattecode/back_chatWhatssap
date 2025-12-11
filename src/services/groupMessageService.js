import { GroupMessage } from "../models/index.js";
import { getFilePath, io } from "../utils/index.js";

const groupSendMessage = async (chat_id, user_id, file) => {
  const message = new GroupMessage({
    group: chat_id,
    user: user_id,
    message: file,
    type: "text",
  });

  const MessageData = await message.save();

  const populatedMessage = await GroupMessage.populate(MessageData, {
    path: "user",
    select: "-password",
  });

  return populatedMessage;
};

const sendImageMessage = async (chat_id, user_id, file) => {
  const message = new GroupMessage({
    group: chat_id,
    user: user_id,
    message: getFilePath(file),
    type: "image",
  });

  await message.save();

  const populateMessage = await GroupMessage.populate(message, {
    path: "user",
    select: "-password",
  });

  return populateMessage;
};

const getAllGroupMessage = async (chat_id) => {
  return await GroupMessage.find({ group: chat_id })
    .populate({
      path: "user",
      select: "-password",
    })
    .sort({ createdAt: 1 });
};

const getLastGroupMessage = async (chat_id) => {
  return await GroupMessage.findOne({ group: chat_id })
    .sort({
      createdAt: -1,
    })
    .populate({
      path: "user",
      select: "-password",
    });
};

export const GroupMessageServices = {
  groupSendMessage,
  sendImageMessage,
  getAllGroupMessage,
  getLastGroupMessage,
};
