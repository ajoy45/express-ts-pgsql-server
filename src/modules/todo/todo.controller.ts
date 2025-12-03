
import { Request, Response } from "express";
import { todoService } from "./todo.service"

const createTodo=async(req:Request,res:Response)=>{
  
    try {
      const{user_id,title}=req.body
       const result=await todoService.createTodos(user_id,title);
        res.status(201).json({
          success:true,
          message:"data send todos successfully",
          data:result.rows[0]
        })
    } catch (error:any) {
      res.status(404).json({
        success:false,
        message:error.message
      })
    }
}
const getTodos= async(req:Request,res:Response)=>{
    try {
        const result=await todoService.getTodos();
        res.status(200).json({
            success:true,
            message:"get todo date successfullt",
            data:result.rows
        })
    } catch (error) {
         res.status(404).json({
            success:false,
            message:"data not found",

         })
    }
}
const getSingleTodos= async(req:Request, res:Response) => {
  try {
    const id=Number(req.params.id);
    const result = await todoService.getSingleTodos(id)

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Todo not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to fetch todo" });
  }
}
const updateTodos= async (req:Request, res:Response) => {
  const { title, completed } = req.body;
  const id=Number(req.params.id);
  try {
    const result = await todoService.updateTodos(title,completed,id)
  

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Todo not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to update todo" });
  }
}
const removeTodos= async (req:Request, res:Response) => {
  try {
    const id=Number(req.params.id)
    const result = await todoService.removeTodos(id)

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Todo not found" });
    }

    res.json({ success: true, message: "Todo deleted", data: null });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to delete todo" });
  }
}
export const todoController={
    createTodo,getTodos,getSingleTodos,updateTodos,removeTodos
}