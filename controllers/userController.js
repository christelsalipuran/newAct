import users from "../models/userModel.js";

export const getAllUsers = (req, res) => {
  res.json(users);
};

export const getSingleUser = (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
};
