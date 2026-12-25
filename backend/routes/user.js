import express from 'express';
import { getUserData, login, registration, changePassword, getUsers, removeUser, getUserActivity, editUser, getUser } from '../controller/user.js';
import userAuthentication from '../middleware/userAuthentication.js';
import adminAuthentication from '../middleware/adminAuthentication.js';

const user = express.Router();

user.post("/registration", registration);
user.post("/login", login);
user.get("/profile", userAuthentication, getUserData);
user.get("/activity", userAuthentication, getUserActivity);
user.put("/change-password", userAuthentication, changePassword);
user.get("", adminAuthentication, getUsers);
user.get("/:userId", adminAuthentication, getUser);
user.patch("/:userId", adminAuthentication, editUser);
user.delete("/:userId", adminAuthentication, removeUser);
// user.get("/log-out", logOut);

export default user;