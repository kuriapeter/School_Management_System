const express = require("express")
const router = express.Router()
const db = require("../config/db")

// GET ALL TEACHERS
router.get("/", (req, res) => {

const sql = "SELECT * FROM teachers"

db.query(sql, (err, result) => {

if(err) return res.status(500).json(err)

res.json(result)

})

})


// ADD TEACHER
router.post("/", (req, res) => {

const { name, email, subject } = req.body

const sql = "INSERT INTO teachers (name,email,subject) VALUES (?,?,?)"

db.query(sql,[name,email,subject],(err,result)=>{

if(err) return res.status(500).json(err)

res.json({message:"Teacher added successfully"})

})

})


// DELETE TEACHER
router.delete("/:id",(req,res)=>{

const sql = "DELETE FROM teachers WHERE id=?"

db.query(sql,[req.params.id],(err,result)=>{

if(err) return res.status(500).json(err)

res.json({message:"Teacher deleted"})

})

})

module.exports = router