import { GroupServices, GroupMessageServices } from "../services/index.js";
import { getFilePath } from "../utils/index.js";

//funciones

const create = async (req, res) => {
  const { user_id } = req.user;
  const image = req.files.image;

  if (!image) {
    return res.status(400).json({ message: "Image is required" });
  }

  const imagePath = getFilePath(image);
  console.log(imagePath);

  if (!req.body.name) {
    return res.status(400).json({ message: "Name is required" });
  }

  const group = await GroupServices.createGroup(req.body, user_id, imagePath);

  if (!group) {
    return res.status(500).json({ message: "Error creating group" });
  }

  res.status(200).json({
    message: "Group created successfully",
    group,
  });
};

const getAllGroup = async (req, res) => {
  const { user_id } = req.user;

  const groups = await GroupServices.getGroups(user_id);

  if (!groups) {
    return res.status(404).json({ message: "Groups not found" });
  }

  const arraysGroups = await Promise.all(
    groups.map(async (group) => {
      const message = await GroupMessageServices.getLastGroupMessage(group._id);
      return { ...group._doc, lastMessage: message ? message : null };
    })
  );

  res.status(200).json(arraysGroups);
};

const getGroupById = async (req, res) => {
  const group_id = req.params.id;

  if (!group_id) {
    return res.status(400).json({ message: "Group id is required" });
  }

  const dataGroup = await GroupServices.getGroupId(group_id);

  if (!dataGroup) {
    return res.status(404).json({ message: "Group not found" });
  }

  res.status(200).json(dataGroup);
};

const updateGroup = async (req, res) => {
  const group_id = req.params.id;
  const { name } = req.body;

  const group = await GroupServices.getGroupId(group_id);

  if (!group) {
    return res.status(404).json({ message: "Group not found" });
  }

  if (req.files.image) {
    const imagePath = getFilePath(req.files.image);
    group.image = imagePath;
  }

  if (name) {
    group.name = req.body.name;
  }

  console.log(req.body);

  console.log(group);

  const awaitGroup = await GroupServices.updateGroup(group_id, group);

  if (!awaitGroup) {
    return res.status(404).json({ message: "Group not found" });
  }

  res.status(200).json({ image: group.image, name: group.name });
};

const exitGroup = async (req, res) => {
  const { user_id } = req.user;
  const group_id = req.params.id;

  if (!group_id) {
    return res.status(400).json({ message: "Group id is required" });
  }

  if (!user_id) {
    return res.status(400).json({ message: "User id is required" });
  }

  const group = await GroupServices.getGroupId(group_id);

  if (!group) {
    return res.status(404).json({ message: "Group not found" });
  }

  const newParticipant = group.participants.filter(
    (participant) => participant.toString() !== user_id
  );

  const newGroup = {
    ...group._doc,
    participants: newParticipant,
  };

  const awaitGroup = await GroupServices.updateGroup(group_id, newGroup);

  if (!awaitGroup) {
    return res.status(404).json({ message: "Group not found" });
  }

  res.status(200).json({
    message: "You have left the group",
    group: {
      name: group.name,
      image: group.image,
    },
  });
};

const addParticipantGroup = async (req, res) => {
  const { user_id } = req.user;
  const { id } = req.params;
  const { users_id } = req.body;

  if (!id && !user_id) {
    return res
      .status(400)
      .json({ message: "Group id and user id are required" });
  }

  const group = await GroupServices.getGroupId(id);

  if (!group) {
    return res.status(404).json({ message: "Group not found" });
  }

  const checkNewGroup = users_id.some((participant) =>
    group.participants.includes(participant)
  );

  if (checkNewGroup) {
    return res.status(400).json({ message: "User already in the group" });
  }

  const newGroup = {
    ...group._doc,
    participants: [...group.participants, ...users_id],
  };

  const awaitGroup = await GroupServices.updateGroup(id, newGroup);

  if (!awaitGroup) {
    return res.status(404).json({ message: "Group not found" });
  }

  res.status(200).json(awaitGroup);
};

const banParticipant = async (req, res) => {
  const { group_id, user_id_ban } = req.body;

  if (!group_id || !user_id_ban) {
    return res
      .status(400)
      .json({ message: "Group id and user id are required" });
  }

  const group = await GroupServices.getGroupId(group_id);

  if (!group) {
    return res.status(404).json({ message: "Group not found" });
  }

  const newGroup = group.participants.filter(
    (participant) => participant.toString() !== user_id_ban
  );

  const awaitGroup = await GroupServices.updateGroup(group_id, {
    participants: newGroup,
  });

  console.log(group.participants);
  console.log(newGroup);
  console.log(awaitGroup);

  res.status(200).json(awaitGroup);
};

export const groupController = {
  create,
  getAllGroup,
  getGroupById,
  updateGroup,
  exitGroup,
  addParticipantGroup,
  banParticipant,
};
