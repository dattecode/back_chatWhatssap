import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email:{
    type: String,
    required: true,
    unique: true
  },
  firstName: String,
  lastName: String,
  password: String,
  avatar: String,
});

export const User = mongoose.model("User", userSchema);