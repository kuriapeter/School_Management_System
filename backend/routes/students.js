const express = require("express");
const router = express.Router();
const db = require("../config/db");


// GET all students
router.get("/", (req, res) => {

  db.query("SELECT * FROM students", (err, results) => {

    if(err) return res.status(500).json(err);

    res.json(results);

  });

});


// ADD student
router.post("/", (req, res) => {

  const {first_name, last_name, email, class_name} = req.body;

  const sql = "INSERT INTO students (first_name,last_name,email,class) VALUES (?,?,?,?)";

  db.query(sql,[first_name,last_name,email,class_name],(err,result)=>{

    if(err) return res.status(500).json(err);

    res.json({message:"Student added successfully"});

  });

});


// DELETE student
router.delete("/:id",(req,res)=>{

  const sql="DELETE FROM students WHERE id=?";

  db.query(sql,[req.params.id],(err,result)=>{

    if(err) return res.status(500).json(err);

    res.json({message:"Student deleted"});

  });

});

module.exports = router;