import express from "express";
import {
  getAllTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "../controllers/todo.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// All todo routes are protected
router.get("/", protect, getAllTodos);
router.post("/", protect, createTodo);
router.patch("/:id", protect, updateTodo);
router.delete("/:id", protect, deleteTodo);

export default router;
