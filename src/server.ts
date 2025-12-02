import express, { NextFunction, Request, Response } from "express";
import {Pool} from "pg";
import dotenv from "dotenv";
import path from "path";
const app = express();
const port = 5000;
dotenv.config({path:path.join(process.cwd(),".env")})
// Middleware (Body Parser)
app.use(express.json())
// form theke data asle
// app.use(express.urlencoded({ extended: true }));

const pool=new Pool({
  connectionString:`${process.env.Connection_String}`,
})
const initDb=async()=>{
  await pool.query(`
     CREATE TABLE IF NOT EXISTS users(
     id SERIAL PRIMARY KEY,
     name VARCHAR(100) NOT NULL,
     email VARCHAR(100) UNIQUE NOT NULL,
     age INT,
     phone VARCHAR(30),
     address TEXT,
     create_at TIMESTAMP DEFAULT NOW(),
     update_at TIMESTAMP DEFAULT NOW()
     )
    `)
    await pool.query(`
        CREATE TABLE IF NOT EXISTS todos(
        id SERIAL PRIMARY KEY,
        user_id INT REFERENCES users(id) ON DELETE CASCADE,
        title VARCHAR(100) NOT NULL,
        description TEXT,
        completed BOOLEAN DEFAULT false,
        due_date DATE,
        created_at TIMESTAMP DEFAULT NOW(),
        update_at TIMESTAMP DEFAULT NOW()
        )
      `)
}
initDb()
//logger middleware
const logger=(req:Request,res:Response,next:NextFunction)=>{
 console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
 next()
}



app.get('/',logger, (req:Request, res:Response) => {
  res.send('Hello World! check')
})

// users crud
app.post("/users",async(req:Request, res:Response)=>{
  // console.log(req.body);
  const{name,email}=req.body;
  try {
    const result= await pool.query('INSERT INTO users(name,email) VALUES($1,$2) RETURNING *',[name,email])
    // console.log(result.rows[0])
    res.status(201).json({
      success:true,
      message:"inserted data successfully",
      data:result.rows[0]
    })
  } 
  catch (error:any) {
      res.status(200).json({
      success:true,
      message:error.message
    })
  }
  
})

app.get('/users',async(req:Request,res:Response)=>{
    try {
      const result= await pool.query(`
         SELECT * FROM users
        `)
        res.status(200).json({
          success:true,
          message:"found all data",
          data:result.rows
        })
    } catch (error) {
      res.status(404).json({
        success:false,
        message:error
      })
    }
})

app.get("/users/:id",async(req:Request,res:Response)=>{
 try {
    const id=Number(req.params.id);
    const result=await pool.query(`
       SELECT * FROM users WHERE id=$1`,[id]
      )
      if(result.rows.length===0){
        res.status(404).json({
        success:false,
        message:"data not found"
      })
      }else{
        res.status(200).json({
        success:true,
        message:"find the single data",
        data:result.rows[0]
      })
      }
      
 } catch (error) {
    res.status(404).json({
        success:false,
        message:error
      })
 }

})

app.put("/users/:id",async(req:Request,res:Response)=>{
  const{name,email}=req.body;
  const id=Number(req.params.id);
  try {
     const result= await pool.query(`
       UPDATE users SET name=$1,email=$2 WHERE id=$3 RETURNING *`,[name,email,id]);
       if(result.rows.length===0){
            res.status(404).json({
            success:false,
            message:"data not found"
          })
       } else{
        res.status(200).json({
          success:true,
          message:"update a single data",
          data:result.rows[0]
        })
       }
  } catch (error) {
     res.status(404).json({
        success:false,
        message:error
      })
  }
})

app.delete("/users/:id",async(req:Request,res:Response)=>{
 try {
    const id=Number(req.params.id);
    const result=await pool.query(`
       DELETE FROM users WHERE id=$1`,[id]
      )
      if(result.rowCount===0){
        res.status(404).json({
        success:false,
        message:"data not found"
      })
      }else{
        res.status(200).json({
        success:true,
        message:"data deleted successfully",
        data:null
      })
      }
      
 } catch (error) {
    res.status(404).json({
        success:false,
        message:error
      })
 }

})

//todos crud
app.post("/todos",async(req:Request,res:Response)=>{
  const{user_id,title}=req.body
    try {
       const result=await pool.query(`
          INSERT INTO todos(user_id,title) VALUES($1,$2) RETURNING *
        `,[user_id,title])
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
})

app.get('/todos',async(req:Request,res:Response)=>{
    try {
      const result= await pool.query(`
         SELECT * FROM todos
        `)
        res.status(200).json({
          success:true,
          message:"found all data of todos",
          data:result.rows
        })
    } catch (error) {
      res.status(404).json({
        success:false,
        message:error
      })
    }
})
// Get single todo
app.get("/todos/:id", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM todos WHERE id = $1", [
      req.params.id,
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Todo not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to fetch todo" });
  }
});

// Update todo
app.put("/todos/:id", async (req, res) => {
  const { title, completed } = req.body;

  try {
    const result = await pool.query(
      "UPDATE todos SET title=$1, completed=$2 WHERE id=$3 RETURNING *",
      [title, completed, req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Todo not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to update todo" });
  }
});

// Delete todo
app.delete("/todos/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM todos WHERE id=$1 RETURNING *",
      [req.params.id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Todo not found" });
    }

    res.json({ success: true, message: "Todo deleted", data: null });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to delete todo" });
  }
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.path,
  });
});
// not fount
app.use((req:Request,res:Response)=>{
    res.status(404).json({
      success:false,
      message:"Route Not Found!!!",
      path:req.path
    })
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})