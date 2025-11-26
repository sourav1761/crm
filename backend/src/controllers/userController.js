export const getProfile = async (req, res) => {
  res.json({ message: "User Profile", user: req.user });
};
