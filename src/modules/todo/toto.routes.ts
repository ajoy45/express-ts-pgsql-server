import express from "express";
import { todoController} from "./todo.controller";
const router= express.Router();

router.post("/",todoController.createTodo);
router.get("/",todoController.getTodos);
router.get("/:id",todoController.getSingleTodos);
router.put("/:id",todoController.updateTodos)
router.delete("/:id",todoController.removeTodos)

export const todoRouter=router;