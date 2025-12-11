import { User } from "../models/index.js";

const findUserByEmail = async (email) => await User.findOne({ email });

const findUserByEmailCheck = async (email) =>
  await User.findOne({ email }).select("-password");

const findUserById = async (id) => await User.findById(id).select("-password");

const getAllUsers = async (userId) =>
  await User.find({ _id: { $ne: userId } }).select("-password");

const userUpdateId = async (id, updateData) => {
  const userUpdated = await User.findOneAndUpdate({ _id: id }, updateData, {
    new: true,
  }).select("-password");
  return userUpdated;
};

const getUserExeptGroupServices = async (element) => {
  return await User.find({ _id: { $nin: element } }).select("-password");
};

export const UserService = {
  findUserByEmail,
  findUserById,
  getAllUsers,
  userUpdateId,
  getUserExeptGroupServices,
  findUserByEmailCheck,
};
