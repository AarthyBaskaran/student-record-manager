require("dotenv").config();
const express =require("express");
const cors = require("cors");
const mysql = require("mysql2");
const app = express();
const port = 5000;
app.use(express.json());
app.use(cors());

const TABLE = "students_students";   // the table Django created
//Mysql connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: process.env.DB_PASSWORD,
    database: 'student_db'
});

//Connect to Mysql
db.connect((err)=>{
    if(err){
        console.error('Error connecting to the database:', err.message);
        return;
    }
    console.log('Connected to MySQL database successfully');
});

//Create
app.post('/api/students',(req,res)=>{
    const {name, roll_no, email, year, department, marks}=req.body;
    const sql =`INSERT INTO ${TABLE}(name, roll_no, email, year, department, marks) VALUES(?,?,?,?,?,?)`;
    db.query(sql,[name, roll_no, email, year, department, marks],(err,result) =>{
        if(err){
            return res.status(500).json({error:err.message});
        }
        res.json({message:'User created successfully', userId:result.insertId});
    });
});

//READ,Get all users
app.get('/api/students',(req,res)=>{
    const sql = `SELECT * FROM ${TABLE}`;
    db.query(sql,(err,results)=>{
        if(err){
            return res.status(500).json({error:err.message});
        }
        res.json(results);
    });
});

//Read,Get a single user by ID
app.get('/api/students/:id',(req,res)=>{
    const {id}=req.params;
    const sql = `SELECT * FROM ${TABLE} WHERE id=?`;
    db.query(sql,[id],(err,result)=>{
        if (err){
            return res.status(500).json({error:err.message});
        }
        if(result.length==0){
            return res.status(404).json({message:'Student not found'});
        }
        res.json(result[0]);
    });
});

//Update
app.put('/api/students/:id',(req,res)=>{
    const {id}=req.params;
    const {name,roll_no,email,year,department,marks}=req.body;
    const sql = `UPDATE ${TABLE} SET name=?, roll_no=?, email=?, year=?, department=?, marks=? WHERE id=?`;
    db.query(sql,[name, roll_no, email, year, department, marks, id],(err,result)=>{
        if(err){
            return res.status(500).json({error:err.message});
        }
        if(result.affectedRows===0){
            return res.status(404).json({message:'User not found'});
        }
        res.json({message:'Students Data updated successfully'});
    });
});

//Delete
app.delete('/api/students/:id',(req,res)=>{
    const {id}=req.params;
    const sql = `DELETE FROM ${TABLE} WHERE id=?`;
    db.query(sql,[id],(err,result)=>{
        if(err){
            return res.status(500).json({error:err.message});
        }
        if(result.affectedRows==0){
            return res.status(404).json({message:'Student not found'});
        }
        res.json({message:'Student data deleted successfully'});
    });
});


app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
})