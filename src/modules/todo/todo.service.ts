import { pool } from "../../config/db"

const createTodos=async(user_id:number,title:string)=>{
    const result=await pool.query(`
            INSERT INTO todos(user_id,title) VALUES($1,$2) RETURNING * 
        `,[user_id,title]);
        return result;
}
 const getTodos=async()=>{
    const result=await pool.query(`
        SELECT * FROM todos 
        `)
        return result;
 }
 const getSingleTodos=async(id:number)=>{
    const result = await pool.query("SELECT * FROM todos WHERE id = $1", [id
    ]);
    return result;
 }
 const updateTodos=async(title:string,completed:string,id:number)=>{
    const result = await pool.query(
      "UPDATE todos SET title=$1, completed=$2 WHERE id=$3 RETURNING *",
      [title, completed,id]
    );
    return result
 }
const removeTodos=async(id:number)=>{
    const result = await pool.query(
      "DELETE FROM todos WHERE id=$1 RETURNING *",
      [id]
    );
    return result;
}
export const todoService={
  createTodos,getTodos,getSingleTodos,updateTodos,removeTodos
}