const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const {
  registerUser,
  loginUser,
  logoutUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  searchUser,
  resetPassword,
  blockUser,
  activateUser,
  countUsers,
  uploadProfileImage
} = require("../controllers/userController");

router.post("/register", registerUser);

router.post("/login", loginUser);

router.post("/logout", logoutUser);

router.post("/upload/:id", upload.single("profile"), uploadProfileImage);

router.get("/", getAllUsers);

router.get("/search", searchUser);

router.get("/count", countUsers);

router.post("/reset-password", resetPassword);

router.post("/block/:id", blockUser);

router.post("/activate/:id", activateUser);

router.get("/:id", getUserById);

router.put("/:id", updateUser);

router.patch("/:id", updateUser);

router.delete("/:id", deleteUser);

router.options("/", (req, res) => {
  res.send("OPTIONS request");
});

router.head("/", (req, res) => {
  res.status(200).end();
});

module.exports = router;
