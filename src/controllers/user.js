import { GroupServices, UserService } from "../services/index.js";
import { getFilePath } from "../utils/index.js";
//funciones

const getUsers = async (req, res) => {
  const { user_id } = req.user;

  const user = await UserService.findUserById(user_id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
};

const getAllUsers = async (req, res) => {
  const { user_id } = req.user;
  const users = await UserService.getAllUsers(user_id);

  if (!users) {
    return res.status(404).json({ message: "Users not found" });
  }

  res.status(200).json(users);
};

const getUserById = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ message: "Id is required" });
  }

  const userId = await UserService.findUserById(id);

  if (!userId) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(userId);
};

const updateUser = async (req, res) => {
  const { user_id } = req.user;
  const userData = req.body;

  if (req.files.avatar) {
    const image = getFilePath(req.files.avatar);
    userData.avatar = image;
  }

  const dataTest = await UserService.userUpdateId(user_id, userData);

  res.status(200).json(dataTest);
};

const getOutUsersGroup = async (req, res) => {
  const { group_id } = req.params;

  if (!group_id) {
    return res.status(400).json({ message: "Group id is required" });
  }

  const group = await GroupServices.getGroupId(group_id);

  if (!group) {
    return res.status(404).json({ message: "Group not found" });
  }

  const users = await UserService.getUserExeptGroupServices(group.participants);

  res.status(200).json(users);
};

const getUserByEmail = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  const user = await UserService.findUserByEmailCheck(email);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
};

export const UserController = {
  getUsers,
  getAllUsers,
  getUserById,
  updateUser,
  getOutUsersGroup,
  getUserByEmail,
};
