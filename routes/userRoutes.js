import express from "express";
import { getAllUsers, getSingleUser } from "../controllers/userController.js";

const router = express.Router();

// GET all users
router.get("/", getAllUsers);

// BONUS: GET single user by ID
router.get("/:id", getSingleUser);

export default router;
