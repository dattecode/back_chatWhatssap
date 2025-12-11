import { Group } from "../models/index.js";

//servicios

const createGroup = async (data, creator_id, image) => {
  const group = new Group(data);
  group.creator = creator_id;
  group.image = image;
  group.participants = JSON.parse(data.participants);
  return await group.save();
};

const getGroups = async (userId) => {
  return await Group.find({ participants: userId })
    .populate({
      path: "creator",
      select: "-password",
    })
    .populate({
      path: "participants",
      select: "-password",
    });
};

const getGroupId = async (groupId) => {
  return await Group.findById(groupId);
};

const updateGroup = async (groupId, data) => {
  return await Group.findByIdAndUpdate(groupId, data, { new: true });
};

export const GroupServices = {
  createGroup,
  getGroups,
  getGroupId,
  updateGroup,
};
