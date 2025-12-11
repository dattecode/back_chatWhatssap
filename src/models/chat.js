import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
  participant_1: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  participant_2: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

export const Chat = mongoose.model("Chat", chatSchema);